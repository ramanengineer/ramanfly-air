import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Flight from '@/models/Flight';

export async function GET(req: NextRequest) {
  try {
    await connectDB();
    const { searchParams } = new URL(req.url);
    const origin = searchParams.get('origin');
    const destination = searchParams.get('destination');
    const date = searchParams.get('date'); // YYYY-MM-DD in local NZ time

    const query: Record<string, unknown> = {};

    if (origin) query.origin = origin.toUpperCase();
    if (destination) query.destination = destination.toUpperCase();

    if (date) {
      // Search within that calendar day NZ time (UTC+12)
      const dayStart = new Date(`${date}T00:00:00+12:00`);
      const dayEnd = new Date(`${date}T23:59:59+12:00`);
      query.departureUTC = { $gte: dayStart, $lte: dayEnd };
    } else {
      // Default: only show to future flights
      query.departureUTC = { $gte: new Date() };
    }

    const flights = await Flight.find(query).sort({ departureUTC: 1 }).limit(100);
    return NextResponse.json(flights);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to fetch flights' }, { status: 500 });
  }
}
