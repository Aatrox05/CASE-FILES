'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCaseData } from '@/store/useCaseData';
import { useGameStore } from '@/store/gameStore';
import { Lock, FileText, Image as ImageIcon, FileSearch } from 'lucide-react';

export default function EvidencePage() {
  const { getCurrentCaseState } = useGameStore();
  const { viewedEvidence, unlockedEvidence } = getCurrentCaseState();
  const { evidence } = useCaseData();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const categories = [
    { id: 'all', label: 'All Files' },
    { id: 'crime-scene', label: 'Crime Scene' },
    { id: 'autopsy-medical', label: 'Medical / Autopsy' },
    { id: 'forensics', label: 'Forensics / Lab' },
    { id: 'digital', label: 'Digital / Cyber' },
    { id: 'financial', label: 'Financial Records' },
    { id: 'documents', label: 'Documents / Reports' },
    { id: 'security-location', label: 'Security / Location' },
    { id: 'miscellaneous', label: 'Miscellaneous' },
  ];

  const getFormatIcon = (format: string) => {
    switch(format) {
      case 'photograph': return <ImageIcon size={16} />;
      case 'digital': return <FileSearch size={16} />;
      default: return <FileText size={16} />;
    }
  };

  const filteredEvidence = activeCategory === 'all' 
    ? evidence 
    : evidence.filter(e => e.category === activeCategory);

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="p-6" style={{ borderBottom: '1px solid #2a2a2a' }}>
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-3xl font-black tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            EVIDENCE DATABASE
          </h1>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setViewMode('grid')}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: viewMode === 'grid' ? '#1a1a1a' : 'transparent',
                border: `1px solid ${viewMode === 'grid' ? '#f3c06b' : '#2a2a2a'}`,
                color: viewMode === 'grid' ? '#f3c06b' : '#606060',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '0.08em'
              }}
            >
              GRID
            </button>
            <button
              onClick={() => setViewMode('list')}
              style={{
                padding: '0.5rem 1rem',
                backgroundColor: viewMode === 'list' ? '#1a1a1a' : 'transparent',
                border: `1px solid ${viewMode === 'list' ? '#f3c06b' : '#2a2a2a'}`,
                color: viewMode === 'list' ? '#f3c06b' : '#606060',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                cursor: 'pointer',
                textTransform: 'uppercase',
                letterSpacing: '0.08em'
              }}
            >
              LIST
            </button>
          </div>
        </div>
        
        {/* Categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '0.5rem 1rem',
                fontSize: '0.75rem',
                fontWeight: activeCategory === cat.id ? 'bold' : 'normal',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: activeCategory === cat.id ? '#f3c06b' : '#a0a0a0',
                backgroundColor: activeCategory === cat.id ? '#1a1a1a' : 'transparent',
                border: activeCategory === cat.id ? '1px solid #f3c06b' : '1px solid #2a2a2a',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4' : 'flex flex-col gap-3'}>
          {filteredEvidence.map((item) => {
            const isViewed = viewedEvidence.includes(item.id);
            const isUnlocked = !item.locked || unlockedEvidence.includes(item.id);

            return (
              <Link 
                href={isUnlocked ? `/evidence/${item.id}` : '#'} 
                key={item.id}
                style={{ textDecoration: 'none' }}
                onClick={(e) => {
                  if (!isUnlocked) e.preventDefault();
                }}
              >
                <div 
                  style={{
                    backgroundColor: '#121212',
                    border: '1px solid #2a2a2a',
                    padding: '1.25rem',
                    cursor: isUnlocked ? 'pointer' : 'not-allowed',
                    opacity: isUnlocked ? 1 : 0.7,
                    transition: 'all 0.2s'
                  }}
                  onMouseEnter={(e) => {
                    if (isUnlocked) {
                      e.currentTarget.style.backgroundColor = '#1a1a1a';
                      e.currentTarget.style.borderColor = '#f3c06b';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#121212';
                    e.currentTarget.style.borderColor = '#2a2a2a';
                  }}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-2">
                      <span 
                        style={{
                          fontFamily: 'IBM Plex Mono, monospace',
                          fontSize: '0.75rem',
                          padding: '0.25rem 0.5rem',
                          backgroundColor: isUnlocked ? 'rgba(243,192,107,0.1)' : 'rgba(159,34,34,0.1)',
                          color: isUnlocked ? '#f3c06b' : '#9f2222',
                          border: `1px solid ${isUnlocked ? '#f3c06b' : '#9f2222'}`
                        }}
                      >
                        {item.id}
                      </span>
                      {!isViewed && isUnlocked && (
                        <span className="text-xs font-bold" style={{ color: '#f3c06b' }}>NEW</span>
                      )}
                    </div>
                    {isUnlocked ? getFormatIcon(item.format) : <Lock size={16} style={{ color: '#9f2222' }} />}
                  </div>

                  <div>
                    <h3 
                      style={{
                        fontSize: '1.125rem',
                        fontWeight: 'bold',
                        margin: 0,
                        fontFamily: 'Space Grotesk, sans-serif',
                        color: isUnlocked ? '#ffffff' : '#9f2222'
                      }}
                    >
                      {isUnlocked ? item.title : 'RESTRICTED ACCESS'}
                    </h3>
                    
                    {isUnlocked ? (
                      <p style={{ fontSize: '0.875rem', color: '#a0a0a0', marginTop: '0.5rem', lineHeight: '1.5' }}>
                        {item.summary}
                      </p>
                    ) : (
                      <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', color: '#9f2222', fontFamily: 'IBM Plex Mono, monospace' }}>
                        <div>SECURITY CLEARANCE REQUIRED</div>
                        {item.unlockHint && <div style={{ opacity: 0.7 }}>HINT: {item.unlockHint}</div>}
                      </div>
                    )}
                  </div>
                  
                  <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid #2a2a2a', display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#606060', fontFamily: 'IBM Plex Mono, monospace', textTransform: 'uppercase' }}>
                    <span>{item.category.replace('-', ' ')}</span>
                    {isUnlocked && <span>{item.date}</span>}
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Footer Bar */}
      <div 
        style={{ 
          backgroundColor: '#121212', 
          borderTop: '1px solid #2a2a2a',
          padding: '0.75rem 1.5rem',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <div className="flex items-center gap-6">
          <span style={{ fontSize: '0.75rem', color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}>
            PRIVACY PROTOCOL
          </span>
          <span style={{ fontSize: '0.75rem', color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}>
            USER ACCESS LOG
          </span>
          <span style={{ fontSize: '0.75rem', color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}>
            SYSTEM HEALTH
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span style={{ fontSize: '0.75rem', color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}>
            TOTAL EVIDENCE: {evidence.length}
          </span>
        </div>
      </div>
    </div>
  );
}
