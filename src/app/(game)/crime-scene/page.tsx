'use client';

import { useState } from 'react';
import { 
  Search, 
  ZoomIn, 
  ZoomOut, 
  Move, 
  Eye, 
  MapPin, 
  User, 
  Shield, 
  Clock, 
  FileText, 
  Camera, 
  Link2 
} from 'lucide-react';

export default function CrimeScenePage() {
  const [selectedMarker, setSelectedMarker] = useState('A-1');
  const [zoom, setZoom] = useState(1);

  const markers = [
    { id: 'A-1', label: 'SPENT SHELL CASING', x: 25, y: 30, color: '#f3c06b' },
    { id: 'B-4', label: 'HAIR SAMPLE', x: 70, y: 60, color: '#f3c06b' },
    { id: 'C-2', label: 'BROKEN GLASS', x: 45, y: 45, color: '#606060' }
  ];

  return (
    <div className="flex flex-col h-full">
      
      {/* Scene Metadata Sidebar (left) */}
      <div 
        className="fixed left-[280px] top-[70px] w-72 h-full border-r overflow-y-auto"
        style={{ backgroundColor: '#121212', borderColor: '#2a2a2a' }}
      >
        <div className="p-4">
          <h3 
            className="text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: '#a0a0a0', fontFamily: 'IBM Plex Mono, monospace' }}
          >
            SCENE METADATA
          </h3>

          <div className="space-y-4">
            {/* Location */}
            <div>
              <div className="text-xs uppercase tracking-wider mb-2" style={{ color: '#606060' }}>
                LOCATION COORDS
              </div>
              <div className="font-mono text-sm" style={{ color: '#a0a0a0' }}>
                34.0522° N,
              </div>
              <div className="font-mono text-sm" style={{ color: '#a0a0a0' }}>
                118.2437° W
              </div>
              <div className="font-mono text-sm" style={{ color: '#a0a0a0' }}>
                ZONE 4: INDUSTRIAL DISTRICT
              </div>
            </div>

            {/* Timestamp */}
            <div>
              <div className="text-xs uppercase tracking-wider mb-2" style={{ color: '#606060' }}>
                TIMESTAMP
              </div>
              <div className="font-mono text-sm" style={{ color: '#a0a0a0' }}>
                23 OCT 2023 -
              </div>
              <div className="font-mono text-sm" style={{ color: '#a0a0a0' }}>
                02:44 AM
              </div>
            </div>

            {/* Weather */}
            <div>
              <div className="text-xs uppercase tracking-wider mb-2" style={{ color: '#606060' }}>
                WEATHER CONDITIONS
              </div>
              <div className="font-mono text-sm" style={{ color: '#a0a0a0' }}>
                14°C / 57°F
              </div>
              <div className="font-mono text-sm" style={{ color: '#a0a0a0' }}>
                LIGHT RAIN / FOG
              </div>
            </div>

            {/* Regional Map */}
            <div className="mt-6">
              <div className="text-xs uppercase tracking-wider mb-2" style={{ color: '#606060' }}>
                REGIONAL MAP DATA
              </div>
              <div 
                className="w-full h-40 relative"
                style={{ border: '1px solid #2a2a2a', backgroundColor: '#0a0a0a' }}
              >
                {/* Simple map visualization */}
                <div className="absolute inset-2 opacity-30">
                  <div className="w-full h-full" style={{ 
                    background: 'radial-gradient(circle at 50% 50%, rgba(243,192,107,0.2) 0%, transparent 70%)' 
                  }}></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <MapPin size={24} style={{ color: '#f3c06b' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content (right of sidebars) */}
      <div className="ml-[280px+288px] pl-[568px] pr-6 pt-6">
        
        {/* Toolbar */}
        <div className="flex items-center gap-4 mb-4">
          <button 
            style={{
              padding: '0.5rem',
              backgroundColor: 'transparent',
              border: '1px solid #2a2a2a',
              cursor: 'pointer'
            }}
          >
            <ZoomIn size={18} style={{ color: '#a0a0a0' }} />
          </button>
          <button 
            style={{
              padding: '0.5rem',
              backgroundColor: 'transparent',
              border: '1px solid #2a2a2a',
              cursor: 'pointer'
            }}
          >
            <ZoomOut size={18} style={{ color: '#a0a0a0' }} />
          </button>
          <button 
            style={{
              padding: '0.5rem',
              backgroundColor: '#1a1a1a',
              border: '1px solid #2a2a2a',
              cursor: 'pointer'
            }}
          >
            <Move size={18} style={{ color: '#f3c06b' }} />
          </button>
          <div 
            className="ml-4 px-3 py-1"
            style={{ 
              backgroundColor: '#0a0a0a', 
              border: '1px solid #2a2a2a'
            }}
          >
            <span className="text-xs font-mono" style={{ color: '#a0a0a0' }}>
              VIEW: 4K_SCAN_081.RAW | MAG: 1.4x
            </span>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: '#f3c06b' }}></span>
            <span className="text-xs font-mono" style={{ color: '#f3c060' }}>
              LIVE ANALYSIS
            </span>
          </div>
        </div>

        {/* Main Scene Image */}
        <div 
          className="relative w-full"
          style={{ 
            height: 'calc(100vh - 250px)', 
            backgroundColor: '#0a0a0a',
            border: '1px solid #2a2a2a'
          }}
        >
          {/* Classified Stamp */}
          <div 
            className="stamp-classified"
            style={{ 
              fontSize: '3.5rem', 
              transform: 'rotate(-12deg)',
              top: '50%',
              left: '50%',
              transformOrigin: 'center',
              marginTop: '-2rem'
            }}
          >
            CLASSIFIED
          </div>

          {/* Scene Photo */}
          <img 
            src="/assets/images/crime-scene/photo-01.jpg" 
            alt="Crime Scene" 
            className="w-full h-full object-cover opacity-90"
          />

          {/* Evidence Markers */}
          {markers.map(marker => (
            <button
              key={marker.id}
              onClick={() => setSelectedMarker(marker.id)}
              className="absolute flex items-center justify-center"
              style={{
                left: `${marker.x}%`,
                top: `${marker.y}%`,
                width: '40px',
                height: '40px',
                transform: 'translate(-50%, -50%)',
                backgroundColor: selectedMarker === marker.id ? marker.color : 'rgba(96,96,96,0.4)',
                border: selectedMarker === marker.id ? '2px solid #0a0a0a' : '2px solid transparent',
                cursor: 'pointer',
                borderRadius: '4px'
              }}
            >
              <span 
                className="font-black text-xs"
                style={{ color: '#0a0a0a' }}
              >
                {marker.id}
              </span>
            </button>
          ))}

          {/* Image Info Overlay (bottom) */}
          <div 
            className="absolute bottom-4 left-4 text-xs font-mono"
            style={{ color: '#606060' }}
          >
            XY_POS: 442.12 / 891.03
            <br />
            AZIMUTH: 182.4°
            <br />
            DOP: 1.87
            <br />
            ISO: 1600
          </div>

          {/* Thumbnails */}
          <div 
            className="absolute bottom-4 right-4 flex gap-2"
          >
            {[1,2,3,4].map(i => (
              <div 
                key={i}
                className="w-24 h-16"
                style={{ 
                  border: '1px solid #2a2a2a', 
                  backgroundColor: '#121212' 
                }}
              >
                <img 
                  src={`/assets/images/evidence/photo-${i === 1 ? 'crime-scene' : i === 2 ? 'autopsy' : i === 3 ? 'catalyst' : 'cemetery'}.jpg`} 
                  alt={`Scene ${i}`} 
                  className="w-full h-full object-cover opacity-70"
                />
                {i === 1 && (
                  <div 
                    className="absolute top-0 left-0 right-0"
                    style={{ 
                      backgroundColor: '#f3c06b', 
                      color: '#0a0a0a', 
                      padding: '0.1rem 0.3rem', 
                      fontSize: '0.6rem', 
                      fontWeight: 'bold',
                      textTransform: 'uppercase'
                    }}
                  >
                    ACTIVE
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Evidence List Sidebar (far right) */}
      <div 
        className="fixed right-0 top-[70px] w-72 h-full border-l overflow-y-auto"
        style={{ backgroundColor: '#121212', borderColor: '#2a2a2a' }}
      >
        <div className="p-4">
          <h3 
            className="text-xs font-bold uppercase tracking-widest mb-4"
            style={{ color: '#a0a0a0', fontFamily: 'IBM Plex Mono, monospace' }}
          >
            RECOVERED ITEMS: QTY: 12
          </h3>

          <div className="space-y-3">
            {[
              { id: 'A-1', label: 'SPENT SHELL CASING', sub: 'Caliber: 9mm, Manufacturer: UNKNOWN...', urgent: false },
              { id: 'A-2', label: 'LACERATED FABRIC', sub: 'Dark blue synthetic fiber. Matching sus...', urgent: false },
              { id: 'B-4', label: 'BIOLOGICAL SAMPLE', sub: 'Hair fragment. Root intact. Immediate sequencing...', urgent: true }
            ].map(item => (
              <div 
                key={item.id}
                onClick={() => setSelectedMarker(item.id)}
                className="p-3 cursor-pointer transition-all"
                style={{ 
                  backgroundColor: selectedMarker === item.id ? '#1a1a1a' : 'transparent',
                  border: `1px solid ${selectedMarker === item.id ? '#f3c06b' : '#2a2a2a'}`
                }}
              >
                <div className="flex items-start gap-2 mb-2">
                  <div 
                    className="px-2 py-0.5 text-xs font-bold"
                    style={{ 
                      backgroundColor: item.urgent ? 'rgba(159,34,34,0.3)' : 'rgba(243,192,107,0.2)',
                      color: item.urgent ? '#9f2222' : '#f3c06b'
                    }}
                  >
                    MARKER {item.id}
                  </div>
                  <div className="ml-auto">
                    <span className="text-xs font-mono" style={{ color: '#606060' }}>ID: {item.id.replace('-','').padStart(3,'0')}</span>
                  </div>
                </div>
                <h4 
                  className="text-sm font-bold mb-1"
                  style={{ color: '#ffffff' }}
                >
                  {item.label}
                </h4>
                <p 
                  className="text-xs"
                  style={{ color: '#a0a0a0' }}
                >
                  {item.sub}
                </p>
                <div className="flex gap-2 mt-3">
                  <button 
                    className="flex items-center gap-1 px-2 py-1 text-xs"
                    style={{ 
                      border: '1px solid #2a2a2a', 
                      backgroundColor: 'transparent',
                      color: '#a0a0a0',
                      cursor: 'pointer'
                    }}
                  >
                    <Eye size={12} />
                    VIEW LAB DATA
                  </button>
                  {item.urgent && (
                    <div 
                      className="ml-auto text-xs font-mono"
                      style={{ color: '#9f2222' }}
                    >
                      SEQUENCING: 82% COMPLETE
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer Bar */}
      <div 
        className="fixed bottom-0 left-0 right-0 z-20 flex items-center justify-between px-6 py-2"
        style={{ 
          backgroundColor: '#121212', 
          borderTop: '1px solid #2a2a2a',
          height: '40px'
        }}
      >
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono" style={{ color: '#606060' }}>
              DEPARTMENT OF JUSTICE - CLASSIFIED MATERIAL
            </span>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Link2 size={12} style={{ color: '#f3c06b' }} />
            <span className="text-xs font-mono" style={{ color: '#606060' }}>
              CHAIN OF CUSTODY: VERIFIED
            </span>
          </div>
          <div className="flex items-center gap-2">
            <User size={12} style={{ color: '#f3c06b' }} />
            <span className="text-xs font-mono" style={{ color: '#606060' }}>
              Active Agents On-Site: 04
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Clock size={12} style={{ color: '#f3c06b' }} />
            <span className="text-xs font-mono" style={{ color: '#606060' }}>
              22:51:12 ZULU
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
