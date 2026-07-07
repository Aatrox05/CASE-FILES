'use client';

import { useState } from 'react';
import { 
  Bold, 
  Italic, 
  Link as LinkIcon, 
  Image as ImageIcon, 
  FileText, 
  User, 
  Clock, 
  Terminal 
} from 'lucide-react';

export default function NotebookPage() {
  const [notes, setNotes] = useState(`### INVESTIGATIVE THEORIES

Re-evaluating the breach at Site-B. ELIAS THORNE was flagged on CCTV near the server room.
The recovery of EVIDENCE #882-J (the CRYPTO-KEY) suggests that internal protocols were bypassed.

Key suspect: THORNE.
Status: PENDING.

NEXT STEPS:
- Cross-reference with PROJECT X blueprints.
- Inspect SECTOR 7 logs.
`);

  const pinnedItems = [
    { id: '882-J', type: 'evidence', title: 'DAMAGED CRYPTO-KEY', img: '/assets/images/evidence/photo-catalyst.jpg', desc: 'Recovered from Site-B. Preliminary scans show data corruption but persistent residue of "Project X" protocols.' },
    { id: 'ALPHA', type: 'suspect', title: 'ELIAS THORNE', img: '/assets/images/suspects/voss.jpg', desc: 'Former network architect. Last seen at Sector 7 terminal.' },
    { id: 'RPT-01', type: 'doc', title: 'INCIDENT_REPORT_01.PDF', desc: 'Linked via scratchpad // 22:44:02' },
    { id: 'TS-001', type: 'timeline', title: 'TIMELINE SYNC', desc: '2024.08.12 // 04:08\nBreach detected at Central Server.' }
  ];

  const detectedEntities = [
    'SUSPECT: ELIAS THORNE', 
    'SUSPECT: THORNE', 
    'EVIDENCE: 882-J', 
    'EVIDENCE: PROJECT X', 
    'EVIDENCE: CRYPTO-KEY', 
    'EVIDENCE: SECTOR 7'
  ];

  return (
    <div className="flex h-full">
      
      {/* Left: Notebook Editor */}
      <div className="flex-1 flex flex-col" style={{ padding: '2rem', borderRight: '1px solid #2a2a2a' }}>
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-4 pb-3" style={{ borderBottom: '1px solid #2a2a2a' }}>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono" style={{ color: '#a0a0a0' }}>
              SCRATCHPAD // SESSION_299_LOG
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono" style={{ color: '#f3c060' }}>
              AUTO-SYNC: ACTIVE
            </span>
            <span className="text-xs font-mono" style={{ color: '#606060' }}>
              UNA: 484
            </span>
          </div>
        </div>

        {/* Editor Controls */}
        <div className="flex items-center gap-4 mb-4">
          <button 
            style={{ 
              border: 'none', 
              backgroundColor: 'transparent', 
              cursor: 'pointer', 
              color: '#a0a0a0', 
              padding: '0.25rem' 
            }}
          >
            <Bold size={18} />
          </button>
          <button 
            style={{ 
              border: 'none', 
              backgroundColor: 'transparent', 
              cursor: 'pointer', 
              color: '#a0a0a0', 
              padding: '0.25rem' 
            }}
          >
            <Italic size={18} />
          </button>
          <button 
            style={{ 
              border: 'none', 
              backgroundColor: 'transparent', 
              cursor: 'pointer', 
              color: '#a0a0a0', 
              padding: '0.25rem' 
            }}
          >
            <LinkIcon size={18} />
          </button>
          <button 
            style={{ 
              border: 'none', 
              backgroundColor: 'transparent', 
              cursor: 'pointer', 
              color: '#a0a0a0', 
              padding: '0.25rem' 
            }}
          >
            <ImageIcon size={18} />
          </button>
        </div>

        {/* Text Area */}
        <div className="flex-1 relative">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#0a0a0a',
              color: '#a0a0a0',
              fontFamily: 'IBM Plex Mono, monospace',
              fontSize: '1rem',
              lineHeight: '1.8',
              border: 'none',
              outline: 'none',
              resize: 'none'
            }}
            spellCheck={false}
          />
        </div>

        {/* Auto-Detected Entities */}
        <div className="mt-6 pt-4" style={{ borderTop: '1px solid #2a2a2a' }}>
          <div className="text-xs uppercase tracking-wider mb-3" style={{ color: '#606060' }}>
            AUTO-DETECTED ENTITIES:
          </div>
          <div className="flex flex-wrap gap-2">
            {detectedEntities.map((entity, idx) => (
              <span 
                key={idx}
                style={{
                  padding: '0.25rem 0.5rem',
                  fontSize: '0.7rem',
                  fontFamily: 'IBM Plex Mono, monospace',
                  border: `1px solid ${entity.startsWith('SUSPECT') ? '#9f2222' : '#f3c06b'}`,
                  color: entity.startsWith('SUSPECT') ? '#9f2222' : '#f3c06b',
                  backgroundColor: entity.startsWith('SUSPECT') ? 'rgba(159,34,34,0.1)' : 'rgba(243,192,107,0.1)'
                }}
              >
                [{entity}]
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Pinned Evidence & Suspects */}
      <div 
        className="w-96 flex flex-col"
        style={{ backgroundColor: '#121212', borderLeft: '1px solid #2a2a2a' }}
      >
        <div className="p-4">
          <h3 
            className="text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: '#a0a0a0', fontFamily: 'IBM Plex Mono, monospace' }}
          >
            PINNED EVIDENCE & SUSPECTS
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto px-4 pb-4">
          {pinnedItems.map((item, idx) => (
            <div 
              key={idx}
              className="mb-4"
              style={{ 
                backgroundColor: '#1a1a1a', 
                border: '1px solid #2a2a2a',
                position: 'relative'
              }}
            >
              {/* Header */}
              <div 
                className="flex items-center justify-between p-2"
                style={{ borderBottom: '1px solid #2a2a2a' }}
              >
                {item.type === 'evidence' && (
                  <span 
                    className="text-xs font-mono"
                    style={{ color: '#f3c060' }}
                  >
                    EVIDENCE #{item.id}
                  </span>
                )}
                {item.type === 'suspect' && (
                  <span 
                    className="text-xs font-mono"
                    style={{ color: '#9f2222' }}
                  >
                    SUBJECT:{item.id}
                  </span>
                )}
                {item.type === 'doc' && (
                  <span 
                    className="text-xs font-mono"
                    style={{ color: '#a0a0a0' }}
                  >
                    <FileText size={12} style={{ display: 'inline', marginRight: '4px' }} />
                    {item.id}
                  </span>
                )}
                {item.type === 'timeline' && (
                  <span 
                    className="text-xs font-mono"
                    style={{ color: '#606060' }}
                  >
                    <Clock size={12} style={{ display: 'inline', marginRight: '4px' }} />
                    {item.id}
                  </span>
                )}
                <button 
                  style={{ 
                    border: 'none', 
                    backgroundColor: 'transparent', 
                    color: '#606060', 
                    cursor: 'pointer' 
                  }}
                >
                  ×
                </button>
              </div>

              {/* Content */}
              <div className="p-3">
                {item.img && (
                  <div className="mb-3" style={{ border: '2px solid #2a2a2a' }}>
                    <img 
                      src={item.img} 
                      alt={item.title} 
                      className="w-full h-32 object-cover opacity-80"
                    />
                  </div>
                )}
                <h4 
                  className="font-bold mb-2"
                  style={{ 
                    color: item.type === 'suspect' ? '#9f2222' : item.type === 'evidence' ? '#f3c060' : '#ffffff',
                    fontFamily: 'Space Grotesk, sans-serif'
                  }}
                >
                  {item.title}
                </h4>
                <p 
                  className="text-xs"
                  style={{ color: '#a0a0a0', lineHeight: '1.6' }}
                >
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

          {/* Add Pin Button */}
          <button 
            style={{
              width: '100%',
              padding: '0.75rem',
              border: '1px solid #2a2a2a',
              backgroundColor: 'transparent',
              color: '#606060',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              cursor: 'pointer'
            }}
          >
            + ADD PIN FROM DATABASE
          </button>
        </div>
      </div>
    </div>
  );
}
