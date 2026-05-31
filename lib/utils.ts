export const AIRPORTS: Record<string, { name: string; city: string; tz: string }> = {
  NZNE: { name: 'Dairy Flat', city: 'Albany, Auckland', tz: 'Pacific/Auckland' },
  YSSY: { name: 'Sydney Airport', city: 'Sydney, NSW', tz: 'Australia/Sydney' },
  NZRO: { name: 'Rotorua Airport', city: 'Rotorua', tz: 'Pacific/Auckland' },
  NZCI: { name: 'Tuuta Airport', city: 'Chatham Islands', tz: 'Pacific/Chatham' },
  NZGB: { name: 'Claris Airport', city: 'Great Barrier Island', tz: 'Pacific/Auckland' },
  NZTL: { name: 'Lake Tekapo Aerodrome', city: 'Lake Tekapo', tz: 'Pacific/Auckland' },
};

export const AIRCRAFT_INFO: Record<string, { emoji: string; desc: string }> = {
  'SyberJet SJ30i': { emoji: '✈️', desc: 'Ultra-long range light jet · 6 seats' },
  'Cirrus SF50': { emoji: '🛩️', desc: 'Personal jet · 4 seats' },
  'HondaJet Elite': { emoji: '🛫', desc: 'Light business jet · 5 seats' },
};

export function formatLocalTime(utcDate: string | Date, tz: string): string {
  return new Date(utcDate).toLocaleString('en-NZ', {
    timeZone: tz,
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function formatTime(utcDate: string | Date, tz: string): string {
  return new Date(utcDate).toLocaleString('en-NZ', {
    timeZone: tz,
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
}

export function formatDate(utcDate: string | Date, tz: string): string {
  return new Date(utcDate).toLocaleString('en-NZ', {
    timeZone: tz,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function formatShortDate(utcDate: string | Date, tz: string): string {
  return new Date(utcDate).toLocaleString('en-NZ', {
    timeZone: tz,
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function flightDuration(dep: string | Date, arr: string | Date): string {
  const diff = new Date(arr).getTime() - new Date(dep).getTime();
  const h = Math.floor(diff / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  return `${h}h ${m}m`;
}

export function seatsLabel(capacity: number, booked: number): { text: string; cls: string } {
  const avail = capacity - booked;
  if (avail === 0) return { text: 'Full', cls: 'badge-seats full' };
  if (avail <= 1) return { text: `${avail} seat left`, cls: 'badge-seats few' };
  return { text: `${avail} seats available`, cls: 'badge-seats' };
}
