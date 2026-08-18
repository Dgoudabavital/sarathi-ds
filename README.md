# New Sarathi Motor Driving Training School — Website

Full-stack website: **frontend + backend + database**, all in `server.js`
(one file), plus `package.json` for the single dependency.

## Features
- Modern animated hero, sticky navbar, mobile-responsive design
- Services, Two Wheeler / Four Wheeler course sections
- Enrollment form + Contact form → saved to a real backend
- WhatsApp & Call floating action buttons (uses your poster's numbers)
- Quick-enroll popup modal
- `/admin` dashboard to view every enrollment & message submitted
- JSON-file "database" (`database.json`, auto-created) — swappable later
  for SQLite/MySQL/MongoDB without touching the routes

## Run it (VS Code)
```bash
npm install
npm start
```
Then open:
- Website: http://localhost:3000
- Admin dashboard: http://localhost:3000/admin?key=sarathi123

⚠️ Change `ADMIN_KEY` at the top of `server.js` before deploying live.

## Customize
Edit the `SCHOOL` object near the top of `server.js` to update phone
numbers, address, services, courses, or highlights — the whole site
updates automatically since the HTML is generated from that data.

## Upgrading the database
The `readDB()` / `writeDB()` functions are the only place that touch
storage. Every route calls only those two functions, so swapping the
JSON file for SQLite, PostgreSQL, or MongoDB later just means
rewriting those two functions — no route code needs to change.

## Deploying
Works on any Node host (Render, Railway, Vercel serverless adapter,
a VPS, etc.). Just run `npm install && npm start`, or `node server.js`.
