import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Booking from '@/models/Booking';
import Flight from '@/models/Flight';

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ ref: string }> }
) {
  try {
    await connectDB();
    const { ref } = await params;
    const booking = await Booking.findOne({ bookingRef: ref, cancelled: false });
    if (!booking) return NextResponse.json({ error: 'Booking not found' }, { status: 404 });

    booking.cancelled = true;
    await booking.save();
    await Flight.findByIdAndUpdate(booking.flightId, { $inc: { bookedSeats: -1 } });

    return NextResponse.json({ message: 'Booking cancelled' });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ ref: string }> }
) {
  try {
    await connectDB();
    const { ref } = await params;
    const booking = await Booking.findOne({ bookingRef: ref });
    if (!booking) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(booking);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
