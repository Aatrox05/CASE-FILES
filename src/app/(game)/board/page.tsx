'use client';

import { Plus, FileText, Link2 } from 'lucide-react';

export default function EvidenceBoardPage() {
  return (
    <div className="h-full flex flex-col">
      
      {/* Header */}
      <div 
        className="p-6 flex items-start justify-between"
        style={{ borderBottom: '1px solid #2a2a2a' }}
      >
        <div className="relative">
          <h1 
            className="text-5xl font-black tracking-tight"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            EVIDENCE BOARD
          </h1>
          <div className="mt-2 flex items-center gap-4">
            <span className="text-xs font-mono" style={{ color: '#606060' }}>
              TS/SCI CLASSIFICATION REQUIRED // CLEARANCE LEVEL 5
            </span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div 
            className="px-4 py-2"
            style={{ 
              backgroundColor: '#121212', 
              border: '1px solid #2a2a2a' 
            }}
          >
            <span className="text-xs font-mono" style={{ color: '#a0a0a0' }}>
              CASE FILE: 001_A
            </span>
          </div>
          <div 
            className="px-4 py-2"
            style={{ 
              backgroundColor: '#121212', 
              border: '1px solid #2a2a2a' 
            }}
          >
            <span className="text-xs font-mono" style={{ color: '#a0a0a0' }}>
              VERIFIED LINKAGES: 4
            </span>
          </div>
        </div>
      </div>

      {/* Main Canvas Area */}
      <div 
        className="flex-1 relative overflow-hidden"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              0deg,
              rgba(255,255,255,0.02),
              rgba(255,255,255,0.02) 1px,
              transparent 1px,
              transparent 2px
            ),
            repeating-linear-gradient(
              90deg,
              rgba(255,255,255,0.02),
              rgba(255,255,255,0.02) 1px,
              transparent 1px,
              transparent 2px
            )
          `,
          backgroundColor: '#0a0a0a'
        }}
      >
        {/* Classified Stamp */}
        <div 
          className="stamp-classified"
          style={{ 
            position: 'absolute', 
            top: '20%', 
            left: '10%', 
            opacity: 0.08 
          }}
        >
          EVIDENCE BOARD: CASE 001
        </div>
        <div 
          className="stamp-classified"
          style={{ 
            position: 'absolute', 
            top: '20%', 
            left: '60%', 
            opacity: 0.08 
          }}
        >
          EVIDENCE BOARD: CASE 001
        </div>

        {/* Connection Strings (Decorative) */}
        <svg 
          className="absolute inset-0 pointer-events-none"
          width="100%" 
          height="100%"
        >
          <path 
            d="M 300 200 Q 500 100 700 250" 
            fill="none" 
            stroke="#f3c060" 
            strokeWidth="2" 
            strokeDasharray="8,8" 
            opacity="0.3"
          />
          <path 
            d="M 900 150 Q 1100 300 950 450" 
            fill="none" 
            stroke="#f3c060" 
            strokeWidth="2" 
            strokeDasharray="8,8" 
            opacity="0.2"
          />
        </svg>

        {/* Bottom Controls */}
        <div 
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4"
        >
          <button 
            style={{
              padding: '0.75rem 1.5rem',
              border: '1px solid #2a2a2a',
              backgroundColor: '#121212',
              color: '#a0a0a0',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <Plus size={16} />
            ADD PHOTO
          </button>
          <button 
            style={{
              padding: '0.75rem 1.5rem',
              border: '1px solid #2a2a2a',
              backgroundColor: '#121212',
              color: '#a0a0a0',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <FileText size={16} />
            ADD NOTE
          </button>
          <button 
            style={{
              padding: '0.75rem 1.5rem',
              border: '1px solid #2a2a2a',
              backgroundColor: '#121212',
              color: '#a0a0a0',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <Link2 size={16} />
            THREAD MODE
          </button>
        </div>
      </div>

      {/* Footer Bar */}
      <div 
        className="flex items-center justify-between px-6 py-3"
        style={{ 
          backgroundColor: '#121212', 
          borderTop: '1px solid #2a2a2a' 
        }}
      >
        <div className="flex items-center gap-6">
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
            SYSTEM_TIME: 15:12:52
          </span>
        </div>
      </div>
    </div>
  );
}
