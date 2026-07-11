'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCaseData } from '@/store/useCaseData';
import { useGameStore } from '@/store/gameStore';
import { ShieldAlert, AlertTriangle, FileText } from 'lucide-react';
import Link from 'next/link';

export default function SubmitReportPage() {
  const router = useRouter();
  const { getCurrentCaseState, completeCase, currentCaseNumber } = useGameStore();
  const { viewedEvidence } = getCurrentCaseState();
  const { solution: SOLUTION, caseData } = useCaseData();
  
  const [killer, setKiller] = useState('');
  const [timeline, setTimeline] = useState('');
  const [weapon, setWeapon] = useState('');
  const [motive, setMotive] = useState('');
  const [how, setHow] = useState('');
  const [ev1, setEv1] = useState('');
  const [ev2, setEv2] = useState('');
  const [ev3, setEv3] = useState('');
  
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [agreed, setAgreed] = useState(false);

  // Helper to validate text inputs against keywords/aliases
  const validateText = (input: string, validSet: string | string[]) => {
    const normalizedInput = input.toLowerCase().trim();
    if (Array.isArray(validSet)) {
      return validSet.some(v => normalizedInput.includes(v.toLowerCase()));
    }
    return normalizedInput.includes(validSet.toLowerCase());
  };

  const validateKeywords = (input: string, keywords: string[], requiredMatches = 2) => {
    const normalizedInput = input.toLowerCase().trim();
    let matches = 0;
    keywords.forEach(kw => {
      if (normalizedInput.includes(kw.toLowerCase())) matches++;
    });
    return matches >= requiredMatches;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!agreed) {
      setError("You must certify the findings are accurate before submitting.");
      return;
    }
    
    setIsSubmitting(true);

    setTimeout(() => {
      // 1. Validate Killer
      if (!validateText(killer, SOLUTION.killerAliases)) {
        setError("INCORRECT PRIME SUSPECT. Review suspect profiles and physical evidence.");
        setIsSubmitting(false);
        return;
      }

      // 2. Validate Timeline
      if (!validateText(timeline, SOLUTION.timeline)) {
        setError("INCORRECT TIME OF DEATH. Check witness statements and physical evidence related to the environment.");
        setIsSubmitting(false);
        return;
      }

      // 3. Validate Weapon
      if (!validateText(weapon, SOLUTION.weaponAliases)) {
        setError("INCORRECT MURDER WEAPON.");
        setIsSubmitting(false);
        return;
      }

      // 4. Validate Motive
      if (!validateKeywords(motive, SOLUTION.motiveKeywords, 3)) {
        setError("INCORRECT MOTIVE. Why did the suspect commit the crime? Who stood to lose what?");
        setIsSubmitting(false);
        return;
      }

      // 5. Validate Method (How)
      if (!validateKeywords(how, SOLUTION.howKeywords, 2)) {
        setError("INCORRECT METHOD. How did they enter and exit? How was the scene staged?");
        setIsSubmitting(false);
        return;
      }

      // 6. Validate Evidence
      const providedEv = [ev1, ev2, ev3].map(e => e.toUpperCase().trim());
      const uniqueEv = new Set(providedEv);
      
      if (uniqueEv.size < 3) {
        setError("You must provide three UNIQUE pieces of evidence.");
        setIsSubmitting(false);
        return;
      }

      let validCount = 0;
      providedEv.forEach(ev => {
        if (SOLUTION.requiredEvidence.includes(ev) || SOLUTION.acceptableEvidence.includes(ev)) {
          validCount++;
        }
      });

      if (validCount < 3) {
        setError("EVIDENCE INSUFFICIENT. The provided evidence IDs do not definitively prove your conclusions beyond a reasonable doubt.");
        setIsSubmitting(false);
        return;
      }

      // If all checks pass
      completeCase(currentCaseNumber);
      router.push('/ending');
    }, 2000);
  };



  return (
    <div className="flex flex-col" style={{ padding: '2rem' }}>
      {/* Header Section */}
      <div className="mb-6 relative">
        <div className="stamp-classified" style={{ top: '10px', right: '40px' }}>
          CONFIDENTIAL
        </div>
        <h1 
          className="text-5xl font-black tracking-tight m-0"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          OFFICIAL REPORT SUBMISSION
        </h1>
        <div className="mt-2 flex items-center gap-4">
          <span className="text-sm font-mono" style={{ color: '#606060' }}>
            FORM 12-B: CASE RESOLUTION
          </span>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-xs font-bold px-2 py-1" style={{ backgroundColor: '#9f2222', color: '#ffffff' }}>
              PRIORITY: OMEGA
            </span>
            <span className="text-xs font-mono" style={{ color: '#606060' }}>
              TIMESTAMP: {new Date().toISOString().replace('T', ' ').substring(0, 19)}
            </span>
          </div>
        </div>
        <p className="mt-4 text-sm" style={{ color: '#a0a0a0' }}>
          Submit all findings for {caseData.title}. Ensure the suspect, weapon, and motive align with logged digital evidence. Discrepancies will result in administrative reprimand.
        </p>
      </div>

      {/* Main Form */}
      <div 
        className="p-6"
        style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* 1. Identify the Killer */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-2">
                <div 
                  className="w-6 h-6 flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: '#f3c06b', color: '#0a0a0a' }}
                >
                  1
                </div>
                <label className="text-sm font-bold font-mono uppercase tracking-wider" style={{ color: '#f3c06b' }}>
                  IDENTIFY THE KILLER
                </label>
              </div>
              <div className="text-xs font-mono mb-1" style={{ color: '#606060' }}>
                Name of the individual who pulled the trigger
              </div>
              <input
                type="text"
                required
                value={killer}
                onChange={(e) => setKiller(e.target.value)}
                style={{
                  width: '100%',
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #2a2a2a',
                  padding: '1rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: '#ffffff',
                  outline: 'none',
                  fontSize: '1rem'
                }}
                placeholder="ENTER FULL NAME..."
              />
            </div>

            {/* 4. Motive */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-2">
                <div 
                  className="w-6 h-6 flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: '#f3c06b', color: '#0a0a0a' }}
                >
                  4
                </div>
                <label className="text-sm font-bold font-mono uppercase tracking-wider" style={{ color: '#f3c06b' }}>
                  MOTIVE
                </label>
              </div>
              <div className="text-xs font-mono mb-1" style={{ color: '#606060' }}>
                Explain the primary motive for the murder...
              </div>
              <textarea
                required
                value={motive}
                onChange={(e) => setMotive(e.target.value)}
                rows={4}
                style={{
                  width: '100%',
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #2a2a2a',
                  padding: '1rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: '#ffffff',
                  outline: 'none',
                  resize: 'none',
                  fontSize: '1rem'
                }}
                placeholder="ANALYSIS OF INTENT..."
              />
            </div>

            {/* 2. True Time of Death */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-2">
                <div 
                  className="w-6 h-6 flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: '#f3c06b', color: '#0a0a0a' }}
                >
                  2
                </div>
                <label className="text-sm font-bold font-mono uppercase tracking-wider" style={{ color: '#f3c06b' }}>
                  TRUE TIME OF DEATH
                </label>
              </div>
              <div className="text-xs font-mono mb-1" style={{ color: '#606060' }}>
                Verified timestamp of expiration
              </div>
              <input
                type="text"
                required
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                style={{
                  width: '100%',
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #2a2a2a',
                  padding: '1rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: '#ffffff',
                  outline: 'none',
                  fontSize: '1rem'
                }}
                placeholder="e.g., 10:45 PM"
              />
            </div>

            {/* 3. Murder Weapon */}
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-2">
                <div 
                  className="w-6 h-6 flex items-center justify-center text-xs font-bold"
                  style={{ backgroundColor: '#f3c06b', color: '#0a0a0a' }}
                >
                  3
                </div>
                <label className="text-sm font-bold font-mono uppercase tracking-wider" style={{ color: '#f3c06b' }}>
                  MURDER WEAPON
                </label>
              </div>
              <div className="text-xs font-mono mb-1" style={{ color: '#606060' }}>
                Type of weapon used
              </div>
              <input
                type="text"
                required
                value={weapon}
                onChange={(e) => setWeapon(e.target.value)}
                style={{
                  width: '100%',
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #2a2a2a',
                  padding: '1rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: '#ffffff',
                  outline: 'none',
                  fontSize: '1rem'
                }}
                placeholder="SPECIFY INSTRUMENT..."
              />
            </div>
          </div>

          {/* 5. Means & Opportunity (How) */}
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 mb-2">
              <div 
                className="w-6 h-6 flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: '#f3c06b', color: '#0a0a0a' }}
              >
                5
              </div>
              <label className="text-sm font-bold font-mono uppercase tracking-wider" style={{ color: '#f3c06b' }}>
                MEANS & OPPORTUNITY (HOW)
              </label>
            </div>
            <textarea
              required
              value={how}
              onChange={(e) => setHow(e.target.value)}
              rows={5}
              style={{
                width: '100%',
                backgroundColor: '#0a0a0a',
                border: '1px solid #2a2a2a',
                padding: '1rem',
                fontFamily: 'IBM Plex Mono, monospace',
                color: '#ffffff',
                outline: 'none',
                resize: 'none',
                fontSize: '1rem'
              }}
              placeholder="CRIME RECONSTRUCTION..."
            />
          </div>

          {/* 6. Supporting Evidence */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 mb-2">
              <div 
                className="w-6 h-6 flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: '#f3c06b', color: '#0a0a0a' }}
              >
                6
              </div>
              <label className="text-sm font-bold font-mono uppercase tracking-wider" style={{ color: '#f3c06b' }}>
                SUPPORTING EVIDENCE
              </label>
            </div>
            <p className="text-xs font-mono m-0" style={{ color: '#606060' }}>Provide the IDs of three key pieces of evidence that prove your theory.</p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <input
                type="text"
                required
                value={ev1}
                onChange={(e) => setEv1(e.target.value)}
                style={{
                  width: '100%',
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #2a2a2a',
                  padding: '1rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: '#ffffff',
                  outline: 'none',
                  fontSize: '1rem',
                  textTransform: 'uppercase'
                }}
                placeholder="REF#"
              />
              <input
                type="text"
                required
                value={ev2}
                onChange={(e) => setEv2(e.target.value)}
                style={{
                  width: '100%',
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #2a2a2a',
                  padding: '1rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: '#ffffff',
                  outline: 'none',
                  fontSize: '1rem',
                  textTransform: 'uppercase'
                }}
                placeholder="REF#"
              />
              <input
                type="text"
                required
                value={ev3}
                onChange={(e) => setEv3(e.target.value)}
                style={{
                  width: '100%',
                  backgroundColor: '#0a0a0a',
                  border: '1px solid #2a2a2a',
                  padding: '1rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  color: '#ffffff',
                  outline: 'none',
                  fontSize: '1rem',
                  textTransform: 'uppercase'
                }}
                placeholder="REF#"
              />
            </div>
          </div>

          {error && (
            <div 
              className="p-4 flex flex-col gap-3 mt-4"
              style={{ 
                backgroundColor: 'rgba(159, 34, 34, 0.1)', 
                border: '1px solid #9f2222',
                color: '#9f2222',
                fontFamily: 'IBM Plex Mono, monospace',
                fontSize: '0.875rem'
              }}
            >
              <div className="flex items-start gap-3">
                <AlertTriangle className="shrink-0" />
                <div>
                  <strong>SUBMISSION REJECTED</strong><br />
                  {error}
                </div>
              </div>
              <div className="flex justify-center mt-2">
                <img src="/assets/images/wrong.jpg" alt="Wrong Answer" className="max-w-xs border border-[#9f2222]" />
              </div>
            </div>
          )}

          {/* Certification Section */}
          <div 
            className="p-6 mt-6"
            style={{ 
              backgroundColor: 'rgba(159, 34, 34, 0.05)', 
              border: '1px solid rgba(159, 34, 34, 0.3)'
            }}
          >
            <div className="flex items-start gap-3 mb-4">
              <AlertTriangle size={24} style={{ color: '#9f2222' }} />
              <div>
                <div className="font-bold uppercase" style={{ color: '#9f2222' }}>
                  CAUTION: SUBMISSION IS FINAL
                </div>
                <div className="text-sm mt-1" style={{ color: '#a0a0a0' }}>
                  Insufficient evidence or logical fallacies will result in case failure and suspension of your clearance level.
                </div>
              </div>
            </div>

            <label className="flex items-start gap-3 cursor-pointer">
              <input 
                type="checkbox" 
                checked={agreed} 
                onChange={(e) => setAgreed(e.target.checked)} 
                style={{ 
                  marginTop: '0.25rem', 
                  width: '16px', 
                  height: '16px', 
                  accentColor: '#f3c06b' 
                }} 
              />
              <span className="text-sm font-mono" style={{ color: '#a0a0a0' }}>
                I certify that the findings presented are accurate and legally binding.
              </span>
            </label>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button 
              type="submit" 
              disabled={isSubmitting}
              style={{
                width: '100%',
                padding: '1.25rem 2rem',
                backgroundColor: '#f3c06b',
                color: '#0a0a0a',
                border: 'none',
                fontSize: '0.875rem',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                cursor: isSubmitting ? 'wait' : 'pointer',
                opacity: isSubmitting ? 0.5 : 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem'
              }}
            >
              <FileText size={20} />
              {isSubmitting ? 'VALIDATING REPORT...' : 'SUBMIT REPORT TO D.A.'}
            </button>
            
            <div className="flex justify-center">
              <button 
                type="button"
                onClick={() => router.push('/dashboard')} 
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#606060',
                  fontSize: '0.75rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  textDecoration: 'underline',
                  cursor: 'pointer'
                }}
              >
                SAVE DRAFT FOR LATER
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* Footer Bar */}
      <div 
        className="mt-8 flex items-center justify-between px-6 py-3"
        style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}
      >
        <div className="flex items-center gap-8">
          <span className="text-xs font-mono" style={{ color: '#606060' }}>
            PRIVACY PROTOCOL
          </span>
          <span className="text-xs font-mono" style={{ color: '#606060' }}>
            USER ACCESS LOG
          </span>
          <span className="text-xs font-mono" style={{ color: '#606060' }}>
            SYSTEM HEALTH
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono" style={{ color: '#606060' }}>
            TERMINAL NODE: DC-FED-09
          </span>
          <span className="text-xs font-mono" style={{ color: '#f3c06b' }}>
            CONNECTED
          </span>
        </div>
      </div>
    </div>
  );
}
