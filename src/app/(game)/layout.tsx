import Header from '@/components/layout/Header';
import Sidebar from '@/components/layout/Sidebar';

export default function GameLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: '#0a0a0a' }}>
      <Header />
      <div className="flex flex-1" style={{ paddingTop: '70px' }}>
        <Sidebar />
        <main 
          className="flex-1 overflow-y-auto"
          style={{ 
            marginLeft: '280px', 
            height: 'calc(100vh - 70px)', 
            overflowY: 'auto',
            overflowX: 'hidden'
          }}
        >
          <div className="scanline-texture">
            {children}
          </div>
        </main>
      </div>
      {/* CRT Overlay */}
      <div className="crt-overlay"></div>
    </div>
  );
}
