'use client';

import { useRouter } from 'next/navigation';
import { Clock, FileText, Shield, Target, Users } from 'lucide-react';
import { useCaseData } from '@/store/useCaseData';

export default function BriefingPage() {
  const router = useRouter();
  const { caseData } = useCaseData();

  const stats = [
    { label: 'Evidence', value: caseData.briefing.evidenceCount, icon: FileText },
    { label: 'Suspects', value: caseData.briefing.suspectCount, icon: Users },
    { label: 'Crime Scenes', value: caseData.briefing.crimeSceneCount, icon: Target },
    { label: 'Minutes', value: caseData.estimatedTime, icon: Clock },
  ];

  return (
    <div className="flex flex-col" style={{ padding: '2rem' }}>
      <div className="mb-8 relative">
        <div className="stamp-classified" style={{ top: '10px', right: '40px', fontSize: '3rem' }}>
          BRIEFING
        </div>
        <div className="text-xs font-mono uppercase tracking-[0.3em] mb-3" style={{ color: '#606060' }}>
          CASE FILE {caseData.number}
        </div>
        <h1 className="text-5xl font-black tracking-tight m-0" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          {caseData.title}
        </h1>
        <div className="mt-3 flex items-center gap-4">
          <span className="text-sm font-mono" style={{ color: '#f3c06b' }}>
            VICTIM: {caseData.victim}
          </span>
          <span className="text-sm font-mono" style={{ color: '#606060' }}>
            DIFFICULTY: {'★'.repeat(caseData.difficulty)}{'☆'.repeat(5 - caseData.difficulty)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.4fr_0.8fr] gap-6">
        <section className="p-6" style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}>
          <div className="flex items-center gap-3 mb-5">
            <Shield size={20} style={{ color: '#f3c06b' }} />
            <h2 className="text-xl font-black uppercase tracking-widest m-0" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Investigation Summary
            </h2>
          </div>
          <p className="text-sm leading-relaxed" style={{ color: '#a0a0a0' }}>
            {caseData.synopsis}
          </p>
          <div className="mt-6 pt-6" style={{ borderTop: '1px solid #2a2a2a' }}>
            <h3 className="text-sm font-bold uppercase tracking-widest mb-4" style={{ color: '#f3c06b' }}>
              Objectives
            </h3>
            <div className="flex flex-col gap-3">
              {caseData.objectives.map((objective, index) => (
                <div key={objective} className="flex items-start gap-3">
                  <span
                    className="w-6 h-6 flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: '#f3c06b', color: '#0a0a0a' }}
                  >
                    {index + 1}
                  </span>
                  <span className="text-sm" style={{ color: '#a0a0a0' }}>
                    {objective}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <aside className="flex flex-col gap-6">
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.label} className="p-5" style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}>
                  <Icon size={18} style={{ color: '#606060' }} />
                  <div className="mt-4 text-3xl font-black" style={{ color: '#f3c06b' }}>
                    {stat.value}
                  </div>
                  <div className="text-xs font-mono uppercase tracking-widest" style={{ color: '#606060' }}>
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          <button
            onClick={() => router.push('/dashboard')}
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
              cursor: 'pointer',
            }}
          >
            BEGIN INVESTIGATION
          </button>
        </aside>
      </div>
    </div>
  );
}
