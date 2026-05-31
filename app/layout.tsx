import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'DairyFlat Air — Private Jet Charter from Albany',
  description: 'Luxury point-to-point jet service from Dairy Flat Airport',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-grid">
        <Navbar />
        <main>{children}</main>
        <footer style={{ borderTop: '1px solid rgba(74,158,255,0.08)', marginTop: '4rem' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '2rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <span className="font-display" style={{ fontSize: '1.2rem', color: 'var(--gold)' }}>DAIRYFLAT AIR</span>
              <p style={{ color: 'var(--muted)', fontSize: '0.8rem', marginTop: '4px' }}>NZNE — Dairy Flat Airport, Albany, Auckland</p>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>© 2026 DairyFlat Air Ltd. All rights reserved.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
