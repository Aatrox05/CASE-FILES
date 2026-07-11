'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Bell, Settings, User, FileText, Shield, Lock, Fingerprint, Target, AlertTriangle, CheckCircle2, Clock, Calendar, Folder, Link2 } from 'lucide-react';
import { ALL_CASES } from '@/cases';
import { useGameStore } from '@/store/gameStore';

// Archive Sidebar (matches existing UI)
function ArchiveSidebar() {
  const navItems = [
    { name: 'Evidence', path: '/evidence', icon: FileText },
    { name: 'Suspects', path: '/suspects', icon: User },
    { name: 'Timeline', path: '/timeline', icon: Clock },
    { name: 'Crime Scene', path: '/crime-scene', icon: Target },
    { name: 'Database', path: '/database', icon: Folder },
    { name: 'Logout', path: '/', icon: Link2 },
  ];

  return (
    <aside
      className="flex flex-col"
      style={{
        width: '280px',
        height: '100vh',
        position: 'fixed',
        left: 0,
        top: '70px',
        backgroundColor: '#121212',
        borderRight: '1px solid #2a2a2a',
      }}
    >
      {/* Archive Info */}
      <div className="p-6 border-b" style={{ borderColor: '#2a2a2a' }}>
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#1a1a1a' }}
          >
            <Folder size={20} style={{ color: '#f3c06b' }} />
          </div>
          <div>
            <div
              className="font-bold text-xs tracking-widest uppercase"
              style={{ color: '#a0a0a0' }}
            >
              DET. ARCHIVE
            </div>
            <div
              className="text-xs font-mono flex items-center gap-1"
            >
              <span
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: '#f3c06b' }}
              ></span>
              <span style={{ color: '#f3c06b' }}>
                Case File: 88-ALPHA
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isSelected = item.name === 'Evidence';

          return (
            <div
              key={item.name}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.75rem 1rem',
                cursor: 'pointer',
                backgroundColor: isSelected ? '#1a1a1a' : 'transparent',
                color: isSelected ? '#f3c06b' : '#a0a0a0',
                borderLeft: isSelected ? '3px solid #f3c06b' : '3px solid transparent',
                transition: 'all 0.2s',
              }}
              onMouseEnter={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.backgroundColor = '#1a1a1a';
                  e.currentTarget.style.color = '#ffffff';
                }
              }}
              onMouseLeave={(e) => {
                if (!isSelected) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#a0a0a0';
                }
              }}
            >
              <Icon size={20} />
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                {item.name}
              </span>
            </div>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="mt-auto p-6 border-t" style={{ borderColor: '#2a2a2a' }}>
        {/* New Log Entry Button */}
        <button
          className="w-full mb-4 px-4 py-3 flex items-center justify-center gap-2"
          style={{
            backgroundColor: '#f3c06b',
            border: '1px solid #f3c06b',
            color: '#0a0a0a',
            fontSize: '0.75rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}
        >
          <FileText size={14} />
          NEW LOG ENTRY
        </button>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Shield size={16} style={{ color: '#606060' }} />
            <span
              className="text-xs"
              style={{ color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}
            >
              Database
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link2 size={16} style={{ color: '#606060' }} />
            <span
              className="text-xs"
              style={{ color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}
            >
              Logout
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}

// Archive Header (matches existing UI)
function ArchiveHeader() {
  return (
    <header
      className="flex items-center justify-between px-6 border-b"
      style={{
        height: '70px',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: '#121212',
        borderColor: '#2a2a2a',
      }}
    >
      {/* Left: Title */}
      <div className="flex flex-col">
        <div
          className="text-2xl font-bold tracking-widest uppercase"
          style={{ color: '#f3c06b', fontFamily: 'Space Grotesk, sans-serif' }}
        >
          EVIDENCE
        </div>
        <div
          className="text-2xl font-bold tracking-widest uppercase"
          style={{ color: '#f3c06b', fontFamily: 'Space Grotesk, sans-serif' }}
        >
          ARCHIVE
        </div>
      </div>

      {/* Center: Search */}
      <div
        className="flex items-center gap-2 px-4 py-2"
        style={{
          border: '1px solid #f3c06b',
          backgroundColor: '#0a0a0a',
          minWidth: '420px',
        }}
      >
        <Search size={18} style={{ color: '#f3c06b' }} />
        <input
          type="text"
          placeholder="Search Investigation Files..."
          style={{
            backgroundColor: 'transparent',
            border: 'none',
            width: '100%',
            fontSize: '0.9rem',
            fontFamily: 'IBM Plex Mono, monospace',
            color: '#a0a0a0',
            outline: 'none',
          }}
        />
      </div>

      {/* Right: Profile + Icons */}
      <div className="flex items-center gap-6">
        {/* Detective Profile */}
        <div className="text-right">
          <div
            className="text-xs font-bold uppercase tracking-wider"
            style={{ color: '#f3c06b' }}
          >
            DET. MORGAN
          </div>
          <div
            className="text-xs"
            style={{ color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}
          >
            Rank: Elite Detective
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Bell size={20} style={{ color: '#a0a0a0', cursor: 'pointer' }} />
          <Settings size={20} style={{ color: '#a0a0a0', cursor: 'pointer' }} />
          <div
            className="w-10 h-10 flex items-center justify-center"
            style={{
              border: '1px solid #f3c06b',
              backgroundColor: '#1a1a1a',
            }}
          >
            <Folder size={18} style={{ color: '#f3c06b' }} />
          </div>
        </div>
      </div>
    </header>
  );
}

// Statistics Cards
function StatisticsCards() {
  const { caseProgress, unlockedCases } = useGameStore();
  
  // Calculate real values
  const solvedCount = ALL_CASES.filter(c => caseProgress[c.number]?.completed).length;
  const totalCases = ALL_CASES.length;
  const evidenceCollected = ALL_CASES.reduce((acc, c) => {
    const progress = caseProgress[c.number];
    return acc + (progress?.completion ? Math.round((progress.completion / 100) * c.evidence.length) : 0);
  }, 0);
  const evidenceTotal = ALL_CASES.reduce((acc, c) => acc + c.evidence.length, 0);
  
  // Determine clearance level
  let clearanceLevel = 'Level 1';
  if (solvedCount >= 2) clearanceLevel = 'Level 2';
  if (solvedCount >= 3) clearanceLevel = 'Level 3';
  if (solvedCount >= 4) clearanceLevel = 'Level 4-Alpha';
  if (solvedCount >= 6) clearanceLevel = 'Elite Detective';
  
  const stats = [
    {
      title: 'Cases Solved',
      value: String(solvedCount),
      total: String(totalCases),
      icon: Fingerprint,
      watermark: 'fingerprint',
      sub: '',
      progressPercent: Math.round((solvedCount / totalCases) * 100),
    },
    {
      title: 'Evidence Collected',
      value: String(evidenceCollected),
      total: '',
      icon: FileText,
      watermark: '',
      sub: `of ${evidenceTotal} total`,
    },
    {
      title: 'Investigation Status',
      value: 'Clearance:',
      total: clearanceLevel,
      icon: Shield,
      watermark: 'stamp',
      sub: '',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.title}
            className="relative p-6"
            style={{
              backgroundColor: '#121212',
              border: '1px solid #2a2a2a',
              overflow: 'hidden',
            }}
          >
            {/* Watermark */}
            <div
              className="absolute right-4 bottom-4"
              style={{ opacity: 0.05 }}
            >
              <Icon size={120} />
            </div>

            <div className="relative z-10">
              <div
                className="text-xs font-mono uppercase tracking-wider mb-2"
                style={{ color: '#606060' }}
              >
                {stat.title}
              </div>

              <div className="flex items-end gap-2 mb-4">
                <span
                  className="text-4xl font-light"
                  style={{ color: '#f3c06b' }}
                >
                  {stat.value}
                </span>
                {stat.total && (
                  <span
                    className="text-xl"
                    style={{ color: '#606060' }}
                  >
                    / {stat.total}
                  </span>
                )}
              </div>

              {stat.title === 'Cases Solved' && (
                <div className="h-1 w-full" style={{ backgroundColor: '#1a1a1a' }}>
                  <div
                    className="h-full"
                    style={{
                      width: '66%',
                      backgroundColor: '#f3c06b',
                    }}
                  />
                </div>
              )}

              {stat.sub && (
                <div
                  className="text-xs font-mono"
                  style={{ color: '#226622' }}
                >
                  {stat.sub}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

// Folder Card Component
function CaseFolder({
  caseData,
  onClick,
}: {
  caseData: typeof ALL_CASES[number];
  onClick: () => void;
}) {
  const {
    title,
    number,
    status: caseStatus,
    difficulty,
    evidence,
    synopsis
  } = caseData;
  const { caseProgress, isCaseUnlocked, isCaseCompleted, getCurrentCaseState } = useGameStore();
  const currentCaseState = caseProgress[number] || { completed: false, completion: 0 };
  const isUnlocked = isCaseUnlocked(number);
  const isCompleted = isCaseCompleted(number);
  const isActive = isUnlocked && !isCompleted;
  const isCritical = number === '003';
  const evidenceCollected = caseProgress[number]?.completion ? Math.round((caseProgress[number].completion / 100) * evidence.length) : 0;

  return (
    <div
      onClick={onClick}
      style={{
        cursor: !isUnlocked ? 'not-allowed' : 'pointer',
        transition: 'all 0.2s',
      }}
      onMouseEnter={(e) => {
        if (!isUnlocked) {
          e.currentTarget.style.transform = 'rotate(-1deg)';
        } else {
          e.currentTarget.style.transform = 'translateY(-6px) rotate(1deg)';
        }
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) rotate(0)';
      }}
      className="relative"
    >
      {/* Folder Container */}
      <div
        className="relative"
        style={{
          perspective: '1000px',
        }}
      >
        {/* Top Document Peeking Out */}
        {isUnlocked && (
          <div
            className="absolute -top-4 left-4 right-6 z-0"
            style={{
              height: '50px',
              backgroundColor: '#f5f0e1',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
              transform: 'rotate(-1deg)',
            }}
          />
        )}

        {/* Folder Body */}
        <div
          className="relative z-10"
          style={{
            backgroundColor: !isUnlocked ? '#1a1a1a' : '#d8bf8a',
            border: !isUnlocked ? '1px solid #2a2a2a' : '1px solid #b08b4e',
            boxShadow: '0 8px 20px rgba(0,0,0,0.5)',
            paddingTop: '32px',
            minHeight: '360px',
          }}
        >
          {/* Folder Tab */}
          <div
            className="absolute -top-0 left-4 px-4 py-2"
            style={{
              backgroundColor: !isUnlocked ? '#2a2a2a' : '#c8af7a',
              border: !isUnlocked ? '1px solid #3a3a3a' : '1px solid #a07b3e',
              borderBottom: 'none',
              boxShadow: '0 -2px 4px rgba(0,0,0,0.2)',
            }}
          >
            <span
              className="text-xs font-black tracking-widest uppercase"
              style={{
                fontFamily: 'IBM Plex Mono, monospace',
                color: !isUnlocked ? '#606060' : '#3a2a1a',
              }}
            >
              CASE {number}
            </span>
          </div>

          {/* Content */}
          <div className="p-6">
            {/* Status Stamp */}
            <div className="flex justify-end mb-8">
              {isCompleted && (
                <div
                  className="px-4 py-1 border-2 border-green-800 text-green-800 font-black text-xs tracking-[0.2em] uppercase transform rotate-[-6deg]"
                  style={{
                    color: '#226622',
                    borderColor: '#226622',
                  }}
                >
                  ✓ SOLVED
                </div>
              )}
              {isCritical && isActive && (
                <div
                  className="px-4 py-1 border-2 border-red-800 text-red-800 font-black text-xs tracking-[0.2em] uppercase transform rotate-[-6deg]"
                >
                  <AlertTriangle size={12} className="inline mr-1" />
                  CRITICAL
                </div>
              )}
            </div>

            {/* Title & Info */}
            {isUnlocked ? (
              <>
                <h3
                  className="text-2xl font-black mb-6 uppercase tracking-wider"
                  style={{
                    color: '#2a1a0a',
                    fontFamily: 'Space Grotesk, sans-serif',
                  }}
                >
                  {title}
                </h3>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span
                      key={star}
                      style={{ color: star <= difficulty ? '#3a2a1a' : '#b09a6e' }}
                    >
                      ★
                    </span>
                  ))}
                </div>

                {/* Evidence Progress */}
                {evidence.length > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="text-xs font-mono uppercase tracking-widest"
                        style={{ color: '#706040' }}
                      >
                        Evidence Log
                      </span>
                      <span
                        className="text-xs font-mono"
                        style={{ color: '#3a2a1a' }}
                      >
                        {evidenceCollected} / {evidence.length}
                      </span>
                    </div>
                    <div className="h-2 w-full" style={{ backgroundColor: '#c0b08a' }}>
                      <div
                        className="h-full"
                        style={{
                          width: `${caseProgress[number]?.completion || 0}%`,
                          backgroundColor: isCritical ? '#9f2222' : '#f3c06b',
                        }}
                      />
                    </div>
                  </div>
                )}

                {/* Last Updated / Synopsis preview */}
                <div className="flex items-center gap-2">
                  <Calendar size={12} style={{ color: '#706040' }} />
                  <span
                    className="text-xs font-mono"
                    style={{ color: '#706040' }}
                  >
                    {isCompleted ? 'Closed:' : 'Last Update: 2hrs ago'}
                  </span>
                </div>

                {/* Priority */}
                {isCritical && (
                  <div className="mt-4 flex items-center gap-2">
                    <span
                      className="text-xs font-black uppercase tracking-widest"
                      style={{ color: '#9f2222' }}
                    >
                      Priority Level: CRITICAL
                    </span>
                  </div>
                )}
              </>
            ) : (
              <div className="flex flex-col items-center justify-center h-64">
                <Lock size={48} style={{ color: '#3a3a3a' }} />
                <div
                  className="mt-6 text-xs font-mono uppercase tracking-widest text-center"
                  style={{ color: '#505050' }}
                >
                  {title}
                </div>
                <div
                  className="mt-2 text-xs font-mono text-center"
                  style={{ color: '#404040' }}
                >
                  Requires Elite Detective
                  <br />
                  Level 5 Clearance
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Access Denied Modal
function AccessDeniedModal({
  onClose,
}: {
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-[1000]"
      style={{ backgroundColor: 'rgba(0,0,0,0.8)' }}
      onClick={onClose}
    >
      <div
        className="p-8"
        style={{
          backgroundColor: '#0a0a0a',
          border: '2px solid #9f2222',
          maxWidth: '500px',
          width: '90%',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="text-6xl font-black text-center mb-4 uppercase tracking-widest"
          style={{ color: '#9f2222' }}
        >
          ACCESS DENIED
        </div>
        <div
          className="text-center text-sm font-mono mb-8"
          style={{ color: '#a0a0a0' }}
        >
          Clearance Level Required
        </div>

        <button
          onClick={onClose}
          className="w-full px-6 py-3"
          style={{
            backgroundColor: '#9f2222',
            color: '#ffffff',
            border: 'none',
            fontSize: '0.8rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            cursor: 'pointer',
          }}
        >
          RETRY LATER
        </button>
      </div>
    </div>
  );
}

export default function ArchivePage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<'all' | 'active' | 'archived'>('all');
  const [showAccessDenied, setShowAccessDenied] = useState(false);
  const { setCurrentCase, caseProgress, isCaseUnlocked, isCaseCompleted } = useGameStore();

  // Filter cases based on active filter
  const filteredCases = useMemo(() => {
    return ALL_CASES.filter((c) => {
      // Determine display status based on game store
      const isUnlocked = isCaseUnlocked(c.number);
      const isCompleted = isCaseCompleted(c.number);

      if (activeFilter === 'all') return true;
      if (activeFilter === 'active') return isUnlocked && !isCompleted;
      if (activeFilter === 'archived') return isCompleted;
      return true;
    });
  }, [activeFilter, isCaseUnlocked, isCaseCompleted]);

  const handleFolderClick = (caseData: typeof ALL_CASES[number]) => {
    if (!isCaseUnlocked(caseData.number)) {
      setShowAccessDenied(true);
      return;
    }
    setCurrentCase(caseData.number);
    router.push('/briefing');
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: '#0a0a0a',
      }}
    >
      {/* Header */}
      <ArchiveHeader />

      {/* Content */}
      <div className="flex flex-1" style={{ paddingTop: '70px' }}>
        {/* Sidebar */}
        <ArchiveSidebar />

        {/* Main Area */}
        <main
          className="flex-1 overflow-y-auto"
          style={{
            marginLeft: '280px',
            height: 'calc(100vh - 70px)',
            overflowY: 'auto',
            overflowX: 'hidden',
            backgroundImage: 'linear-gradient(180deg, rgba(20,20,20,0.98), rgba(10,10,10,0.99))',
          }}
        >
          <div className="scanline-texture relative">
            {/* Subtle Background */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `url('https://coresg-normal.trae.ai/api/v1/text_to_image?prompt=noir%20detective%20evidence%20board%20blurred&image_size=square_hd')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                opacity: 0.06,
                filter: 'blur(2px)',
              }}
            />

            <div className="relative z-10 p-8">
              {/* Statistics Cards */}
              <StatisticsCards />

              {/* Active Case Files Section */}
              <div className="flex items-end justify-between mb-8">
                <div>
                  <h2
                    className="text-2xl font-bold uppercase tracking-widest"
                    style={{ color: '#ffffff', fontFamily: 'Space Grotesk, sans-serif' }}
                  >
                    Active Case Files
                  </h2>
                  <p
                    className="text-sm font-mono mt-1"
                    style={{ color: '#606060' }}
                  >
                    Displaying all authorized evidence containers
                  </p>
                </div>

                {/* Filters */}
                <div className="flex gap-2">
                  {['all', 'active', 'archived'].map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveFilter(filter as any)}
                      style={{
                        padding: '0.4rem 1.2rem',
                        fontSize: '0.7rem',
                        fontWeight: 'bold',
                        textTransform: 'uppercase',
                        letterSpacing: '0.08em',
                        color: activeFilter === filter ? '#f3c06b' : '#a0a0a0',
                        backgroundColor: activeFilter === filter ? '#1a1a1a' : 'transparent',
                        border: activeFilter === filter ? '1px solid #f3c06b' : '1px solid #2a2a2a',
                        cursor: 'pointer',
                        transition: 'all 0.2s',
                      }}
                    >
                      {filter.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>

              {/* Folder Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredCases.map((caseData) => (
                  <CaseFolder
                    key={caseData.id}
                    caseData={caseData}
                    onClick={() => handleFolderClick(caseData)}
                  />
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* CRT Overlay (matches existing UI) */}
      <div className="crt-overlay"></div>

      {/* Access Denied Modal */}
      {showAccessDenied && (
        <AccessDeniedModal onClose={() => setShowAccessDenied(false)} />
      )}
    </div>
  );
}
