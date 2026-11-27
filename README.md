# 💍 Wedding Invitation App

A beautiful, bilingual (Hindi + English) digital wedding invitation web app built with **Next.js 16**, featuring guest RSVP, host dashboard, and Google Maps integration.

---

## ✨ Features

- 🎨 **Elegant UI** — Dark maroon & gold theme with smooth animations
- 🌐 **Bilingual** — Hindi & English support with live language toggle
- 💌 **Guest RSVP** — Public RSVP form with unique Guest ID generation
- 🔐 **Host Dashboard** — Clerk-authenticated admin panel (host-only access)
- 📍 **Live Locations** — Google Maps links for Groom's Residence & Banquet Hall
- 📅 **Event Pages** — Detailed pages for Dhanbatti, Matkor & Wedding ceremony
- 📊 **RSVP Export** — Download guest list as CSV from dashboard
- 🎵 **Ambient Music** — Optional background wedding music

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16.4 (App Router) |
| Auth | Clerk |
| Database | MongoDB Atlas |
| Styling | Tailwind CSS 4 |
| Animations | Framer Motion |
| Language | TypeScript |

---

## 🚀 Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/raahuldaksh/wedding-invitaion-app.git
cd wedding-invitaion-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the root:

```env
MONGODB_URI=your_mongodb_connection_string
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/client/sign-in
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/client/dashboard
HOST_EMAIL=your_host_email@example.com
```

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) 🎉

---

## 📁 Project Structure

```
├── app/
│   ├── api/          # Serverless API routes
│   ├── client/       # Host dashboard & sign-in
│   ├── events/       # Individual event pages
│   ├── venues/       # Venue details
│   └── family/       # Family introduction page
├── components/       # Reusable UI components
├── content/          # Wedding data (names, dates, locations)
├── lib/              # Server utilities & DB connection
└── docs/             # Project documentation
```

---

## 🌍 Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/raahuldaksh/wedding-invitaion-app)

1. Push to GitHub
2. Import on [Vercel](https://vercel.com)
3. Add all environment variables
4. Deploy ✅

---

## 📍 Wedding Locations

| Location | Address |
|---|---|
| 🏠 Groom's Residence | Navneet Nagar Colony, Kamaldah Path, Mehdiganj, Patna – 800007 |
| 🎊 Venue | Sangeeta Banquet Hall, Near Deepnagar Mor, Patna City, Bihar |

---

## 📄 License

Private project — All rights reserved.
