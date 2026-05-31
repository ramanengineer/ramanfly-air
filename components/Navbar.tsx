'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const path = usePathname();

  return (
    <nav style={{
      borderBottom: '1px solid rgba(74,158,255,0.1)',
      background: 'rgba(10,15,30,0.9)',
      backdropFilter: 'blur(12px)',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      <div style={{
        maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px',
      }}>
        <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span className="font-display" style={{ fontSize: '1.35rem', color: 'var(--gold)', letterSpacing: '0.08em' }}>
            RAMANFLY AIR
          </span>
        </Link>

        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          {[
            { href: '/search', label: 'Search Flights' },
            { href: '/my-bookings', label: 'My Bookings' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`nav-link${path === href ? ' active' : ''}`}
              style={{
                textDecoration: 'none',
                color: path === href ? 'var(--white)' : 'var(--muted)',
                fontSize: '0.9rem',
                fontWeight: path === href ? 500 : 400,
                transition: 'color 0.2s',
              }}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/search"
            className="btn-primary"
            style={{
              padding: '8px 20px', fontSize: '0.875rem', textDecoration: 'none',
              display: 'inline-flex', alignItems: 'center',
            }}
          >
            Book Now
          </Link>
        </div>
      </div>
    </nav>
  );
}
