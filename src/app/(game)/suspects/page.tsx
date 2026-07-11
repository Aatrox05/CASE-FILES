'use client';

import { useState } from 'react';
import { useCaseData } from '@/store/useCaseData';
import { FileText, Eye, ShieldAlert, User } from 'lucide-react';

export default function SuspectsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'suspects' | 'witnesses' | 'poi'>('all');

  const { suspects, caseData } = useCaseData();
  const suspectsData = suspects;

  return (
    <div className="flex flex-col" style={{ padding: '2rem' }}>

      {/* Top Section */}
      <div className="mb-6 relative">
        <div className="stamp-classified" style={{ top: '10px', right: '40px', fontSize: '3rem' }}>
          ARCHIVE
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1
              className="text-4xl font-black tracking-tight m-0"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              PERSONS OF <span style={{ color: '#f3c06b' }}>INTEREST</span>
            </h1>
            <div className="mt-2 flex items-center gap-4">
              <span className="text-xs font-mono" style={{ color: '#606060' }}>
                CASE ID: {caseData.number}
              </span>
              <span className="text-xs font-mono" style={{ color: '#606060' }}>
                •
              </span>
              <span className="text-xs font-mono flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#9f2222' }}></span>
                <span style={{ color: '#9f2222' }}>THREAT ALERT: HIGH</span>
              </span>
              <span className="text-xs font-mono" style={{ color: '#606060' }}>
                •
              </span>
              <span className="text-xs font-mono" style={{ color: '#606060' }}>
                DISPLAYING 248 RECORDS
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {['ALL ENTITIES', 'PRIMARY SUSPECTS', 'MATERIAL WITNESSES', 'POI'].map((tab) => (
              <button
                key={tab}
                onClick={() => { }}
                style={{
                  padding: '0.5rem 1rem',
                  fontSize: '0.75rem',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  backgroundColor: tab === 'ALL ENTITIES' ? '#1a1a1a' : 'transparent',
                  border: tab === 'ALL ENTITIES' ? '1px solid #2a2a2a' : '1px solid transparent',
                  color: tab === 'ALL ENTITIES' ? '#f3c06b' : '#a0a0a0',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Suspects Grid */}
      <div className="flex flex-col gap-4">
        {suspectsData.map((suspect) => (
          <div
            key={suspect.id}
            className="p-4 flex items-start gap-6"
            style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}
          >
            {/* Photo */}
            <div className="w-32 h-40 flex-shrink-0">
              {suspect.photo ? (
                <img
                  src={suspect.photo}
                  alt={suspect.name}
                  className="w-full h-full object-cover"
                  style={{ filter: 'grayscale(40%)' }}
                />
              ) : (
                <div
                  className="w-full h-full flex items-center justify-center"
                  style={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a' }}
                >
                  <User size={32} style={{ color: '#606060' }} />
                </div>
              )}
              <div
                className="text-center mt-1"
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 'bold',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: '#606060',
                  padding: '0.2rem',
                  backgroundColor: suspect.isKiller ? 'rgba(159, 34, 34, 0.2)' : 'rgba(96, 96, 96, 0.2)',
                  border: `1px solid ${suspect.isKiller ? '#9f2222' : '#606060'}`
                }}
              >
                {suspect.isKiller ? 'PERSON OF INTEREST' : 'RECORD ON FILE'}
              </div>
            </div>

            {/* Details */}
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h3
                    className="text-2xl font-bold m-0"
                    style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    {suspect.name.toUpperCase()}
                  </h3>
                  <div
                    className="mt-1 text-sm"
                    style={{ color: '#a0a0a0' }}
                  >
                    {suspect.occupation} • {suspect.relationship}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div
                      className="text-sm font-bold"
                      style={{ color: suspect.suspicionLevel === 'high' ? '#9f2222' : suspect.suspicionLevel === 'medium' ? '#f3c06b' : '#606060' }}
                    >
                      SUSPICION: {suspect.suspicionLevel.toUpperCase()}
                    </div>
                    <div
                      className="text-xs font-mono mt-1"
                      style={{ color: '#606060' }}
                    >
                      ID: {suspect.id}
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      style={{
                        padding: '0.5rem',
                        border: '1px solid #2a2a2a',
                        backgroundColor: 'transparent',
                        cursor: 'pointer'
                      }}
                    >
                      <Eye size={16} style={{ color: '#a0a0a0' }} />
                    </button>
                    <button
                      style={{
                        padding: '0.5rem',
                        border: '1px solid #2a2a2a',
                        backgroundColor: 'transparent',
                        cursor: 'pointer'
                      }}
                    >
                      <FileText size={16} style={{ color: '#a0a0a0' }} />
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm" style={{ color: '#a0a0a0' }}>
                  {suspect.background}
                </p>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-4">
                <div>
                  <div className="text-xs uppercase tracking-wider" style={{ color: '#606060' }}>Age</div>
                  <div className="font-mono text-sm mt-1" style={{ color: '#a0a0a0' }}>{suspect.age}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider" style={{ color: '#606060' }}>Alibi Verified</div>
                  <div className="font-mono text-sm mt-1" style={{ color: suspect.alibiVerified ? '#226622' : '#9f2222' }}>{suspect.alibiVerified ? 'YES' : 'NO'}</div>
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider" style={{ color: '#606060' }}>Is Killer</div>
                  <div className="font-mono text-sm mt-1" style={{ color: suspect.isKiller ? '#9f2222' : '#226622' }}>{suspect.isKiller ? 'YES' : 'NO'}</div>
                </div>
                <div>
                  <div className="flex items-center justify-end gap-2">
                    <div
                      className="px-2 py-1 text-xs font-bold uppercase"
                      style={{
                        backgroundColor: suspect.isCoConspirator ? 'rgba(243, 192, 107, 0.2)' : 'rgba(96, 96, 96, 0.2)',
                        color: suspect.isCoConspirator ? '#f3c06b' : '#606060',
                        border: `1px solid ${suspect.isCoConspirator ? '#f3c06b' : '#606060'}`
                      }}
                    >
                      {suspect.isCoConspirator ? 'CO-CONSPIRATOR' : 'NOT INVOLVED'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Load More Button */}
      <div className="mt-6 flex justify-center">
        <button
          style={{
            padding: '0.75rem 2rem',
            fontSize: '0.75rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            backgroundColor: 'transparent',
            border: '1px solid #2a2a2a',
            color: '#a0a0a0',
            cursor: 'pointer'
          }}
        >
          LOAD NEXT 50 RECORDS...
        </button>
      </div>

      {/* Footer Bar */}
      <div
        className="mt-8 flex items-center justify-between px-6 py-3"
        style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}
      >
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <User size={14} style={{ color: '#606060' }} />
            <span className="text-xs font-mono" style={{ color: '#606060' }}>DEPARTMENT OF JUSTICE - CLASSIFIED MATERIAL</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono" style={{ color: '#606060' }}>© 1999 FED. INT. SYS. v4.1</span>
        </div>
      </div>
    </div>
  );
}
