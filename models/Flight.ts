import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IFlight extends Document {
  flightNumber: string;
  origin: string;
  originName: string;
  destination: string;
  destinationName: string;
  departureUTC: Date;
  arrivalUTC: Date;
  departureTZ: string;
  arrivalTZ: string;
  aircraft: string;
  capacity: number;
  price: number;
  bookedSeats: number;
}

const FlightSchema = new Schema<IFlight>({
  flightNumber: { type: String, required: true },
  origin: { type: String, required: true },
  originName: { type: String, required: true },
  destination: { type: String, required: true },
  destinationName: { type: String, required: true },
  departureUTC: { type: Date, required: true },
  arrivalUTC: { type: Date, required: true },
  departureTZ: { type: String, required: true },
  arrivalTZ: { type: String, required: true },
  aircraft: { type: String, required: true },
  capacity: { type: Number, required: true },
  price: { type: Number, required: true },
  bookedSeats: { type: Number, default: 0 },
});

const Flight: Model<IFlight> =
  mongoose.models.Flight || mongoose.model<IFlight>('Flight', FlightSchema);

export default Flight;
