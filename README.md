# DairyFlat Air — Online Booking System

159.352 Assignment 2 — Next.js + MongoDB Atlas + Vercel

## Features
- Landing page with route overview and fleet info
- Search flights by origin, destination, and date (NZ timezone aware)
- Book a flight with instant confirmation + boarding pass invoice
- View all bookings by email address
- Cancel a booking
- Unique booking reference (e.g. `DFAB1234`)
- Timezone display: NZ (GMT+12), Chatham Islands (GMT+12:45), Sydney (GMT+10)
- 10-week rolling schedule seeded in MongoDB

## Local Development

```bash
npm install
npm run dev
```

Open http://localhost:3000

**Seed the database** (first time only):
Visit: http://localhost:3000/api/seed

## Environment Variables

`.env.local` is included for local dev. For Vercel, add:
```
MONGODB_URI=mongodb+srv://ramanprasadeth_db_user:sxq5SHxGqA8Fl3Sy@cluster0.uzhyxdd.mongodb.net/airline?appName=Cluster0
```

## Deploy to Vercel

1. Push this repo to GitHub
2. Go to vercel.com → New Project → import your GitHub repo
3. Add MONGODB_URI as an Environment Variable in project settings
4. Deploy — Vercel auto-detects Next.js
5. After deploy: visit `https://your-app.vercel.app/api/seed` to seed the DB

## Routes

| Flight | Route | Schedule | Aircraft | Seats | Price |
|--------|-------|----------|----------|-------|-------|
| DF101/102 | Dairy Flat ↔ Sydney | Fri/Sun | SyberJet SJ30i | 6 | NZ$1200 |
| DF201–204 | Dairy Flat ↔ Rotorua | Mon–Fri 2x | Cirrus SF50 | 4 | NZ$180 |
| DF301/302 | Dairy Flat ↔ Great Barrier Is. | MWF / TThSat | Cirrus SF50 | 4 | NZ$220 |
| DF401/402 | Dairy Flat ↔ Chatham Islands | Tue,Fri / Wed,Sat | HondaJet Elite | 5 | NZ$650 |
| DF501/502 | Dairy Flat ↔ Lake Tekapo | Mon / Tue | HondaJet Elite | 5 | NZ$480 |
