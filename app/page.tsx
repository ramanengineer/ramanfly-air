import Link from 'next/link';

const ROUTES = [
  { from: 'Dairy Flat', to: 'Sydney', code: 'DF101', freq: 'Weekly · Friday', aircraft: 'SyberJet SJ30i', price: 1200, icon: '🌏' },
  { from: 'Dairy Flat', to: 'Rotorua', code: 'DF201', freq: 'Daily · Mon–Fri (2x)', aircraft: 'Cirrus SF50', price: 180, icon: '🌋' },
  { from: 'Dairy Flat', to: 'Great Barrier Island', code: 'DF301', freq: '3x weekly · Mon/Wed/Fri', aircraft: 'Cirrus SF50', price: 220, icon: '🏝️' },
  { from: 'Dairy Flat', to: 'Chatham Islands', code: 'DF401', freq: 'Twice weekly · Tue/Fri', aircraft: 'HondaJet Elite', price: 650, icon: '🌊' },
  { from: 'Dairy Flat', to: 'Lake Tekapo', code: 'DF501', freq: 'Weekly · Monday', aircraft: 'HondaJet Elite', price: 480, icon: '🏔️' },
];

export default function Home() {
  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 1.5rem' }}>
      {/* Hero */}
      <section style={{ paddingTop: '5rem', paddingBottom: '4rem', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(201,168,76,0.1)', border: '1px solid rgba(201,168,76,0.25)', borderRadius: '20px', padding: '4px 14px', marginBottom: '2rem' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--gold)', display: 'inline-block' }}></span>
          <span style={{ color: 'var(--gold)', fontSize: '0.8rem', fontWeight: 500 }}>Now operating from NZNE · Dairy Flat Airport</span>
        </div>

        <h1 className="font-display" style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)', lineHeight: 1, marginBottom: '1.5rem', color: 'var(--white)' }}>
          FLY PRIVATE.<br />
          <span style={{ color: 'var(--gold)' }}>FLY DIRECT.</span>
        </h1>

        <p style={{ color: 'var(--muted)', fontSize: '1.1rem', maxWidth: '520px', margin: '0 auto 3rem', lineHeight: 1.7 }}>
          Exclusive point-to-point jet service from Albany to six stunning destinations across New Zealand and Australia.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/search" className="btn-primary" style={{ textDecoration: 'none', fontSize: '1rem', padding: '14px 36px' }}>
            Search Flights →
          </Link>
          <Link href="/my-bookings" className="btn-secondary" style={{ textDecoration: 'none', padding: '14px 28px' }}>
            View My Bookings
          </Link>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: '3rem', justifyContent: 'center', marginTop: '4rem', flexWrap: 'wrap' }}>
          {[
            { n: '6', label: 'Destinations' },
            { n: '5', label: 'Aircraft' },
            { n: '15+', label: 'Weekly Flights' },
            { n: '100%', label: 'Private' },
          ].map(({ n, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div className="font-display" style={{ fontSize: '2.5rem', color: 'var(--gold)', lineHeight: 1 }}>{n}</div>
              <div style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: '4px' }}>{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Routes */}
      <section style={{ paddingBottom: '5rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <h2 className="font-display" style={{ fontSize: '2rem', color: 'var(--white)' }}>OUR ROUTES</h2>
          <Link href="/search" style={{ color: 'var(--sky)', textDecoration: 'none', fontSize: '0.9rem' }}>View all flights →</Link>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1rem' }}>
          {ROUTES.map((r) => (
            <Link key={r.code} href={`/search?destination=${encodeURIComponent(r.to)}`} style={{ textDecoration: 'none' }}>
              <div className="flight-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <span style={{ fontSize: '2rem' }}>{r.icon}</span>
                  <span style={{ color: 'var(--muted)', fontSize: '0.78rem', background: 'rgba(255,255,255,0.04)', padding: '3px 8px', borderRadius: '4px' }}>{r.code}</span>
                </div>
                <div style={{ marginBottom: '0.75rem' }}>
                  <div style={{ color: 'var(--muted)', fontSize: '0.78rem', marginBottom: '2px' }}>FROM</div>
                  <div style={{ fontWeight: 500 }}>{r.from} <span style={{ color: 'var(--muted)' }}>→</span> <span style={{ color: 'var(--sky)' }}>{r.to}</span></div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(74,158,255,0.08)' }}>
                  <div>
                    <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{r.freq}</div>
                    <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{r.aircraft}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>from</div>
                    <div className="font-display" style={{ fontSize: '1.4rem', color: 'var(--gold)' }}>NZ${r.price}</div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Fleet */}
      <section style={{ paddingBottom: '5rem' }}>
        <h2 className="font-display" style={{ fontSize: '2rem', marginBottom: '2rem' }}>THE FLEET</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {[
            { name: 'SyberJet SJ30i', seats: 6, range: '7,200 km', speed: '834 km/h', role: 'Prestige · Sydney route', color: 'var(--gold)' },
            { name: 'Cirrus SF50', seats: 4, range: '1,600 km', speed: '480 km/h', role: 'Shuttle · Rotorua & Great Barrier', color: 'var(--sky)' },
            { name: 'HondaJet Elite', seats: 5, range: '2,660 km', speed: '782 km/h', role: 'Regional · Chathams & Tekapo', color: '#a78bfa' },
          ].map((a) => (
            <div key={a.name} className="card" style={{ padding: '1.5rem' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>✈️</div>
              <h3 style={{ fontWeight: 600, marginBottom: '0.5rem', color: a.color }}>{a.name}</h3>
              <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '1rem' }}>{a.role}</p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                {[
                  { label: 'Seats', val: a.seats },
                  { label: 'Range', val: a.range },
                  { label: 'Cruise', val: a.speed },
                ].map(({ label, val }) => (
                  <div key={label} style={{ background: 'rgba(255,255,255,0.03)', borderRadius: '6px', padding: '8px 10px' }}>
                    <div style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>{label}</div>
                    <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{val}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
