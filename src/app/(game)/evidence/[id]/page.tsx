'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useCaseData } from '@/store/useCaseData';
import { useGameStore } from '@/store/gameStore';
import { ArrowLeft, Bookmark, BookmarkCheck, AlertCircle, Lock } from 'lucide-react';
import Link from 'next/link';

export default function EvidenceViewer() {
  const params = useParams();
  const router = useRouter();
  const id = typeof params.id === 'string' ? params.id : '';
  
  const { evidence: allEvidence } = useCaseData();
  const evidence = allEvidence.find(e => e.id === id);
  const { markEvidenceViewed, addBookmark, removeBookmark, getCurrentCaseState } = useGameStore();
  const { viewedEvidence, unlockedEvidence, bookmarks } = getCurrentCaseState();
  
  const [loading, setLoading] = useState(true);
  
  const isBookmarked = bookmarks.includes(id);

  useEffect(() => {
    if (evidence) {
      // Simulate decryption/loading delay for immersion
      const timer = setTimeout(() => {
        setLoading(false);
        // Mark as viewed once loaded
        markEvidenceViewed(id);
      }, 800);
      return () => clearTimeout(timer);
    } else {
      setLoading(false);
    }
  }, [evidence, id, markEvidenceViewed]);

  if (!evidence) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <AlertCircle size={48} className="text-danger" />
        <h1 className="text-xl font-mono text-danger">ERROR 404: FILE NOT FOUND</h1>
        <button onClick={() => router.push('/evidence')} className="btn border mt-4">
          RETURN TO DATABASE
        </button>
      </div>
    );
  }

  const isUnlocked = !evidence.locked || unlockedEvidence.includes(evidence.id);

  if (!isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-4">
        <Lock size={64} className="text-danger mb-4" />
        <h1 className="text-2xl font-mono text-danger glitch">ACCESS DENIED</h1>
        <p className="font-mono text-muted">You do not have clearance to view this file.</p>
        <p className="font-mono text-sm text-accent mt-4 bg-accent/10 p-2 rounded border border-accent">
          HINT: {evidence.unlockHint}
        </p>
        <button onClick={() => router.push('/evidence')} className="btn border mt-8">
          RETURN TO DATABASE
        </button>
      </div>
    );
  }

  const toggleBookmark = () => {
    if (isBookmarked) {
      removeBookmark(id);
    } else {
      addBookmark(id);
    }
  };

  return (
    <div className="flex flex-col h-full gap-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <Link href="/evidence" className="btn border bg-transparent flex items-center gap-2" style={{ textDecoration: 'none' }}>
          <ArrowLeft size={16} /> BACK
        </Link>
        <button onClick={toggleBookmark} className={`btn border flex items-center gap-2 ${isBookmarked ? 'bg-primary/20 text-primary border-primary' : ''}`}>
          {isBookmarked ? <BookmarkCheck size={16} /> : <Bookmark size={16} />}
          {isBookmarked ? 'BOOKMARKED' : 'BOOKMARK FILE'}
        </button>
      </div>

      <div className="panel flex-1 flex flex-col overflow-hidden relative">
        {loading ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-surface z-10 gap-4">
            <div className="font-mono text-primary animate-pulse text-xl">DECRYPTING FILE...</div>
            <div className="w-64 h-2 bg-background border border-surface-border rounded overflow-hidden">
              <div className="h-full bg-primary" style={{ width: '100%', animation: 'progress 0.8s ease-out' }}></div>
            </div>
            <style>{`
              @keyframes progress {
                0% { width: 0%; }
                100% { width: 100%; }
              }
            `}</style>
          </div>
        ) : null}

        <div className="panel-header bg-background">
          <div className="flex flex-col">
            <span className="text-xs font-mono text-muted">FILE ID: {evidence.id}</span>
            <h1 className="text-xl font-bold font-mono m-0 mt-1">{evidence.title}</h1>
          </div>
          <div className="stamp stamp-evidence">
            {evidence.category.replace('-', ' ')}
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1 bg-[#1a1c23]">
          {/* Main Content Rendering based on format */}
          {evidence.format === 'photograph' && (
            <div className="border border-surface-border p-2 bg-background mb-6 text-center max-w-2xl mx-auto">
              <div className="bg-surface-hover aspect-video flex items-center justify-center mb-2">
                <span className="text-muted font-mono">[IMAGE RENDER AREA]</span>
                {/* Image tag will go here once assets are generated */}
              </div>
              <p className="text-xs font-mono text-muted text-left mt-2 whitespace-pre-wrap">
                {evidence.content}
              </p>
            </div>
          )}

          {evidence.format === 'document' && (
            <div className="bg-[#f0ecd6] text-black p-8 max-w-3xl mx-auto shadow-lg font-serif" style={{ fontFamily: 'Times New Roman, serif' }}>
              <pre className="whitespace-pre-wrap font-inherit m-0 text-sm leading-relaxed" style={{ fontFamily: 'inherit' }}>
                {evidence.content}
              </pre>
            </div>
          )}
          
          {evidence.format === 'handwritten' && (
            <div className="bg-[#fcf8e3] text-[#1e1e1e] p-8 max-w-3xl mx-auto shadow-lg" style={{ fontFamily: 'Caveat, cursive, "Comic Sans MS", sans-serif', fontSize: '1.2rem', backgroundImage: 'linear-gradient(transparent 95%, #e1d8b9 5%)', backgroundSize: '100% 1.5rem', lineHeight: '1.5rem' }}>
              <pre className="whitespace-pre-wrap m-0 bg-transparent border-none overflow-hidden" style={{ fontFamily: 'inherit' }}>
                {evidence.content}
              </pre>
            </div>
          )}

          {(evidence.format === 'digital' || evidence.format === 'financial') && (
            <div className="bg-background border border-primary/30 p-6 max-w-3xl mx-auto font-mono text-sm shadow-[0_0_15px_rgba(0,120,255,0.1)]">
              <pre className="whitespace-pre-wrap text-[#d0d0d0] m-0">
                {evidence.content}
              </pre>
            </div>
          )}

          {/* Key Clues Section (For the player's notes/understanding) */}
          <div className="mt-8 pt-6 border-t border-surface-border">
            <h3 className="font-mono text-accent mb-4 text-sm font-bold flex items-center gap-2">
              <AlertCircle size={16} /> INVESTIGATOR OBSERVATIONS
            </h3>
            <ul className="flex flex-col gap-2 m-0 pl-4">
              {evidence.keyClues?.map((clue, idx) => (
                <li key={idx} className="font-mono text-sm text-foreground list-disc marker:text-primary">
                  {clue}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
