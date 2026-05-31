export const AIRPORTS: Record<string, { name: string; tz: string; offsetMin: number }> = {
  NZNE: { name: 'Dairy Flat', tz: 'Pacific/Auckland', offsetMin: 720 },
  YSSY: { name: 'Sydney', tz: 'Australia/Sydney', offsetMin: 600 },
  NZRO: { name: 'Rotorua', tz: 'Pacific/Auckland', offsetMin: 720 },
  NZCI: { name: 'Chatham Islands (Tuuta)', tz: 'Pacific/Chatham', offsetMin: 765 },
  NZGB: { name: 'Great Barrier Island (Claris)', tz: 'Pacific/Auckland', offsetMin: 720 },
  NZTL: { name: 'Lake Tekapo', tz: 'Pacific/Auckland', offsetMin: 720 },
};

function localToUTC(dateStr: string, timeStr: string, offsetMin: number): Date {
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hour, min] = timeStr.split(':').map(Number);
  const localMs = Date.UTC(year, month - 1, day, hour, min);
  return new Date(localMs - offsetMin * 60 * 1000);
}

interface ScheduledFlight {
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

export function generateFlights(weeksAhead = 8): ScheduledFlight[] {
  const flights: ScheduledFlight[] = [];
  const now = new Date();
  const startDate = new Date(now);
  startDate.setUTCHours(0, 0, 0, 0);
  const dayOfWeek = startDate.getUTCDay(); 
  const daysToMonday = dayOfWeek === 0 ? 1 : (8 - dayOfWeek) % 7 || 7;
  startDate.setUTCDate(startDate.getUTCDate() - (dayOfWeek === 1 ? 0 : dayOfWeek === 0 ? 6 : dayOfWeek - 1));

  const NZ = AIRPORTS.NZNE.offsetMin;
  const SY = AIRPORTS.YSSY.offsetMin;
  const CH = AIRPORTS.NZCI.offsetMin;

  for (let week = 0; week < weeksAhead; week++) {
    const weekStart = new Date(startDate);
    weekStart.setUTCDate(startDate.getUTCDate() + week * 7);

    const dateStr = (dayOffset: number) => {
      const d = new Date(weekStart);
      d.setUTCDate(weekStart.getUTCDate() + dayOffset);
      return d.toISOString().split('T')[0];
    };

    {
      const dep = localToUTC(dateStr(4), '10:00', NZ);
      const arr = localToUTC(dateStr(4), '15:30', SY);
      flights.push({
        flightNumber: `DF101`,
        origin: 'NZNE', originName: 'Dairy Flat',
        destination: 'YSSY', destinationName: 'Sydney',
        departureUTC: dep, arrivalUTC: arr,
        departureTZ: 'Pacific/Auckland', arrivalTZ: 'Australia/Sydney',
        aircraft: 'SyberJet SJ30i', capacity: 6, price: 1200, bookedSeats: 0,
      });
    }
    {
      const dep = localToUTC(dateStr(6), '14:00', SY);
      const arr = localToUTC(dateStr(6), '17:30', NZ);
      flights.push({
        flightNumber: `DF102`,
        origin: 'YSSY', originName: 'Sydney',
        destination: 'NZNE', destinationName: 'Dairy Flat',
        departureUTC: dep, arrivalUTC: arr,
        departureTZ: 'Australia/Sydney', arrivalTZ: 'Pacific/Auckland',
        aircraft: 'SyberJet SJ30i', capacity: 6, price: 1200, bookedSeats: 0,
      });
    }

    for (let d = 0; d < 5; d++) {
      {
        const dep = localToUTC(dateStr(d), '07:00', NZ);
        const arr = localToUTC(dateStr(d), '08:00', NZ);
        flights.push({
          flightNumber: `DF201`,
          origin: 'NZNE', originName: 'Dairy Flat',
          destination: 'NZRO', destinationName: 'Rotorua',
          departureUTC: dep, arrivalUTC: arr,
          departureTZ: 'Pacific/Auckland', arrivalTZ: 'Pacific/Auckland',
          aircraft: 'Cirrus SF50', capacity: 4, price: 180, bookedSeats: 0,
        });
      }
      {
        const dep = localToUTC(dateStr(d), '09:00', NZ);
        const arr = localToUTC(dateStr(d), '10:00', NZ);
        flights.push({
          flightNumber: `DF202`,
          origin: 'NZRO', originName: 'Rotorua',
          destination: 'NZNE', destinationName: 'Dairy Flat',
          departureUTC: dep, arrivalUTC: arr,
          departureTZ: 'Pacific/Auckland', arrivalTZ: 'Pacific/Auckland',
          aircraft: 'Cirrus SF50', capacity: 4, price: 180, bookedSeats: 0,
        });
      }
      {
        const dep = localToUTC(dateStr(d), '16:30', NZ);
        const arr = localToUTC(dateStr(d), '17:30', NZ);
        flights.push({
          flightNumber: `DF203`,
          origin: 'NZNE', originName: 'Dairy Flat',
          destination: 'NZRO', destinationName: 'Rotorua',
          departureUTC: dep, arrivalUTC: arr,
          departureTZ: 'Pacific/Auckland', arrivalTZ: 'Pacific/Auckland',
          aircraft: 'Cirrus SF50', capacity: 4, price: 180, bookedSeats: 0,
        });
      }
      {
        const dep = localToUTC(dateStr(d), '19:00', NZ);
        const arr = localToUTC(dateStr(d), '20:00', NZ);
        flights.push({
          flightNumber: `DF204`,
          origin: 'NZRO', originName: 'Rotorua',
          destination: 'NZNE', destinationName: 'Dairy Flat',
          departureUTC: dep, arrivalUTC: arr,
          departureTZ: 'Pacific/Auckland', arrivalTZ: 'Pacific/Auckland',
          aircraft: 'Cirrus SF50', capacity: 4, price: 180, bookedSeats: 0,
        });
      }
    }

    for (const d of [0, 2, 4]) {
      const dep = localToUTC(dateStr(d), '09:00', NZ);
      const arr = localToUTC(dateStr(d), '10:00', NZ);
      flights.push({
        flightNumber: `DF301`,
        origin: 'NZNE', originName: 'Dairy Flat',
        destination: 'NZGB', destinationName: 'Great Barrier Island',
        departureUTC: dep, arrivalUTC: arr,
        departureTZ: 'Pacific/Auckland', arrivalTZ: 'Pacific/Auckland',
        aircraft: 'Cirrus SF50', capacity: 4, price: 220, bookedSeats: 0,
      });
    }
    for (const d of [1, 3, 5]) {
      const dep = localToUTC(dateStr(d), '09:00', NZ);
      const arr = localToUTC(dateStr(d), '10:00', NZ);
      flights.push({
        flightNumber: `DF302`,
        origin: 'NZGB', originName: 'Great Barrier Island',
        destination: 'NZNE', destinationName: 'Dairy Flat',
        departureUTC: dep, arrivalUTC: arr,
        departureTZ: 'Pacific/Auckland', arrivalTZ: 'Pacific/Auckland',
        aircraft: 'Cirrus SF50', capacity: 4, price: 220, bookedSeats: 0,
      });
    }
    for (const d of [1, 4]) {
      const dep = localToUTC(dateStr(d), '08:00', NZ);
      const arr = localToUTC(dateStr(d), '10:45', CH);
      flights.push({
        flightNumber: `DF401`,
        origin: 'NZNE', originName: 'Dairy Flat',
        destination: 'NZCI', destinationName: 'Chatham Islands',
        departureUTC: dep, arrivalUTC: arr,
        departureTZ: 'Pacific/Auckland', arrivalTZ: 'Pacific/Chatham',
        aircraft: 'HondaJet Elite', capacity: 5, price: 650, bookedSeats: 0,
      });
    }
    for (const d of [2, 5]) {
      const dep = localToUTC(dateStr(d), '10:00', CH);
      const arr = localToUTC(dateStr(d), '11:45', NZ);
      flights.push({
        flightNumber: `DF402`,
        origin: 'NZCI', originName: 'Chatham Islands',
        destination: 'NZNE', destinationName: 'Dairy Flat',
        departureUTC: dep, arrivalUTC: arr,
        departureTZ: 'Pacific/Chatham', arrivalTZ: 'Pacific/Auckland',
        aircraft: 'HondaJet Elite', capacity: 5, price: 650, bookedSeats: 0,
      });
    }

    {
      const dep = localToUTC(dateStr(0), '09:00', NZ);
      const arr = localToUTC(dateStr(0), '11:00', NZ);
      flights.push({
        flightNumber: `DF501`,
        origin: 'NZNE', originName: 'Dairy Flat',
        destination: 'NZTL', destinationName: 'Lake Tekapo',
        departureUTC: dep, arrivalUTC: arr,
        departureTZ: 'Pacific/Auckland', arrivalTZ: 'Pacific/Auckland',
        aircraft: 'HondaJet Elite', capacity: 5, price: 480, bookedSeats: 0,
      });
    }
    {
      const dep = localToUTC(dateStr(1), '09:00', NZ);
      const arr = localToUTC(dateStr(1), '11:00', NZ);
      flights.push({
        flightNumber: `DF502`,
        origin: 'NZTL', originName: 'Lake Tekapo',
        destination: 'NZNE', destinationName: 'Dairy Flat',
        departureUTC: dep, arrivalUTC: arr,
        departureTZ: 'Pacific/Auckland', arrivalTZ: 'Pacific/Auckland',
        aircraft: 'HondaJet Elite', capacity: 5, price: 480, bookedSeats: 0,
      });
    }
  }

  return flights;
}
