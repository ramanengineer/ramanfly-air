'use client';
import { useState } from 'react';
import Link from 'next/link';
import { formatDate, formatTime, flightDuration } from '@/lib/utils';

interface Booking {
  _id: string;
  bookingRef: string;
  flightNumber: string;
  passengerName: string;
  passengerEmail: string;
  origin: string;
  originName: string;
  destination: string;
  destinationName: string;
  departureUTC: string;
  arrivalUTC: string;
  departureTZ: string;
  arrivalTZ: string;
  aircraft: string;
  price: number;
  bookedAt: string;
  cancelled: boolean;
}

export default function MyBookingsClient() {
  const [email, setEmail] = useState('');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');
  const [cancelRef, setCancelRef] = useState('');
  const [cancelMsg, setCancelMsg] = useState('');

  async function fetchBookings() {
    if (!email.trim()) { setError('Please enter your email address.'); return; }
    setLoading(true);
    setError('');
    setSearched(true);
    try {
      const res = await fetch(`/api/bookings?email=${encodeURIComponent(email)}`);
      const data = await res.json();
      setBookings(Array.isArray(data) ? data : []);
    } finally {
      setLoading(false);
    }
  }

  async function cancelBooking(ref: string) {
    if (!confirm(`Cancel booking ${ref}? This cannot be undone.`)) return;
    setCancelRef(ref);
    try {
      const res = await fetch(`/api/bookings/${ref}`, { method: 'DELETE' });
      if (res.ok) {
        setCancelMsg(`Booking ${ref} cancelled successfully.`);
        setBookings(prev => prev.filter(b => b.bookingRef !== ref));
      } else {
        const d = await res.json();
        setCancelMsg(d.error || 'Cancellation failed.');
      }
    } finally {
      setCancelRef('');
    }
  }

  const now = new Date();
  const upcoming = bookings.filter(b => new Date(b.departureUTC) >= now);
  const past = bookings.filter(b => new Date(b.departureUTC) < now);

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      <h1 className="font-display" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>MY BOOKINGS</h1>
      <p style={{ color: 'var(--muted)', marginBottom: '2rem' }}>Enter your email to retrieve your bookings</p>

      {/* Email lookup */}
      <div className="card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <input
            className="input-field"
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && fetchBookings()}
            style={{ flex: 1, minWidth: '220px' }}
          />
          <button className="btn-primary" onClick={fetchBookings} disabled={loading}>
            {loading ? 'Loading…' : 'Find Bookings'}
          </button>
        </div>
        {error && <p style={{ color: 'var(--danger)', fontSize: '0.875rem', marginTop: '8px' }}>{error}</p>}
      </div>

      {/* Cancel message */}
      {cancelMsg && (
        <div style={{ background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '8px', padding: '10px 14px', marginBottom: '1rem', color: 'var(--success)', fontSize: '0.875rem', display: 'flex', justifyContent: 'space-between' }}>
          {cancelMsg}
          <button onClick={() => setCancelMsg('')} style={{ background: 'none', border: 'none', color: 'var(--muted)', cursor: 'pointer' }}>×</button>
        </div>
      )}

      {/* Results */}
      {searched && !loading && bookings.length === 0 && (
        <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--muted)' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📭</div>
          <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>No bookings found</p>
          <p style={{ fontSize: '0.9rem', marginBottom: '1.5rem' }}>No active bookings found for this email address.</p>
          <Link href="/search" className="btn-primary" style={{ textDecoration: 'none' }}>Search Flights</Link>
        </div>
      )}

      {upcoming.length > 0 && (
        <section style={{ marginBottom: '2rem' }}>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--sky)' }}>
            Upcoming Flights ({upcoming.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {upcoming.map(b => <BookingCard key={b._id} booking={b} onCancel={cancelBooking} cancelling={cancelRef === b.bookingRef} />)}
          </div>
        </section>
      )}

      {past.length > 0 && (
        <section>
          <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--muted)' }}>
            Past Flights ({past.length})
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', opacity: 0.7 }}>
            {past.map(b => <BookingCard key={b._id} booking={b} onCancel={cancelBooking} cancelling={false} past />)}
          </div>
        </section>
      )}
    </div>
  );
}

function BookingCard({ booking: b, onCancel, cancelling, past }: {
  booking: Booking;
  onCancel: (ref: string) => void;
  cancelling: boolean;
  past?: boolean;
}) {
  return (
    <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <span style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>BOOKING REF</span>
          <div className="font-display" style={{ fontSize: '1.4rem', color: 'var(--gold)', letterSpacing: '0.08em' }}>{b.bookingRef}</div>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
          <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>Flight {b.flightNumber}</span>
          {!past && (
            <button className="btn-danger" onClick={() => onCancel(b.bookingRef)} disabled={cancelling}>
              {cancelling ? 'Cancelling…' : 'Cancel'}
            </button>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', flexWrap: 'wrap' }}>
        <div>
          <div className="font-display" style={{ fontSize: '1.8rem', lineHeight: 1 }}>
            {formatTime(b.departureUTC, b.departureTZ)}
          </div>
          <div style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{b.origin} · {b.originName}</div>
          <div style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{formatDate(b.departureUTC, b.departureTZ)}</div>
        </div>
        <div style={{ flex: 1, minWidth: '80px', textAlign: 'center' }}>
          <div style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>{flightDuration(b.departureUTC, b.arrivalUTC)}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', margin: '4px 0' }}>
            <div style={{ flex: 1, height: '1px', background: 'rgba(74,158,255,0.2)' }} />
            <span style={{ color: 'var(--sky)', fontSize: '0.85rem' }}>✈</span>
            <div style={{ flex: 1, height: '1px', background: 'rgba(74,158,255,0.2)' }} />
          </div>
        </div>
        <div>
          <div className="font-display" style={{ fontSize: '1.8rem', lineHeight: 1 }}>
            {formatTime(b.arrivalUTC, b.arrivalTZ)}
          </div>
          <div style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{b.destination} · {b.destinationName}</div>
          <div style={{ color: 'var(--muted)', fontSize: '0.75rem' }}>{formatDate(b.arrivalUTC, b.arrivalTZ)}</div>
        </div>
        <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
          <div style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>FARE PAID</div>
          <div className="font-display" style={{ fontSize: '1.6rem', color: 'var(--gold)' }}>NZ${b.price}</div>
          <div style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>{b.aircraft}</div>
        </div>
      </div>

      <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(74,158,255,0.08)', display: 'flex', gap: '1.5rem' }}>
        <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>Passenger: {b.passengerName}</span>
        <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{b.passengerEmail}</span>
      </div>
    </div>
  );
}
