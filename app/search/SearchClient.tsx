'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { formatTime, formatDate, flightDuration, seatsLabel, AIRPORTS } from '@/lib/utils';

interface Flight {
  _id: string;
  flightNumber: string;
  origin: string;
  originName: string;
  destination: string;
  destinationName: string;
  departureUTC: string;
  arrivalUTC: string;
  departureTZ: string;
  arrivalTZ: string;
  aircraft: string;
  capacity: number;
  price: number;
  bookedSeats: number;
}

const AIRPORT_OPTIONS = [
  { code: '', label: 'Any airport' },
  { code: 'NZNE', label: 'Dairy Flat (NZNE) — Auckland' },
  { code: 'YSSY', label: 'Sydney (YSSY)' },
  { code: 'NZRO', label: 'Rotorua (NZRO)' },
  { code: 'NZCI', label: 'Chatham Islands — Tuuta (NZCI)' },
  { code: 'NZGB', label: 'Great Barrier Island — Claris (NZGB)' },
  { code: 'NZTL', label: 'Lake Tekapo (NZTL)' },
];

export default function SearchClient() {
  const [origin, setOrigin] = useState('NZNE');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [flights, setFlights] = useState<Flight[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  // Get today's date in NZ time as default min
  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Pacific/Auckland' });

  async function search() {
    setLoading(true);
    setSearched(true);
    const params = new URLSearchParams();
    if (origin) params.set('origin', origin);
    if (destination) params.set('destination', destination);
    if (date) params.set('date', date);
    try {
      const res = await fetch(`/api/flights?${params}`);
      const data = await res.json();
      setFlights(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }

  // Auto-search on mount with defaults
  useEffect(() => { search(); }, []);

  const grouped: Record<string, Flight[]> = {};
  flights.forEach(f => {
    const dateKey = formatDate(f.departureUTC, f.departureTZ);
    if (!grouped[dateKey]) grouped[dateKey] = [];
    grouped[dateKey].push(f);
  });

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      <h1 className="font-display" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>SEARCH FLIGHTS</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>Find your next journey from Dairy Flat Airport</p>

      {/* Search form */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
          <div>
            <label style={{ display: 'block', color: 'var(--muted)', fontSize: '0.8rem', marginBottom: '6px' }}>FROM</label>
            <select className="input-field" value={origin} onChange={e => setOrigin(e.target.value)}>
              {AIRPORT_OPTIONS.map(a => <option key={a.code} value={a.code}>{a.label}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', color: 'var(--muted)', fontSize: '0.8rem', marginBottom: '6px' }}>TO</label>
            <select className="input-field" value={destination} onChange={e => setDestination(e.target.value)}>
              {AIRPORT_OPTIONS.map(a => <option key={a.code} value={a.code}>{a.label}</option>)}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', color: 'var(--muted)', fontSize: '0.8rem', marginBottom: '6px' }}>DATE (NZ TIME)</label>
            <input
              type="date"
              className="input-field"
              value={date}
              min={today}
              onChange={e => setDate(e.target.value)}
              style={{ colorScheme: 'dark' }}
            />
          </div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={search} disabled={loading}>
            {loading ? 'Searching…' : 'Search Flights'}
          </button>
          <button className="btn-secondary" onClick={() => { setOrigin('NZNE'); setDestination(''); setDate(''); }}>
            Clear
          </button>
          <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>
            {!loading && searched && `${flights.length} flight${flights.length !== 1 ? 's' : ''} found`}
          </span>
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {[1,2,3].map(i => (
            <div key={i} className="loading-shimmer" style={{ height: '100px' }} />
          ))}
        </div>
      ) : searched && flights.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--muted)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔍</div>
          <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>No flights found</p>
          <p style={{ fontSize: '0.9rem' }}>Try adjusting your search criteria or clearing the date filter.</p>
        </div>
      ) : (
        <div className="animate-in">
          {Object.entries(grouped).map(([dateLabel, dayFlights]) => (
            <div key={dateLabel} style={{ marginBottom: '2rem' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '1rem',
                marginBottom: '1rem', color: 'var(--muted)', fontSize: '0.85rem',
              }}>
                <span style={{ color: 'var(--sky)', fontWeight: 500 }}>{dateLabel}</span>
                <div style={{ flex: 1, height: '1px', background: 'rgba(74,158,255,0.1)' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {dayFlights.map(f => {
                  const seats = seatsLabel(f.capacity, f.bookedSeats);
                  return (
                    <Link key={f._id} href={`/book/${f._id}`} style={{ textDecoration: 'none' }}>
                      <div className="flight-card" style={{ padding: '1.25rem 1.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                          {/* Flight number */}
                          <div style={{ minWidth: '70px' }}>
                            <div style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>FLIGHT</div>
                            <div style={{ fontWeight: 600, color: 'var(--gold)', fontFamily: 'monospace' }}>{f.flightNumber}</div>
                          </div>

                          {/* Route */}
                          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '1rem', minWidth: '280px' }}>
                            <div style={{ textAlign: 'center' }}>
                              <div className="font-display" style={{ fontSize: '1.8rem', lineHeight: 1 }}>
                                {formatTime(f.departureUTC, f.departureTZ)}
                              </div>
                              <div style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{f.origin}</div>
                            </div>
                            <div style={{ flex: 1, textAlign: 'center' }}>
                              <div style={{ color: 'var(--muted)', fontSize: '0.75rem', marginBottom: '4px' }}>
                                {flightDuration(f.departureUTC, f.arrivalUTC)}
                              </div>
                              <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <div style={{ flex: 1, height: '1px', background: 'rgba(74,158,255,0.25)' }} />
                                <span style={{ color: 'var(--sky)', fontSize: '0.8rem' }}>✈</span>
                                <div style={{ flex: 1, height: '1px', background: 'rgba(74,158,255,0.25)' }} />
                              </div>
                              <div style={{ color: 'var(--muted)', fontSize: '0.72rem', marginTop: '4px' }}>{f.aircraft}</div>
                            </div>
                            <div style={{ textAlign: 'center' }}>
                              <div className="font-display" style={{ fontSize: '1.8rem', lineHeight: 1 }}>
                                {formatTime(f.arrivalUTC, f.arrivalTZ)}
                              </div>
                              <div style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{f.destination}</div>
                            </div>
                          </div>

                          {/* Price + seats */}
                          <div style={{ textAlign: 'right', minWidth: '110px' }}>
                            <div className="font-display" style={{ fontSize: '1.6rem', color: 'var(--gold)' }}>
                              NZ${f.price}
                            </div>
                            <span className={seats.cls}>{seats.text}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
