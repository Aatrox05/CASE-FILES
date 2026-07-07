'use client';

import { useGameStore } from '@/store/gameStore';
import { ALL_EVIDENCE } from '@/data/evidence';
import { SUSPECTS } from '@/data/suspects';
import { EASTER_EGGS } from '@/data/config';
import { FileText, Terminal, ShieldAlert, User, MapPin, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Dashboard() {
  const { viewedEvidence, unlockedEvidence } = useGameStore();

  const totalEvidence = ALL_EVIDENCE.length;
  const viewedCount = viewedEvidence.length;
  const progressPercentage = Math.round((viewedCount / totalEvidence) * 100);

  // Get recently viewed evidence
  const recentActivity = ALL_EVIDENCE
    .filter(e => viewedEvidence.includes(e.id))
    .slice(-5)
    .reverse();

  return (
    <div className="flex flex-col" style={{ padding: '2rem' }}>
      
      {/* Case Title Section */}
      <div className="mb-6 relative">
        <div className="stamp-classified" style={{ top: '10px', right: '40px' }}>
          Classified
        </div>
        <h1 
          className="text-5xl font-black tracking-tight m-0"
          style={{ fontFamily: 'Space Grotesk, sans-serif' }}
        >
          CASE 001: <span style={{ color: '#f3c06b' }}>THE MANHATTAN CIPHER</span>
        </h1>
        <div className="mt-2 flex items-center gap-4">
          <span className="text-sm font-mono" style={{ color: '#606060' }}>
            TERMINAL_REF: 4492-X
          </span>
          <span className="text-sm font-mono" style={{ color: '#606060' }}>
            •
          </span>
          <span className="text-sm font-mono" style={{ color: '#606060' }}>
            TIMESTAMP: 2024-10-18 14:22:01 EST
          </span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Left Column: Evidence Photo + Victim Profile */}
        <div className="grid grid-cols-2 gap-4">
          {/* Evidence Photo Card */}
          <div 
            className="p-4 flex flex-col"
            style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}
          >
            <div 
              className="text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: '#a0a0a0', fontFamily: 'IBM Plex Mono, monospace' }}
            >
              EVIDENCE_001A // CRIME_SCENE_PHOTO
            </div>
            <div className="flex-1 relative">
              <img 
                src="/assets/images/crime-scene/photo-01.jpg" 
                alt="Crime Scene" 
                className="w-full h-full object-cover"
                style={{ filter: 'grayscale(30%)' }}
              />
              <div 
                className="absolute bottom-3 left-3 px-3 py-1"
                style={{ backgroundColor: 'rgba(243, 192, 107, 0.9)', color: '#0a0a0a', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase' }}
              >
                LVL 4 CLEARANCE REQ
              </div>
            </div>
            <div 
              className="mt-3 text-sm"
              style={{ color: '#a0a0a0' }}
            >
              SCENE: EXTERIOR, LOWER MANHATTAN, RAIN-SLICKED ALLEY. NO FORCED ENTRY RECORDED.
            </div>
          </div>

          {/* Victim Profile Card */}
          <div 
            className="p-6 flex flex-col"
            style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}
          >
            <div 
              className="text-xs font-bold uppercase tracking-widest mb-4 pb-2 border-b"
              style={{ color: '#a0a0a0', fontFamily: 'IBM Plex Mono, monospace', borderColor: '#2a2a2a' }}
            >
              VIC_PROFILE_01 // CLASSIFIED
            </div>
            <div className="flex gap-4">
              <div className="w-28 h-36 flex-shrink-0" style={{ border: '2px solid #f3c06b' }}>
                <img 
                  src="/assets/images/evidence/document-victim-id.jpg" 
                  alt="Victim" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="grid grid-cols-2 gap-y-3 gap-x-4">
                  <div>
                    <div className="text-xs uppercase tracking-wider" style={{ color: '#606060' }}>Full Name</div>
                    <div className="font-bold mt-1">REDACTED, THOMAS</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider" style={{ color: '#606060' }}>Age/DOB</div>
                    <div className="font-bold mt-1">34 // 1990-05-12</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider" style={{ color: '#606060' }}>Occupation</div>
                    <div className="font-bold mt-1">CYBER-SECURITY ARCHITECT</div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider" style={{ color: '#606060' }}>Threat Level</div>
                    <div className="font-bold mt-1" style={{ color: '#9f2222' }}>CRITICAL</div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t" style={{ borderColor: '#2a2a2a' }}>
                  <div className="text-xs leading-relaxed" style={{ color: '#a0a0a0' }}>
                    PSYCHOLOGICAL ANALYSIS: Subject exhibited high levels of anxiety prior to disappearance. Encrypted logs suggest a breach in the corporate firewall. No known history of substance abuse. Last seen departing from central transit hub at 22:00 hours.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Medical Examiner + System Logs */}
        <div className="grid grid-cols-1 gap-4">
          {/* Medical Examiner Report */}
          <div 
            className="p-6 flex flex-col"
            style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}
          >
            <div 
              className="flex justify-between items-center mb-4 pb-2 border-b"
              style={{ borderColor: '#2a2a2a' }}
            >
              <div 
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: '#a0a0a0', fontFamily: 'IBM Plex Mono, monospace' }}
              >
                MEDICAL EXAMINER REPORT // ATTACHMENT_05
              </div>
              <div 
                className="px-2 py-1 text-xs font-bold uppercase"
                style={{ backgroundColor: 'rgba(159, 34, 34, 0.2)', color: '#9f2222' }}
              >
                Biohazard Alert
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs uppercase tracking-wider mb-2" style={{ color: '#606060' }}>External Examination</div>
                <ul className="text-sm space-y-1" style={{ color: '#a0a0a0' }}>
                  <li>• Laceration to left temporal region.</li>
                  <li>• Traces of unknown chemical catalyst.</li>
                  <li>• Bruising consistent with high-pressure grip.</li>
                  <li>• No defensive wounds on upper extremities.</li>
                </ul>
              </div>
              <div>
                <img 
                  src="/assets/images/evidence/photo-autopsy.jpg" 
                  alt="Autopsy" 
                  className="w-full h-48 object-cover opacity-80"
                  style={{ filter: 'grayscale(50%)' }}
                />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t" style={{ borderColor: '#2a2a2a' }}>
              <div 
                className="text-xs font-bold uppercase tracking-wider"
                style={{ color: '#f3c060' }}
              >
                PRIMARY CAUSE: ACUTE NEURO-TOXIC PARALYSIS
              </div>
            </div>
          </div>

          {/* System Logs */}
          <div 
            className="p-6 flex flex-col"
            style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}
          >
            <div 
              className="text-xs font-bold uppercase tracking-widest mb-4 pb-2 border-b"
              style={{ color: '#a0a0a0', fontFamily: 'IBM Plex Mono, monospace', borderColor: '#2a2a2a' }}
            >
              SYSTEM_LOGS // LAB_SEQUENCER_22
            </div>
            <div className="space-y-3 font-mono text-xs" style={{ color: '#a0a0a0' }}>
              <div className="flex items-start gap-2">
                <span style={{ color: '#f3c06b' }}>[2024-10-18 14:22:01]</span>
                <span>SAMPLE_X-09 INGESTED. CHROMATOGRAPHY RUNNING...</span>
              </div>
              <div className="flex items-start gap-2">
                <span style={{ color: '#606060' }}>[2024-10-18 14:18:45]</span>
                <span>PH LEVELS WITHIN NORMAL MARGINS. NO TRACES OF OPIATES.</span>
              </div>
              <div className="flex items-start gap-2">
                <span style={{ color: '#9f2222' }}>[2024-10-18 14:22:10]</span>
                <span>ALERT! ANOMALOUS PEAK DETECTED AT 428NM. SYNTHETIC PROTEIN IDENTIFIED.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bar */}
      <div 
        className="mt-8 flex items-center justify-between px-6 py-3"
        style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}
      >
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <Terminal size={14} style={{ color: '#606060' }} />
            <span className="text-xs font-mono" style={{ color: '#606060' }}>PRIVACY PROTOCOL</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldAlert size={14} style={{ color: '#606060' }} />
            <span className="text-xs font-mono" style={{ color: '#606060' }}>USER ACCESS LOG</span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={14} style={{ color: '#606060' }} />
            <span className="text-xs font-mono" style={{ color: '#606060' }}>SYSTEM HEALTH</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#226622' }}></span>
          <span className="text-xs font-mono" style={{ color: '#606060' }}>SYSTEM ONLINE</span>
        </div>
      </div>
    </div>
  );
}
