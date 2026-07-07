'use client';

import { EASTER_EGGS } from '@/data/config';
import { Search, Bell, Settings, FileText } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';

export default function Header() {
  const [activeTab, setActiveTab] = useState('Evidence');
  const tabs = [
    { name: 'Evidence', path: '/evidence' },
    { name: 'Suspects', path: '/suspects' },
    { name: 'Timeline', path: '/timeline' },
    { name: 'Notebook', path: '/notebook' },
  ];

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
        borderColor: '#2a2a2a'
      }}
    >
      
      {/* Left: Title */}
      <div className="flex items-center gap-2">
        <div className="text-2xl font-bold tracking-wider" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
          <span style={{ color: '#f3c06b' }}>FEDERAL</span>
          <span> INVESTIGATION</span>
          <span style={{ color: '#f3c06b' }}> SYSTEM</span>
        </div>
      </div>

      {/* Center: Tabs + Search */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          {tabs.map((tab) => (
            <Link href={tab.path} key={tab.name} style={{ textDecoration: 'none' }}>
              <button
                onClick={() => setActiveTab(tab.name)}
                style={{
                  padding: '0.5rem 1rem',
                  fontSize: '0.75rem',
                  fontWeight: activeTab === tab.name ? 'bold' : 'normal',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  color: activeTab === tab.name ? '#f3c06b' : '#a0a0a0',
                  backgroundColor: 'transparent',
                  border: activeTab === tab.name ? '1px solid #f3c06b' : '1px solid transparent',
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                {tab.name}
              </button>
            </Link>
          ))}
        </div>

        {/* Search */}
        <div 
          className="flex items-center gap-2 px-3 py-1.5"
          style={{ 
            border: '1px solid #2a2a2a',
            backgroundColor: '#0a0a0a',
            minWidth: '280px'
          }}
        >
          <Search size={16} style={{ color: '#606060' }} />
          <input 
            type="text" 
            placeholder="QUERY DATABASE..." 
            style={{
              backgroundColor: 'transparent',
              border: 'none',
              width: '100%',
              fontSize: '0.8rem',
              fontFamily: 'IBM Plex Mono, monospace',
              color: '#a0a0a0',
              outline: 'none'
            }}
          />
        </div>
      </div>

      {/* Right: Icons + Submit Report */}
      <div className="flex items-center gap-4">
        <Bell size={18} style={{ color: '#a0a0a0', cursor: 'pointer' }} />
        <Settings size={18} style={{ color: '#a0a0a0', cursor: 'pointer' }} />
        <Link href="/submit" style={{ textDecoration: 'none' }}>
          <button
            style={{
              padding: '0.6rem 1.5rem',
              fontSize: '0.75rem',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#0a0a0a',
              backgroundColor: '#f3c06b',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}
          >
            <FileText size={14} />
            Submit Report
          </button>
        </Link>
      </div>
    </header>
  );
}
