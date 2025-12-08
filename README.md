# RentShare Demo

Simple static demo showing property rentals and room-sharing listings. Built with vanilla HTML, CSS, and JavaScript. Includes a serverless contact form.

## Features

- Homepage with search form (location, price range, property type)
- Rentals page with property listings
- Room-sharing page with room listings
- Details page with full listing info, amenities, and contact form
- Client-side filtering and routing
- Responsive mobile-first design
- Serverless contact form with spam protection

## Project Structure

```
task-manager-app
├── src
│   ├── css
│   │   └── styles.css          # RentShare styles
│   ├── js
│   │   ├── data.js             # Sample listings
│   │   └── script.js           # Client-side logic
│   ├── index.html              # Homepage
│   ├── rentals.html            # Rentals page
│   ├── rooms.html              # Room-sharing page
│   └── details.html            # Details & contact form
├── netlify
│   └── functions
│       └── sendContact.js       # Serverless function
├── package.json
├── netlify.toml
└── README.md
```

## Getting Started

Local dev with serverless functions (Netlify):

Prerequisites:
- Node.js and npm
- Netlify CLI (will be installed by `npm install`)

Run locally:

```powershell
npm install
npm run dev
```

Open http://localhost:8888 in your browser.

## Contact Form

The contact form on `details.html` posts to a Netlify serverless function at `/.netlify/functions/sendContact`.

Features:
- Server-side validation
- Honeypot spam protection
- In-memory rate limiting (demo-only)
- Optional SendGrid email integration

To enable email sending, set these environment variables on Netlify:
- `SENDGRID_API_KEY` — your SendGrid API key
- `SENDER_EMAIL` — sender email address
- `RECEIVER_EMAIL` — recipient email address (optional; defaults to SENDER_EMAIL)

## Deploy to Netlify

See [DEPLOY.md](DEPLOY.md) for full instructions.

**Quick steps:**
1. Push repo to GitHub
2. Connect to Netlify (auto-deploy on push)
3. (Optional) Set SendGrid env vars in Netlify dashboard
4. Visit your live URL