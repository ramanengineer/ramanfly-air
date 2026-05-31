'use client';
import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { formatLocalTime, formatDate, formatTime, flightDuration, seatsLabel, AIRPORTS } from '@/lib/utils';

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

interface Booking {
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
}

export default function BookClient() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [flight, setFlight] = useState<Flight | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    fetch(`/api/flights/${id}`)
      .then(r => r.json())
      .then(d => { setFlight(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, [id]);

  async function handleBook() {
    if (!name.trim() || !email.trim()) { setError('Please fill in all fields.'); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError('Please enter a valid email address.'); return; }
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ flightId: id, passengerName: name, passengerEmail: email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Booking failed');
      setBooking(data);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : 'Booking failed');
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) return (
    <div style={{ maxWidth: '700px', margin: '4rem auto', padding: '0 1.5rem' }}>
      <div className="loading-shimmer" style={{ height: '300px' }} />
    </div>
  );

  if (!flight) return (
    <div style={{ maxWidth: '700px', margin: '4rem auto', padding: '0 1.5rem', textAlign: 'center' }}>
      <p style={{ color: 'var(--muted)' }}>Flight not found.</p>
      <Link href="/search" className="btn-secondary" style={{ textDecoration: 'none', marginTop: '1rem', display: 'inline-flex' }}>← Back to Search</Link>
    </div>
  );

  const seats = seatsLabel(flight.capacity, flight.bookedSeats);
  const isFull = flight.bookedSeats >= flight.capacity;

  // Show invoice after booking
  if (booking) {
    return (
      <div style={{ maxWidth: '680px', margin: '3rem auto', padding: '0 1.5rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>🎉</div>
          <h1 className="font-display" style={{ fontSize: '2.5rem', color: 'var(--success)', marginBottom: '0.5rem' }}>
            BOOKING CONFIRMED
          </h1>
          <p style={{ color: 'var(--muted)' }}>Your booking has been confirmed. Safe travels!</p>
        </div>

        <div className="boarding-pass" style={{ padding: '2rem' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem', position: 'relative' }}>
            <div>
              <span className="font-display" style={{ fontSize: '1.1rem', color: 'var(--gold)' }}>DAIRYFLAT AIR</span>
              <div style={{ color: 'var(--muted)', fontSize: '0.78rem', marginTop: '2px' }}>BOARDING PASS / INVOICE</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>BOOKING REFERENCE</div>
              <div className="font-display" style={{ fontSize: '1.8rem', color: 'var(--gold)', letterSpacing: '0.1em' }}>
                {booking.bookingRef}
              </div>
            </div>
          </div>

          {/* Route display */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1.5rem', padding: '1.5rem 0', borderTop: '1px solid rgba(201,168,76,0.15)', borderBottom: '1px solid rgba(201,168,76,0.15)' }}>
            <div>
              <div className="font-display" style={{ fontSize: '3rem', color: 'var(--white)', lineHeight: 1 }}>
                {booking.origin}
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{booking.originName}</div>
              <div style={{ color: 'var(--white)', fontSize: '1.1rem', fontWeight: 500, marginTop: '4px' }}>
                {formatTime(booking.departureUTC, booking.departureTZ)}
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>
                {formatDate(booking.departureUTC, booking.departureTZ)}
              </div>
            </div>
            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ color: 'var(--muted)', fontSize: '0.75rem', marginBottom: '8px' }}>
                {flightDuration(booking.departureUTC, booking.arrivalUTC)}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ flex: 1, height: '1px', background: 'rgba(201,168,76,0.3)' }} />
                <span style={{ color: 'var(--gold)', fontSize: '1.2rem' }}>✈</span>
                <div style={{ flex: 1, height: '1px', background: 'rgba(201,168,76,0.3)' }} />
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '0.72rem', marginTop: '8px' }}>{booking.flightNumber}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div className="font-display" style={{ fontSize: '3rem', color: 'var(--white)', lineHeight: 1 }}>
                {booking.destination}
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{booking.destinationName}</div>
              <div style={{ color: 'var(--white)', fontSize: '1.1rem', fontWeight: 500, marginTop: '4px' }}>
                {formatTime(booking.arrivalUTC, booking.arrivalTZ)}
              </div>
              <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>
                {formatDate(booking.arrivalUTC, booking.arrivalTZ)}
              </div>
            </div>
          </div>

          {/* Details grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
            {[
              { label: 'Passenger', value: booking.passengerName },
              { label: 'Email', value: booking.passengerEmail },
              { label: 'Aircraft', value: booking.aircraft },
              { label: 'Class', value: 'Private Cabin' },
            ].map(({ label, value }) => (
              <div key={label}>
                <div style={{ color: 'var(--muted)', fontSize: '0.72rem', marginBottom: '2px' }}>{label.toUpperCase()}</div>
                <div style={{ fontWeight: 500, fontSize: '0.9rem' }}>{value}</div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.2)', borderRadius: '8px', padding: '1rem 1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--muted)' }}>Total Fare</span>
            <span className="font-display" style={{ fontSize: '1.8rem', color: 'var(--gold)' }}>NZ${booking.price.toFixed(2)}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href="/search" className="btn-primary" style={{ textDecoration: 'none' }}>Book Another Flight</Link>
          <Link href="/my-bookings" className="btn-secondary" style={{ textDecoration: 'none' }}>View All My Bookings</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '700px', margin: '3rem auto', padding: '0 1.5rem' }}>
      <Link href="/search" style={{ color: 'var(--muted)', textDecoration: 'none', fontSize: '0.9rem', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '1.5rem' }}>
        ← Back to search
      </Link>

      {/* Flight summary */}
      <div className="card-gold" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
          <div>
            <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>FLIGHT {flight.flightNumber}</span>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 600, marginTop: '4px' }}>
              {flight.originName} → {flight.destinationName}
            </h2>
          </div>
          <span className={seats.cls}>{seats.text}</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
          <div>
            <div className="font-display" style={{ fontSize: '2.5rem', lineHeight: 1 }}>
              {formatTime(flight.departureUTC, flight.departureTZ)}
            </div>
            <div style={{ color: 'var(--gold)', fontSize: '0.85rem', fontWeight: 500 }}>{flight.origin}</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{formatDate(flight.departureUTC, flight.departureTZ)}</div>
          </div>
          <div style={{ flex: 1, textAlign: 'center' }}>
            <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{flightDuration(flight.departureUTC, flight.arrivalUTC)}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', margin: '6px 0' }}>
              <div style={{ flex: 1, height: '1px', background: 'rgba(201,168,76,0.3)' }} />
              <span style={{ color: 'var(--gold)' }}>✈</span>
              <div style={{ flex: 1, height: '1px', background: 'rgba(201,168,76,0.3)' }} />
            </div>
            <div style={{ color: 'var(--muted)', fontSize: '0.72rem' }}>{flight.aircraft}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div className="font-display" style={{ fontSize: '2.5rem', lineHeight: 1 }}>
              {formatTime(flight.arrivalUTC, flight.arrivalTZ)}
            </div>
            <div style={{ color: 'var(--gold)', fontSize: '0.85rem', fontWeight: 500 }}>{flight.destination}</div>
            <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{formatDate(flight.arrivalUTC, flight.arrivalTZ)}</div>
          </div>
        </div>

        <div style={{ marginTop: '1.25rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(201,168,76,0.15)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Fare per person</span>
          <span className="font-display" style={{ fontSize: '2rem', color: 'var(--gold)' }}>NZ${flight.price}</span>
        </div>
      </div>

      {/* Booking form */}
      {isFull ? (
        <div style={{ textAlign: 'center', padding: '2rem', background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '12px' }}>
          <p style={{ color: 'var(--danger)', marginBottom: '1rem' }}>This flight is fully booked.</p>
          <Link href="/search" className="btn-secondary" style={{ textDecoration: 'none' }}>Find Another Flight</Link>
        </div>
      ) : (
        <div className="card" style={{ padding: '1.5rem' }}>
          <h3 style={{ fontWeight: 600, marginBottom: '1.25rem' }}>Passenger Details</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <label style={{ display: 'block', color: 'var(--muted)', fontSize: '0.8rem', marginBottom: '6px' }}>FULL NAME</label>
              <input
                className="input-field"
                type="text"
                placeholder="e.g. Jane Smith"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
            <div>
              <label style={{ display: 'block', color: 'var(--muted)', fontSize: '0.8rem', marginBottom: '6px' }}>EMAIL ADDRESS</label>
              <input
                className="input-field"
                type="email"
                placeholder="e.g. jane@example.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <p style={{ color: 'var(--muted)', fontSize: '0.78rem', marginTop: '4px' }}>
                Used to retrieve your bookings later.
              </p>
            </div>
          </div>

          {error && (
            <div style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: '8px', padding: '10px 14px', marginTop: '1rem', color: 'var(--danger)', fontSize: '0.875rem' }}>
              {error}
            </div>
          )}

          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <button className="btn-primary" onClick={handleBook} disabled={submitting}>
              {submitting ? 'Processing…' : `Confirm Booking · NZ$${flight.price}`}
            </button>
            <p style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>No login required. We'll confirm instantly.</p>
          </div>
        </div>
      )}
    </div>
  );
}
