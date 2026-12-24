# Hafsa International Travels Link — Frontend Starter

A simple frontend-only React + Vite website inspired by the supplied dark-green travel-agency reference. There is **no backend, database, Express server, or API** in this version. Website text, services, destinations, contact details, hero slides and the demo login are handled in the frontend.

## 1. Requirements

- Node.js 20.19+ (or a current supported Node.js release)
- npm
- VS Code (recommended)

## 2. Install and run

Open a terminal in the project root and run:

```bash
npm run install:client
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

To create a production build:

```bash
npm run build
```

The output will be in `client/dist/`.

## 3. Business information

Edit `client/src/data/siteData.js` to change:

- Business name
- Email: `hafsatravelsbd@gmail.com`
- Phone / WhatsApp: `+8801851926823`
- WhatsApp number used by all enquiry buttons
- Demo login credentials

Services and destinations are currently hardcoded in `client/src/pages/Home.jsx`; hero slide content is in `client/src/components/HeroSlider.jsx`. All enquiry and Learn More buttons open WhatsApp with a pre-filled message.

## 4. Frontend-only login limitation

The login is **for demonstration and UI purposes only**. The default demo credentials are:

- Email: `admin@example.com`
- Password: `ChangeMe123!`

Change them in `client/src/data/siteData.js`. Login state is kept in the current browser tab using `sessionStorage`; passwords are not saved. Because the expected credentials are shipped to every visitor in frontend JavaScript, anyone can inspect them. This cannot provide real authentication or protect private pages/data. Do not use this for real customer accounts, bookings, payment details, or confidential information. A real login system requires a backend or an authentication provider.

## 5. Suggested project structure

```text
hafsa-travels-frontend/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── data/
│   │   ├── lib/
│   │   └── pages/
│   └── package.json
├── package.json
├── README.md
└── PROMPTS.md
```

## 6. Deployment

**Recommended: Vercel**

This is a Vite single-page React app. Import `Taoshif1/hafsa-international` into Vercel and use:

- Root Directory: `client`
- Framework Preset: `Vite`
- Install Command: `npm install`
- Build Command: `npm run build`
- Output Directory: `dist`
- Production Branch: `main`

The `client/vercel.json` file includes the SPA rewrite required for direct visits to `/login` and `/account`.

**Netlify alternative:** set the Base directory to `client`, Build command to `npm run build`, and Publish directory to `dist`. The `client/public/_redirects` file provides the SPA fallback.

After the first deployment succeeds, add the HostSeba domain in the hosting dashboard and follow the exact DNS records it provides. Do not change nameservers or DNS records in advance.

## 7. Before launch

Replace sample photos with approved/licensed company images, confirm all business copy with the owner, add the official logo and actual social links if supplied, test every WhatsApp button, and remove or clearly disable the demo login before collecting real customer information.
