import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Flight from '@/models/Flight';
import { generateFlights } from '@/lib/schedule';

export async function POST() {
  try {
    await connectDB();
    await Flight.deleteMany({});
    const flights = generateFlights(10);
    await Flight.insertMany(flights);
    return NextResponse.json({ message: `Seeded ${flights.length} flights` });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Seed failed' }, { status: 500 });
  }
}

export async function GET() {
  return POST();
}
