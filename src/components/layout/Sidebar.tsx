'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Briefcase, 
  Users, 
  MapPin, 
  Clock, 
  FileText,
  Shield,
  Archive,
  User,
  Notebook
} from 'lucide-react';
import { EASTER_EGGS } from '@/data/config';

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { name: 'Briefing', path: '/briefing', icon: FileText },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Crime Scene', path: '/crime-scene', icon: MapPin },
    { name: 'Evidence', path: '/evidence', icon: FileText },
    { name: 'Evidence Board', path: '/board', icon: Briefcase },
    { name: 'Timeline', path: '/timeline', icon: Clock },
    { name: 'Suspects', path: '/suspects', icon: Users },
    { name: 'Witnesses', path: '/witnesses', icon: Users },
    { name: 'Forensics', path: '/forensics', icon: FileText },
    { name: 'Digital Evidence', path: '/digital', icon: FileText },
    { name: 'Financial Evidence', path: '/financial', icon: FileText },
    { name: 'Notebook', path: '/notebook', icon: Notebook },
    { name: 'Submit Report', path: '/submit', icon: FileText },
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
        borderRight: '1px solid #2a2a2a'
      }}
    >
      {/* Case Info */}
      <div className="p-6 border-b" style={{ borderColor: '#2a2a2a' }}>
        <div className="flex items-center gap-3 mb-4">
          <div 
            className="w-10 h-10 rounded-full flex items-center justify-center"
            style={{ backgroundColor: '#1a1a1a' }}
          >
            <Shield size={20} style={{ color: '#f3c06b' }} />
          </div>
          <div>
            <div 
              className="font-bold text-xs tracking-widest uppercase"
              style={{ color: '#a0a0a0' }}
            >
              Case ID: 299-AX
            </div>
            <div 
              className="text-xs font-mono flex items-center gap-1"
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: '#f3c06b' }}></span>
              <span style={{ color: '#f3c06b' }}>Status: Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-1 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.path;
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              href={item.path}
              style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem', 
                padding: '0.75rem 1rem', 
                cursor: 'pointer',
                textDecoration: 'none',
                backgroundColor: isActive ? '#f3c06b' : 'transparent',
                color: isActive ? '#0a0a0a' : '#a0a0a0',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = '#1a1a1a';
                  e.currentTarget.style.color = '#ffffff';
                }
              }}
              onMouseLeave={(e) => {
                if (!isActive) {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#a0a0a0';
                }
              }}
            >
              <Icon size={20} />
              <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>
                {item.name}
              </span>
            </Link>
          );
        })}
      </nav>
      
      {/* Bottom Section */}
      <div className="mt-auto p-6 border-t" style={{ borderColor: '#2a2a2a' }}>
        {/* Log New Evidence Button */}
        <button
          className="w-full mb-4 px-4 py-3 flex items-center justify-center gap-2"
          style={{
            backgroundColor: 'transparent',
            border: '1px solid #f3c06b',
            color: '#f3c06b',
            fontSize: '0.75rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            cursor: 'pointer'
          }}
        >
          <FileText size={14} />
          Log New Evidence
        </button>

        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <Shield size={16} style={{ color: '#606060' }} />
            <span className="text-xs" style={{ color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}>
              Secure Comms
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Archive size={16} style={{ color: '#606060' }} />
            <span className="text-xs" style={{ color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}>
              Archives
            </span>
          </div>
        </div>

        {/* Agent Profile */}
        <div className="mt-6 pt-4 border-t" style={{ borderColor: '#2a2a2a' }}>
          <div className="flex items-center gap-3">
            <div 
              className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#1a1a1a', border: '1px solid #2a2a2a' }}
            >
              <User size={14} style={{ color: '#a0a0a0' }} />
            </div>
            <div>
              <div 
                className="font-bold text-xs uppercase tracking-wider"
                style={{ color: '#a0a0a0' }}
              >
                Agent {EASTER_EGGS.detectiveNickname}
              </div>
              <div 
                className="text-xs"
                style={{ color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}
              >
                Rank: Senior Operative
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 text-center border-t" style={{ borderColor: '#2a2a2a' }}>
        <div className="text-[10px]" style={{ color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}>
          DEPARTMENT OF JUSTICE - CLASSIFIED MATERIAL
        </div>
      </div>
    </aside>
  );
}
