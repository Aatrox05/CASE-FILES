'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import { useCaseData } from '@/store/useCaseData';
import { getCaseByNumber } from '@/cases';
import { CheckCircle2, ShieldAlert, FileText, Lock, Unlock } from 'lucide-react';

export default function EndingPage() {
  const { caseProgress, currentCaseNumber, isCaseCompleted, getCurrentCaseState } = useGameStore();
  const { caseData } = useCaseData();
  const router = useRouter();
  const [hasHydrated, setHasHydrated] = useState(() => useGameStore.persist.hasHydrated());
  
  // Step 1: Case closed display
  const [step, setStep] = useState(0);
  
  useEffect(() => {
    const unsubscribe = useGameStore.persist.onFinishHydration(() => {
      setHasHydrated(true);
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!hasHydrated) {
      return;
    }

    // If they get here without completing, send to archive
    if (!isCaseCompleted(currentCaseNumber)) {
      router.push('/archive');
      return;
    }
    
    // Step 1 -> Step 2 (Personal letter) after 4s
    const timer1 = setTimeout(() => {
      setStep(1);
    }, 4000);
    
    return () => clearTimeout(timer1);
  }, [hasHydrated, isCaseCompleted, currentCaseNumber, router]);
  
  // Calculate stats
  const currentState = getCurrentCaseState();
  const progress = caseProgress[currentCaseNumber];
  const timePlayedMinutes = progress?.timePlayed ? Math.floor(progress.timePlayed / 60000) : '120';
  const evidenceReviewed = currentState.viewedEvidence.length;
  const totalEvidence = caseData.evidence.length;
  const accuracy = 100;
  const caseRank = 'DETECTIVE FIRST CLASS';
  
  // Get next case number
  const nextCaseNumber = caseData.unlocks;
  const nextCase = nextCaseNumber ? getCaseByNumber(nextCaseNumber) : undefined;
  const hasNextCase = Boolean(nextCase);

  if (!hasHydrated) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: '#0a0a0a', color: '#f3c06b' }}
      >
        <div className="text-sm font-mono uppercase tracking-[0.3em]">
          LOADING CASE CLOSURE...
        </div>
      </div>
    );
  }
  
  return (
    <div 
      className="min-h-screen h-screen flex flex-col items-center justify-center p-4 relative overflow-y-auto overflow-x-hidden"
      style={{ backgroundColor: '#0a0a0a' }}
    >
      {/* CRT overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.1), rgba(0,0,0,0.1) 1px, transparent 1px, transparent 2px)',
        }}
      />
      
      {/* Background elements */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{ transform: 'scale(20)' }}
      >
        <ShieldAlert size={24} />
      </div>
      
      {/* Step 0: Case closed display */}
      {step === 0 && (
        <div className="flex flex-col items-center justify-center animate-in fade-in zoom-in duration-1000">
          <div className="text-center mb-8">
            <div 
              className="text-sm font-mono uppercase tracking-[0.3em] mb-2"
              style={{ color: '#606060' }}
            >
              CASE FILE {currentCaseNumber}
            </div>
            <h1 
              className="text-4xl md:text-6xl font-black tracking-widest mb-2"
              style={{ color: '#f3c06b', fontFamily: 'Space Grotesk, sans-serif' }}
            >
              {caseData.title}
            </h1>
            <div 
              className="text-2xl font-bold uppercase tracking-widest"
              style={{ color: '#226622' }}
            >
              STATUS: CASE CLOSED
            </div>
          </div>
          
          <div 
            className="my-12 p-8 w-full max-w-2xl"
            style={{
              backgroundColor: '#121212',
              border: '1px solid #2a2a2a',
            }}
          >
            <div 
              className="text-sm font-mono uppercase tracking-widest mb-8 text-center"
              style={{ color: '#a0a0a0' }}
            >
              INVESTIGATION COMPLETE
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
              <div className="flex flex-col items-center text-center">
                <div 
                  className="text-3xl font-black mb-1"
                  style={{ color: '#f3c06b' }}
                >
                  {timePlayedMinutes}
                </div>
                <div 
                  className="text-xs font-mono uppercase tracking-wider"
                  style={{ color: '#606060' }}
                >
                  MINS PLAYED
                </div>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div 
                  className="text-3xl font-black mb-1"
                  style={{ color: '#f3c06b' }}
                >
                  {evidenceReviewed}/{totalEvidence}
                </div>
                <div 
                  className="text-xs font-mono uppercase tracking-wider"
                  style={{ color: '#606060' }}
                >
                  EVIDENCE REVIEWED
                </div>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div 
                  className="text-3xl font-black mb-1"
                  style={{ color: '#f3c06b' }}
                >
                  1
                </div>
                <div 
                  className="text-xs font-mono uppercase tracking-wider"
                  style={{ color: '#606060' }}
                >
                  NOTEBOOK ENTRY
                </div>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div 
                  className="text-3xl font-black mb-1"
                  style={{ color: '#f3c06b' }}
                >
                  {accuracy}%
                </div>
                <div 
                  className="text-xs font-mono uppercase tracking-wider"
                  style={{ color: '#606060' }}
                >
                  ACCURACY
                </div>
              </div>
              
              <div className="flex flex-col items-center text-center">
                <div 
                  className="text-3xl font-black mb-1"
                  style={{ color: '#f3c06b' }}
                >
                  ★★★★☆
                </div>
                <div 
                  className="text-xs font-mono uppercase tracking-wider"
                  style={{ color: '#606060' }}
                >
                  {caseRank}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* Step 1: Personal letter */}
      {step === 1 && (
        <div className="flex min-h-full w-full flex-col items-center justify-start py-10 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {/* Letter header */}
          <div 
            className="hidden"
            style={{ borderColor: '#2a2a2a' }}
          >
            <div 
              className="text-sm font-mono uppercase tracking-[0.3em] mb-2"
              style={{ color: '#606060' }}
            >
              PERSONAL FILE
            </div>
            <div 
              className="text-xs font-mono uppercase tracking-wider"
              style={{ color: '#f3c06b' }}
            >
              AUTHORIZED ACCESS ONLY
            </div>
          </div>
          
          <div className="wax-seal" aria-hidden="true">
            <span>♡</span>
          </div>

          {/* Letter */}
          <div 
            className="parchment-letter relative w-full shadow-2xl"
          >
            {/* Paper texture */}
            <div 
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: 'repeating-linear-gradient(0deg, rgba(0,0,0,0.05), rgba(0,0,0,0.05) 1px, transparent 1px, transparent 24px)',
              }}
            />
            
            <div className="parchment-text relative z-10">
              <div className="hidden">
                <div className="text-xs uppercase tracking-[0.3em] mb-2">
                  CERTIFICATE OF COMPLETION
                </div>
                <div className="text-3xl font-black uppercase tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {caseData.title}
                </div>
                <div className="mt-2 text-sm uppercase tracking-widest">
                  Case File {currentCaseNumber} Solved
                </div>
              </div>

              <p className="hidden">
                {caseData.ending.headline}
              </p>

              {caseData.ending.letter.split('\n\n').map((paragraph) => (
                <p key={paragraph} className="mb-4 whitespace-pre-line">
                  {paragraph}
                </p>
              ))}

              {(caseData.ending.signedBy || caseData.ending.signerTitle) && (
                <p className="text-right mt-8 font-bold">
                  {caseData.ending.signedBy}
                  {caseData.ending.signerTitle && (
                    <>
                      <br />
                      {caseData.ending.signerTitle}
                    </>
                  )}
                </p>
              )}

              <div className="hidden">
              <p className="mb-4">
                Dear Cupcake ❤️,
              </p>
              
              <p className="mb-4">
                You solved a case that challenged even experienced investigators.
              </p>
              
              <p className="mb-4">
                You questioned everything.<br />
                You noticed details others missed.
              </p>
              
              <p className="mb-4">
                But this investigation wasn&apos;t the only mystery.<br />
                There was one final truth waiting for you.
              </p>
              
              <p className="mb-4">
                I created this entire experience for you.<br />
                Every clue...<br />
                Every suspect...<br />
                Every piece of evidence...<br />
                Every late night spent solving this mystery...
              </p>
              
              <p className="mb-4">
                Was made because I wanted to give you something unforgettable.
              </p>
              
              <p className="mb-4">
                Thank you for always believing in me.
              </p>
              
              <p className="mb-4">
                I hope this made you smile.
              </p>
              
              <p className="text-right mt-8 font-bold">
                Love,<br />
                Kapil ❤️
              </p>
            </div>
          </div>
          
          </div>
          
          {/* Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center w-full max-w-3xl">
            <button
              onClick={() => setStep(2)}
              style={{
                padding: '1rem 2rem',
                backgroundColor: '#f3c06b',
                color: '#0a0a0a',
                border: 'none',
                fontSize: '0.875rem',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <Unlock size={20} />
              RETURN TO CASE ARCHIVE
            </button>
            
            <button
              onClick={() => router.push(`/dashboard`)}
              style={{
                padding: '1rem 2rem',
                backgroundColor: 'transparent',
                color: '#a0a0a0',
                border: '1px solid #2a2a2a',
                fontSize: '0.875rem',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <FileText size={20} />
              REVIEW CASE
            </button>
          </div>
        </div>
      )}
      
      {/* Step 2: Database unlock animation */}
      {step === 2 && (
        <div className="flex flex-col items-center justify-center w-full max-w-3xl animate-in fade-in duration-1000">
          <div 
            className="p-10 w-full text-center"
            style={{
              backgroundColor: '#121212',
              border: '1px solid #2a2a2a',
            }}
          >
            <div 
              className="text-2xl font-black mb-4 uppercase tracking-widest"
              style={{ fontFamily: 'Space Grotesk, sans-serif', color: '#f3c06b' }}
            >
              MAJOR CRIMES DATABASE
            </div>
            
            <div className="flex flex-col gap-4 mb-8">
              <div 
                className="text-sm font-mono text-left"
                style={{ color: '#606060' }}
              >
                UPLOADING INVESTIGATION...
              </div>
              
              <div 
                className="h-4 w-full"
                style={{ backgroundColor: '#1a1a1a' }}
              >
                <div 
                  className="h-full"
                  style={{
                    backgroundColor: '#f3c06b',
                    width: '100%',
                    animation: 'progress 2s ease-in-out',
                  }}
                />
              </div>
              
              <div 
                className="text-sm font-mono text-left"
                style={{ color: '#a0a0a0' }}
              >
                CASE STATUS UPDATED
              </div>
              
              <div 
                className="text-sm font-mono text-left flex items-center gap-2"
                style={{ color: '#226622' }}
              >
                <CheckCircle2 size={16} />
                CASE FILE {currentCaseNumber} ARCHIVED
              </div>
              
              {hasNextCase && (
                <div className="mt-8">
                  <div 
                    className="text-sm font-mono mb-4"
                    style={{ color: '#606060' }}
                  >
                    NEW INVESTIGATION AVAILABLE
                  </div>
                  
                  <div className="flex items-center justify-center gap-4">
                    <Lock size={24} />
                    <div 
                      className="text-2xl font-black uppercase tracking-widest"
                      style={{ color: '#a0a0a0' }}
                    >
                      UNLOCKING...
                    </div>
                    <Lock size={24} />
                  </div>
                  
                  <div className="mt-6">
                    <div 
                      className="text-xl font-bold uppercase tracking-widest"
                      style={{ color: '#f3c06b', fontFamily: 'Space Grotesk, sans-serif' }}
                    >
                      CASE FILE {nextCaseNumber}
                    </div>
                    <div 
                      className="text-lg mt-1"
                      style={{ color: '#a0a0a0' }}
                    >
                      {nextCase?.title}
                    </div>
                    <div 
                      className="mt-4 text-2xl font-bold uppercase"
                      style={{ color: '#226622' }}
                    >
                      ACCESS GRANTED
                    </div>
                  </div>
                </div>
              )}
              
              {!hasNextCase && (
                <div className="mt-8">
                  <div 
                    className="text-xl font-black uppercase tracking-widest"
                    style={{ color: '#f3c06b', fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    SEASON COMPLETE
                  </div>
                  <div className="mt-2 text-sm font-mono" style={{ color: '#606060' }}>
                    ALL CASES SOLVED
                  </div>
                </div>
              )}
            </div>
            
            <button
              onClick={() => router.push('/archive')}
              style={{
                padding: '1rem 2rem',
                backgroundColor: '#f3c06b',
                color: '#0a0a0a',
                border: 'none',
                fontSize: '0.875rem',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
              }}
            >
              <Unlock size={20} />
              GO TO ARCHIVE
            </button>
          </div>
        </div>
      )}
      
      {/* Global styles for animations */}
      <style jsx global>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }

        .parchment-letter {
          width: min(86vw, 820px);
          min-height: min(70vh, 760px);
          padding: clamp(4.25rem, 8vw, 6.5rem) clamp(1.4rem, 4.5vw, 4rem) clamp(2rem, 5vw, 4rem);
          background:
            radial-gradient(circle at 20% 18%, rgba(255, 255, 255, 0.45), transparent 28%),
            radial-gradient(circle at 76% 82%, rgba(128, 100, 54, 0.1), transparent 34%),
            linear-gradient(90deg, rgba(82, 84, 74, 0.22), transparent 2%, transparent 98%, rgba(82, 84, 74, 0.2)),
            #eee5cf;
          color: #24180e;
          clip-path: polygon(
            1.5% 4%, 5% 3.3%, 9% 4.2%, 13% 3.4%, 18% 4.1%, 23% 3.2%, 28% 4.2%,
            34% 3.3%, 41% 4%, 47% 3.2%, 54% 4%, 61% 3.3%, 68% 4.1%, 74% 3.4%,
            81% 4.1%, 88% 3.3%, 94% 4%, 98.5% 3.4%,
            98% 96%, 94% 96.8%, 89% 95.9%, 83% 96.9%, 77% 96.1%, 70% 97%,
            64% 96.1%, 57% 96.9%, 51% 96%, 44% 96.8%, 38% 96%, 31% 96.9%,
            25% 96.1%, 18% 96.9%, 12% 96%, 6% 96.8%, 1.5% 96%
          );
          filter: drop-shadow(0 28px 40px rgba(0, 0, 0, 0.5));
          box-shadow: inset 0 0 42px rgba(87, 70, 42, 0.18);
        }

        .parchment-letter::before {
          content: '';
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0.22;
          background-image:
            repeating-linear-gradient(0deg, rgba(80, 62, 30, 0.06), rgba(80, 62, 30, 0.06) 1px, transparent 1px, transparent 5px),
            repeating-linear-gradient(90deg, rgba(255, 255, 255, 0.18), rgba(255, 255, 255, 0.18) 1px, transparent 1px, transparent 7px);
          mix-blend-mode: multiply;
        }

        .parchment-text {
          max-width: 680px;
          margin: 0 auto;
          font-family: "Segoe Print", "Bradley Hand", "Comic Sans MS", cursive;
          font-size: clamp(1rem, 2.1vw, 1.35rem);
          line-height: 1.72;
          color: #24180e;
        }

        .parchment-text p {
          margin: 0 0 1.05rem;
        }

        .wax-seal {
          position: relative;
          z-index: 2;
          width: clamp(86px, 13vw, 124px);
          aspect-ratio: 1;
          margin-bottom: clamp(-58px, -6vw, -42px);
          border-radius: 48% 52% 45% 55% / 52% 43% 57% 48%;
          display: grid;
          place-items: center;
          color: rgba(255, 222, 205, 0.58);
          font-size: clamp(2.8rem, 7vw, 4.6rem);
          font-family: Georgia, serif;
          background:
            radial-gradient(circle at 34% 26%, rgba(255, 190, 174, 0.34), transparent 18%),
            radial-gradient(circle at 64% 72%, rgba(86, 4, 4, 0.46), transparent 38%),
            #8a1612;
          box-shadow:
            inset 0 5px 10px rgba(255, 170, 150, 0.26),
            inset 0 -9px 14px rgba(52, 0, 0, 0.48),
            0 8px 18px rgba(0, 0, 0, 0.34);
        }

        .wax-seal::before {
          content: '';
          position: absolute;
          inset: 16%;
          border: 3px solid rgba(94, 8, 6, 0.78);
          border-radius: 50%;
          box-shadow: inset 0 2px 5px rgba(255, 214, 197, 0.18);
        }

        .wax-seal span {
          position: relative;
          z-index: 1;
          transform: translateY(-0.08em);
          text-shadow: 0 2px 2px rgba(56, 0, 0, 0.45);
        }

        @media (max-width: 640px) {
          .parchment-letter {
            width: min(94vw, 820px);
            min-height: 72vh;
          }
        }
      `}</style>
    </div>
  );
}
