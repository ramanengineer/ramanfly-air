import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IBooking extends Document {
  bookingRef: string;
  flightId: mongoose.Types.ObjectId;
  flightNumber: string;
  passengerName: string;
  passengerEmail: string;
  origin: string;
  originName: string;
  destination: string;
  destinationName: string;
  departureUTC: Date;
  arrivalUTC: Date;
  departureTZ: string;
  arrivalTZ: string;
  aircraft: string;
  price: number;
  bookedAt: Date;
  cancelled: boolean;
}

const BookingSchema = new Schema<IBooking>({
  bookingRef: { type: String, required: true, unique: true },
  flightId: { type: Schema.Types.ObjectId, ref: 'Flight', required: true },
  flightNumber: { type: String, required: true },
  passengerName: { type: String, required: true },
  passengerEmail: { type: String, required: true },
  origin: { type: String, required: true },
  originName: { type: String, required: true },
  destination: { type: String, required: true },
  destinationName: { type: String, required: true },
  departureUTC: { type: Date, required: true },
  arrivalUTC: { type: Date, required: true },
  departureTZ: { type: String, required: true },
  arrivalTZ: { type: String, required: true },
  aircraft: { type: String, required: true },
  price: { type: Number, required: true },
  bookedAt: { type: Date, default: Date.now },
  cancelled: { type: Boolean, default: false },
});

const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;
