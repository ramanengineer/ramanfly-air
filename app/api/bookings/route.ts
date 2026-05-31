import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Flight from '@/models/Flight';
import Booking from '@/models/Booking';
import mongoose from 'mongoose';

function generateRef(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let ref = 'DF';
  for (let i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
  return ref;
}

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const body = await req.json();
    const { flightId, passengerName, passengerEmail } = body;

    if (!flightId || !passengerName || !passengerEmail) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const session = await mongoose.startSession();
    let booking;

    await session.withTransaction(async () => {
      const flight = await Flight.findById(flightId).session(session);
      if (!flight) throw new Error('Flight not found');
      if (flight.bookedSeats >= flight.capacity) throw new Error('Flight is full');

      let bookingRef = generateRef();
      let exists = await Booking.findOne({ bookingRef });
      while (exists) {
        bookingRef = generateRef();
        exists = await Booking.findOne({ bookingRef });
      }

      const [newBooking] = await Booking.create([{
        bookingRef,
        flightId: flight._id,
        flightNumber: flight.flightNumber,
        passengerName,
        passengerEmail: passengerEmail.toLowerCase(),
        origin: flight.origin,
        originName: flight.originName,
        destination: flight.destination,
        destinationName: flight.destinationName,
        departureUTC: flight.departureUTC,
        arrivalUTC: flight.arrivalUTC,
        departureTZ: flight.departureTZ,
        arrivalTZ: flight.arrivalTZ,
        aircraft: flight.aircraft,
        price: flight.price,
        cancelled: false,
      }], { session });

      await Flight.findByIdAndUpdate(flightId, { $inc: { bookedSeats: 1 } }, { session });
      booking = newBooking;
    });

    session.endSession();
    return NextResponse.json(booking, { status: 201 });
  } catch (error: unknown) {
    const msg = error instanceof Error ? error.message : 'Booking failed';
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const email = searchParams.get('email');
    if (!email) return NextResponse.json({ error: 'Email required' }, { status: 400 });

    const bookings = await Booking.find({
      passengerEmail: email.toLowerCase(),
      cancelled: false,
    }).sort({ departureUTC: 1 });

    return NextResponse.json(bookings);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
