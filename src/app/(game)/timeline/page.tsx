'use client';

import { useState } from 'react';
import { FileText, ShieldAlert, AlertTriangle, MapPin } from 'lucide-react';
import { useCaseData } from '@/store/useCaseData';

export default function TimelinePage() {
  const [currentView, setCurrentView] = useState('CURRENT VIEW');

  const { timeline, caseData } = useCaseData();
  const timelineEvents = timeline;

  return (
    <div className="flex flex-col" style={{ padding: '2rem' }}>
      
      {/* Top Section */}
      <div className="mb-6 relative">
        <div className="stamp-classified" style={{ top: '10px', right: '40px', fontSize: '3rem' }}>
          RESTRICTED
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 
              className="text-5xl font-black tracking-tight m-0"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              INVESTIGATION <span style={{ color: '#f3c06b' }}>TIMELINE</span>
            </h1>
            <div className="mt-2 flex items-center gap-4">
              <span className="text-xs font-mono" style={{ color: '#606060' }}>
                SUB_DIRECTORY: /CASE_{caseData.number}/EVENT_CHRONOLOGY
              </span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div 
              className="px-3 py-2 flex items-center gap-2"
              style={{ 
                backgroundColor: 'rgba(159, 34, 34, 0.2)', 
                border: '1px solid #9f2222'
              }}
            >
              <AlertTriangle size={16} style={{ color: '#9f2222' }} />
              <span className="text-xs font-bold uppercase" style={{ color: '#9f2222' }}>
                2 CONTRADICTIONS DETECTED
              </span>
            </div>
            <div 
              className="px-3 py-2"
              style={{ 
                backgroundColor: '#121212', 
                border: '1px solid #2a2a2a'
              }}
            >
              <span className="text-xs font-mono" style={{ color: '#a0a0a0' }}>
                RANGE: 12 OCT 2023 - 14 OCT 2023
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Events */}
      <div className="flex flex-col gap-6">
        {timelineEvents.map((event, index) => (
          <div 
            key={event.id}
            className="flex gap-8"
          >
            {/* Date/Time Column */}
            <div 
              className="w-48 flex-shrink-0"
            >
              <div 
                className="p-4"
                style={{ 
                  backgroundColor: '#121212', 
                  border: '1px solid #2a2a2a'
                }}
              >
                {event.date && (
                  <div 
                    className="text-sm font-bold"
                    style={{ color: '#a0a0a0' }}
                  >
                    {event.date}
                  </div>
                )}
                <div 
                  className="text-lg font-black mt-1"
                  style={{ 
                    color: !event.isTrue ? '#9f2222' : '#f3c06b',
                    fontFamily: 'Space Grotesk, sans-serif'
                  }}
                >
                  {event.time}
                </div>
              </div>
              {index < timelineEvents.length - 1 && (
                <div className="flex justify-center py-2">
                  <div 
                    className="w-2 h-2 rounded-full border-2"
                    style={{ 
                      borderColor: !event.isTrue ? '#9f2222' : '#2a2a2a',
                      backgroundColor: !event.isTrue ? '#9f2222' : 'transparent'
                    }}
                  ></div>
                </div>
              )}
            </div>

            {/* Event Content */}
            <div 
              className="flex-1 p-6 relative"
              style={{ 
                backgroundColor: '#121212', 
                border: `1px solid ${!event.isTrue ? '#9f2222' : '#2a2a2a'}`
              }}
            >
              {!event.isTrue && (
                <div 
                  className="absolute -mt-10 -ml-2 flex items-center gap-2"
                >
                  <div 
                    className="w-6 h-6 rounded-full flex items-center justify-center"
                    style={{ 
                      backgroundColor: '#9f2222'
                    }}
                  >
                    <AlertTriangle size={12} style={{ color: '#0a0a0a' }} />
                  </div>
                </div>
              )}
              <h3 
                className="text-xl font-bold mb-3"
                style={{ 
                  fontFamily: 'Space Grotesk, sans-serif',
                  color: !event.isTrue ? '#9f2222' : '#ffffff'
                }}
              >
                {event.description.substring(0, 50)}{event.description.length > 50 ? '...' : ''}
              </h3>
              <p 
                className="text-sm leading-relaxed"
                style={{ color: '#a0a0a0' }}
              >
                {event.description}
              </p>
              {event.relatedPerson && (
                <p 
                  className="text-xs mt-2"
                  style={{ color: '#606060', fontFamily: 'IBM Plex Mono, monospace' }}
                >
                  RELATED PERSON: {event.relatedPerson}
                </p>
              )}
              <div className="mt-4 flex items-center gap-4">
                {!event.isTrue ? (
                  <button
                    style={{
                      padding: '0.5rem 1rem',
                      fontSize: '0.75rem',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      backgroundColor: 'rgba(159, 34, 34, 0.2)',
                      border: '1px solid #9f2222',
                      color: '#9f2222',
                      cursor: 'pointer'
                    }}
                  >
                    RESOLVE CONFLICT
                  </button>
                ) : (
                  <button
                    style={{
                      padding: '0.4rem 0.8rem',
                      fontSize: '0.7rem',
                      fontWeight: 'bold',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      backgroundColor: 'transparent',
                      border: '1px solid #2a2a2a',
                      color: '#606060',
                      cursor: 'pointer'
                    }}
                  >
                    CLASSIFIED
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View Selector */}
      <div className="mt-8 flex justify-center">
        <button
          style={{
            padding: '0.5rem 1.5rem',
            fontSize: '0.75rem',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            backgroundColor: '#1a1a1a',
            border: '1px solid #2a2a2a',
            color: '#f3c06b',
            cursor: 'pointer'
          }}
        >
          {currentView}
        </button>
      </div>

      {/* Footer Controls */}
      <div 
        className="mt-8 flex items-center justify-between px-6 py-3"
        style={{ backgroundColor: '#121212', border: '1px solid #2a2a2a' }}
      >
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono" style={{ color: '#606060' }}>NAVIGATION</span>
            <div className="flex items-center gap-1">
              <button style={{ border: '1px solid #2a2a2a', backgroundColor: 'transparent', padding: '0.3rem 0.6rem', cursor: 'pointer' }}>
                &lt;
              </button>
              <button style={{ border: '1px solid #2a2a2a', backgroundColor: '#1a1a1a', padding: '0.3rem 0.6rem', cursor: 'pointer' }}>
                OCT 11
              </button>
              <button style={{ border: '1px solid #2a2a2a', backgroundColor: '#1a1a1a', padding: '0.3rem 0.6rem', cursor: 'pointer' }}>
                OCT 12
              </button>
              <button style={{ border: '1px solid #2a2a2a', backgroundColor: '#1a1a1a', padding: '0.3rem 0.6rem', cursor: 'pointer' }}>
                OCT 13
              </button>
              <button style={{ border: '1px solid #2a2a2a', backgroundColor: '#1a1a1a', padding: '0.3rem 0.6rem', cursor: 'pointer' }}>
                OCT 14
              </button>
              <button style={{ border: '1px solid #2a2a2a', backgroundColor: 'transparent', padding: '0.3rem 0.6rem', cursor: 'pointer' }}>
                &gt;
              </button>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono" style={{ color: '#606060' }}>ZOOM LEVEL</span>
            <input 
              type="range" 
              min="0.5" 
              max="2" 
              step="0.1" 
              style={{ width: '100px' }}
            />
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono" style={{ color: '#606060' }}>24H</span>
          </div>
        </div>
      </div>
    </div>
  );
}
