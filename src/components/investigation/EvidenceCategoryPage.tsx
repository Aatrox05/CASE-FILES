'use client';

import Link from 'next/link';
import { FileSearch, FileText, Image as ImageIcon, Lock } from 'lucide-react';
import { EvidenceCategory } from '@/types';
import { useCaseData } from '@/store/useCaseData';
import { useGameStore } from '@/store/gameStore';

type EvidenceCategoryPageProps = {
  title: string;
  accent: string;
  category: EvidenceCategory;
  emptyLabel: string;
};

export default function EvidenceCategoryPage({
  title,
  accent,
  category,
  emptyLabel,
}: EvidenceCategoryPageProps) {
  const { evidence, caseData } = useCaseData();
  const { getCurrentCaseState } = useGameStore();
  const { viewedEvidence, unlockedEvidence } = getCurrentCaseState();

  const items = evidence.filter((item) => item.category === category);

  const getFormatIcon = (format: string) => {
    if (format === 'photograph') return <ImageIcon size={16} />;
    if (format === 'digital') return <FileSearch size={16} />;
    return <FileText size={16} />;
  };

  return (
    <div className="flex flex-col h-full">
      <div className="p-6" style={{ borderBottom: '1px solid #2a2a2a' }}>
        <div className="relative">
          <div className="stamp-classified" style={{ top: '0', right: '40px', fontSize: '3rem' }}>
            RESTRICTED
          </div>
          <h1 className="text-4xl font-black tracking-tight m-0" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            {title} <span style={{ color: '#f3c06b' }}>{accent}</span>
          </h1>
          <div className="mt-2 flex items-center gap-4">
            <span className="text-xs font-mono" style={{ color: '#606060' }}>
              CASE_{caseData.number} / {category.toUpperCase().replace('-', '_')}
            </span>
            <span className="text-xs font-mono" style={{ color: '#606060' }}>
              {items.length} RECORDS
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {items.length === 0 ? (
          <div className="p-8 text-center" style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}>
            <div className="text-sm font-mono uppercase tracking-widest" style={{ color: '#606060' }}>
              {emptyLabel}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {items.map((item) => {
              const isViewed = viewedEvidence.includes(item.id);
              const isUnlocked = !item.locked || unlockedEvidence.includes(item.id);

              return (
                <Link
                  href={isUnlocked ? `/evidence/${item.id}` : '#'}
                  key={item.id}
                  style={{ textDecoration: 'none' }}
                  onClick={(event) => {
                    if (!isUnlocked) event.preventDefault();
                  }}
                >
                  <div
                    style={{
                      backgroundColor: '#121212',
                      border: '1px solid #2a2a2a',
                      padding: '1.25rem',
                      cursor: isUnlocked ? 'pointer' : 'not-allowed',
                      opacity: isUnlocked ? 1 : 0.7,
                      transition: 'all 0.2s',
                      minHeight: '210px',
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
                            border: `1px solid ${isUnlocked ? '#f3c06b' : '#9f2222'}`,
                          }}
                        >
                          {item.id}
                        </span>
                        {!isViewed && isUnlocked && (
                          <span className="text-xs font-bold" style={{ color: '#f3c06b' }}>
                            NEW
                          </span>
                        )}
                      </div>
                      {isUnlocked ? getFormatIcon(item.format) : <Lock size={16} style={{ color: '#9f2222' }} />}
                    </div>

                    <h3
                      style={{
                        fontSize: '1.125rem',
                        fontWeight: 'bold',
                        margin: 0,
                        fontFamily: 'Space Grotesk, sans-serif',
                        color: isUnlocked ? '#ffffff' : '#9f2222',
                      }}
                    >
                      {isUnlocked ? item.title : 'RESTRICTED ACCESS'}
                    </h3>

                    <p style={{ fontSize: '0.875rem', color: '#a0a0a0', marginTop: '0.5rem', lineHeight: '1.5' }}>
                      {isUnlocked ? item.summary : item.unlockHint || 'Security clearance required.'}
                    </p>

                    <div
                      style={{
                        marginTop: '1rem',
                        paddingTop: '1rem',
                        borderTop: '1px solid #2a2a2a',
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.75rem',
                        color: '#606060',
                        fontFamily: 'IBM Plex Mono, monospace',
                        textTransform: 'uppercase',
                      }}
                    >
                      <span>{item.format}</span>
                      <span>{item.date || 'NO DATE'}</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
