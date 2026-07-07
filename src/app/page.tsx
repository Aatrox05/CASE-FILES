'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ShieldAlert, Terminal } from 'lucide-react';
import { useGameStore } from '@/store/gameStore';
import { EASTER_EGGS } from '@/data/config';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoginPage() {
  const router = useRouter();
  const { hasSeenIntro, setHasSeenIntro, resetGame } = useGameStore();
  
  // States: 'intro-1', 'intro-2', 'booting', 'login'
  const [phase, setPhase] = useState<'intro-1' | 'intro-2' | 'booting' | 'login'>(
    hasSeenIntro ? 'login' : 'intro-1'
  );
  
  const [bootSequence, setBootSequence] = useState<string[]>([]);
  const [badgeId, setBadgeId] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [authenticating, setAuthenticating] = useState(false);

  useEffect(() => {
    if (hasSeenIntro) {
      setPhase('login');
      return;
    }

    if (phase === 'intro-1') {
      const timer = setTimeout(() => setPhase('intro-2'), 4000);
      return () => clearTimeout(timer);
    }
    
    if (phase === 'intro-2') {
      const timer = setTimeout(() => {
        setHasSeenIntro(true);
        setPhase('booting');
      }, 4000);
      return () => clearTimeout(timer);
    }

    if (phase === 'booting') {
      // Simulate terminal boot sequence
      const sequence = [
        'INITIALIZING SECURE CONNECTION...',
        'ESTABLISHING ENCRYPTED TUNNEL...',
        'CONNECTING TO MPD MAINFRAME...',
        'VERIFYING CREDENTIALS...',
        'SYSTEM READY.'
      ];

      let i = 0;
      const interval = setInterval(() => {
        if (i < sequence.length) {
          setBootSequence(prev => [...prev, sequence[i]]);
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => setPhase('login'), 800);
        }
      }, 400);

      return () => clearInterval(interval);
    }
  }, [phase, hasSeenIntro, setHasSeenIntro]);

  const handleBeginInvestigation = () => {
    setAuthenticating(true);
    setTimeout(() => {
      resetGame();
      router.push('/dashboard');
    }, 1000);
  };

  // Intro Sequence Rendering
  if (phase === 'intro-1' || phase === 'intro-2') {
    return (
      <div className="min-h-screen bg-[#0a0a0c] flex flex-col items-center justify-center p-4">
        <AnimatePresence mode="wait">
          {phase === 'intro-1' && (
            <motion.div
              key="text1"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="text-white text-xl md:text-3xl font-serif tracking-wide text-center"
            >
              Every clue tells the truth.
            </motion.div>
          )}
          {phase === 'intro-2' && (
            <motion.div
              key="text2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.5 }}
              className="text-white text-xl md:text-3xl font-serif tracking-wide text-center"
            >
              But not the whole truth.
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  // Welcome Screen Rendering
  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-300 flex flex-col relative overflow-hidden font-mono selection:bg-amber-500/30">
      {/* Background Matrix/Grid texture can be simulated with a faint repeating radial gradient or just color */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
      </div>

      {/* Top Bar */}
      <div className="absolute top-4 right-4 flex items-center gap-2 text-xs tracking-widest text-slate-500 opacity-60 leading-normal">
        <span>volume_up</span>
        <span>AMBIENT_OS_ACTIVE</span>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-8 relative z-10 w-full max-w-4xl mx-auto">
        
        {/* Shield Header */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center mb-6"
        >
          <div className="w-16 h-16 rounded-full border border-dashed border-amber-600/40 flex items-center justify-center mb-4 relative">
            <ShieldAlert size={24} className="text-amber-500" />
            {/* Outer spinning ring effect */}
            <div className="absolute inset-[-4px] rounded-full border border-amber-500/10 border-t-amber-500/40 animate-spin" style={{ animationDuration: '4s' }}></div>
          </div>
          <div className="text-amber-500 text-[10px] font-bold tracking-[0.2em] leading-normal text-center">
            CONFIDENTIAL INVESTIGATION DIVISION
          </div>
        </motion.div>

        {/* Welcome Text */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex flex-col items-center text-center mb-8"
        >
          <div className="text-xs tracking-widest text-slate-500 mb-4 leading-normal">
            ACCESS GRANTED / BIOMETRIC_MATCH
          </div>
          <h1 className="text-3xl md:text-4xl font-sans font-extrabold text-amber-100 tracking-tight leading-tight">
            Welcome, Detective {EASTER_EGGS.detectiveNickname}.
          </h1>
        </motion.div>

        {/* Profile Image Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="flex flex-col items-center mb-8"
        >
          <div className="text-[10px] tracking-widest text-slate-600 mb-2 leading-normal">TARGET_LOCKED</div>
          <div className="relative w-32 h-32 rounded-full flex items-center justify-center mb-2">
            <div className="absolute inset-0 rounded-full border-2 border-slate-700"></div>
            <div className="absolute inset-2 rounded-full border border-dashed border-slate-500"></div>
            <div className="absolute inset-4 rounded-full overflow-hidden bg-slate-900 border border-slate-600">
              {/* Note: Placeholder image - would use PLAYER_CONFIG.welcomePhoto here */}
              <img src="/assets/images/detective.jpg" alt="Detective Profile" className="w-full h-full object-cover grayscale opacity-80" />
            </div>
            <div className="absolute bottom-4 right-2 bg-slate-800 border border-slate-600 text-[8px] px-1 rounded text-slate-300 leading-normal">
              IDENTIFIED ✓
            </div>
          </div>
          <div className="text-[10px] tracking-widest text-slate-600 leading-normal">ID_299-AX_RECOGNIZED</div>
        </motion.div>

        {/* Intro Mission Briefing */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="max-w-2xl text-center flex flex-col items-center gap-6 mb-8 px-4"
        >
          <div className="text-amber-200/80 text-sm leading-relaxed">
            Hello, Detective. This investigation has remained unsolved for years... <span className="animate-blink inline-block w-2 h-4 bg-amber-500/70 align-middle ml-1"></span>
          </div>
          <div className="text-slate-400 text-sm italic font-serif leading-relaxed">
            The records were purged, the witnesses silenced.<br/>
            But the truth is still buried in the static. Are you ready to dig?
          </div>
        </motion.div>

        {/* Action Button */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <button 
            onClick={handleBeginInvestigation}
            disabled={authenticating}
            className="group relative px-8 py-3 bg-[#f3c06b] hover:bg-amber-300 text-black font-bold text-xs tracking-widest transition-colors duration-300 disabled:opacity-50"
          >
            {/* Corner brackets */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#f3c06b] -translate-x-1 -translate-y-1 group-hover:-translate-x-2 group-hover:-translate-y-2 transition-transform"></div>
            <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#f3c06b] translate-x-1 -translate-y-1 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform"></div>
            <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#f3c06b] -translate-x-1 translate-y-1 group-hover:-translate-x-2 group-hover:translate-y-2 transition-transform"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#f3c06b] translate-x-1 translate-y-1 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform"></div>
            
            {authenticating ? 'INITIALIZING...' : 'BEGIN INVESTIGATION'}
          </button>
        </motion.div>
      </div>

      {/* Footer Meta Data */}
      <div className="absolute bottom-4 left-4 flex flex-col gap-1 text-[10px] tracking-widest text-slate-600 leading-normal">
        <div>DEPARTMENT OF JUSTICE - CLASSIFIED MATERIAL</div>
        <div>CASE_STATUS: REDACTED_PENDING_REVIEW</div>
      </div>
      
      <div className="absolute bottom-4 right-4 text-[10px] tracking-widest text-slate-600 leading-normal">
        S.Y.S_HEALTH: OPTIMAL // PING: 14MS
      </div>
    </div>
  );
}
