import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Flight from '@/models/Flight';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await connectDB();
    const { id } = await params;
    const flight = await Flight.findById(id);
    if (!flight) return NextResponse.json({ error: 'Not found' }, { status: 404 });
    return NextResponse.json(flight);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
