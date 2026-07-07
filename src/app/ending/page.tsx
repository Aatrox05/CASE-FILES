'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useGameStore } from '@/store/gameStore';
import { EASTER_EGGS } from '@/data/config';
import { ShieldAlert, LogOut } from 'lucide-react';
import Link from 'next/link';

export default function EndingPage() {
  const { isGameComplete } = useGameStore();
  const router = useRouter();
  const [showLetter, setShowLetter] = useState(false);

  useEffect(() => {
    // If somehow they get here without completing the game, kick them out
    if (!isGameComplete) {
      router.push('/dashboard');
    }

    // Trigger the letter animation after a short delay
    const timer = setTimeout(() => {
      setShowLetter(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, [isGameComplete, router]);

  if (!isGameComplete) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background seal/logo watermark */}
      <div className="absolute opacity-5 pointer-events-none" style={{ transform: 'scale(10)' }}>
        <ShieldAlert size={100} />
      </div>

      <div className={`transition-all duration-1000 ease-in-out w-full max-w-2xl ${showLetter ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold font-mono text-status-success tracking-widest mb-2">CASE CLOSED</h1>
          <p className="text-muted font-mono uppercase tracking-widest">WARRANT ISSUED FOR DANIEL VOSS</p>
        </div>

        <div className="panel p-8 bg-[#fcf8e3] text-[#1e1e1e] shadow-2xl relative rotate-1">
          {/* Paper texture/styling */}
          <div className="absolute inset-0 pointer-events-none opacity-10" style={{ backgroundImage: 'linear-gradient(transparent 95%, #000 5%)', backgroundSize: '100% 2rem' }}></div>
          
          <div className="relative z-10" style={{ fontFamily: 'Caveat, cursive, "Comic Sans MS", sans-serif', fontSize: '1.4rem', lineHeight: '2rem' }}>
            <p>Dear {EASTER_EGGS.detectiveNickname},</p>
            
            <p className="mt-4">
              I told the Chief you were the only one who could crack this case, and you proved me right. 
              Because of your meticulous work, Daniel Voss is in custody, and Marcus Hargrove is facing a 
              federal indictment for the embezzlement scheme at his firm.
            </p>

            <p className="mt-4">
              Elena Whitmore has been charged with evidence tampering and obstruction, though she avoided 
              the murder charge. James Whitmore was cleared entirely.
            </p>

            <p className="mt-4">
              You saw through the lies, {EASTER_EGGS.detectiveNickname}. You didn't let the staged scene, the fake witness statement, or 
              the thermostat trick fool you. 
            </p>

            <p className="mt-4">
              Take some time off. Go grab a coffee at {EASTER_EGGS.cafeName}. Spend some time with {EASTER_EGGS.petName}. 
              Listen to that Ed Sheeran song you love. You've earned it.
            </p>

            <p className="mt-4">
              But keep your phone on. Because you know as well as I do... there's always another case.
            </p>

            <p className="mt-8 text-right font-bold">
              - Captain Morrison<br />
              Metropolitan Police Department
            </p>
          </div>
        </div>

        <div className="mt-12 text-center flex justify-center">
          <Link href="/" className="btn border bg-background flex items-center gap-2">
            <LogOut size={16} /> LOG OUT
          </Link>
        </div>
        
      </div>
    </div>
  );
}
