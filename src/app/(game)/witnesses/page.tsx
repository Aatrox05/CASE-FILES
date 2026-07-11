'use client';

import { FileText, ShieldAlert, User } from 'lucide-react';
import { useCaseData } from '@/store/useCaseData';

export default function WitnessesPage() {
  const { witnesses, caseData } = useCaseData();

  return (
    <div className="flex flex-col" style={{ padding: '2rem' }}>
      <div className="mb-6 relative">
        <div className="stamp-classified" style={{ top: '10px', right: '40px', fontSize: '3rem' }}>
          STATEMENTS
        </div>
        <h1 className="text-4xl font-black tracking-tight m-0" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          WITNESS <span style={{ color: '#f3c06b' }}>STATEMENTS</span>
        </h1>
        <div className="mt-2 flex items-center gap-4">
          <span className="text-xs font-mono" style={{ color: '#606060' }}>
            CASE ID: {caseData.number}
          </span>
          <span className="text-xs font-mono" style={{ color: '#606060' }}>
            {witnesses.length} STATEMENTS LOGGED
          </span>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {witnesses.length === 0 ? (
          <div className="p-8 text-center" style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}>
            <div className="text-sm font-mono uppercase tracking-widest" style={{ color: '#606060' }}>
              No witness statements are available for this case.
            </div>
          </div>
        ) : (
          witnesses.map((witness) => (
            <div
              key={witness.id}
              className="p-6"
              style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}
            >
              <div className="flex items-start justify-between gap-6">
                <div className="flex items-start gap-4">
                  <div
                    className="w-14 h-14 flex items-center justify-center"
                    style={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a' }}
                  >
                    <User size={24} style={{ color: '#606060' }} />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold m-0" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                      {witness.name.toUpperCase()}
                    </h2>
                    <div className="mt-1 text-sm" style={{ color: '#a0a0a0' }}>
                      {witness.role} / {witness.relationship}
                    </div>
                    <div className="mt-2 text-xs font-mono" style={{ color: '#606060' }}>
                      STATEMENT DATE: {witness.statementDate}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {witness.containsLies && <ShieldAlert size={18} style={{ color: '#9f2222' }} />}
                  <span
                    className="text-xs font-bold uppercase"
                    style={{ color: witness.containsLies ? '#9f2222' : '#226622' }}
                  >
                    {witness.containsLies ? 'INCONSISTENCY FLAGGED' : 'NO CONFLICTS'}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed" style={{ color: '#a0a0a0' }}>
                {witness.statement}
              </p>

              {witness.keyInfo.length > 0 && (
                <div className="mt-5 pt-5" style={{ borderTop: '1px solid #2a2a2a' }}>
                  <div className="flex items-center gap-2 mb-3">
                    <FileText size={16} style={{ color: '#f3c06b' }} />
                    <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#f3c06b' }}>
                      Key Information
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {witness.keyInfo.map((info) => (
                      <span
                        key={info}
                        className="text-xs font-mono"
                        style={{
                          color: '#a0a0a0',
                          border: '1px solid #2a2a2a',
                          padding: '0.35rem 0.6rem',
                        }}
                      >
                        {info}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
