# New Sarathi Motor Driving Training School — Website (v3)

Professional, trilingual (English / ಕನ್ನಡ / हिंदी) full-stack website.

## Folder structure
```
sarathi-driving-school/
├── server.js              ← backend + page generation (run this)
├── package.json
├── database.json          ← auto-created on first form submission
└── public/
    ├── css/style.css       ← all styling
    ├── js/main.js          ← language switcher, slideshow, forms, nav, scroll reveal
    └── images/
        ├── logo.png            ← your school logo, cropped from the poster
        ├── owner-ramesh.jpg
        ├── slide1-instruction.jpg
        ├── slide2-classroom.jpg
        └── slide3-license.jpg
```
**Keep this exact folder structure** — the site loads `/css/style.css`,
`/js/main.js`, and `/images/...` from the `public` folder automatically.

## What's new in v3
- **Real logo** — the circular badge from your poster now appears in the
  navbar and as the browser tab icon (favicon)
- **3 languages** — English / ಕನ್ನಡ / हिंदी. An **EN | ಕನ್ನಡ | हिंदी**
  switcher sits in the navbar; the visitor's choice is remembered on
  their device. Everything major (nav, hero, services, RTO list,
  courses, instructor section, form labels, footer) is translated —
  student review quotes stay in their original English.
- **RTO Services section** — a new section right under Services
  listing everything the school helps with at the RTO: LLR, DL
  renewal, duplicate licence, address/name correction, vehicle class
  addition, driving test slot booking, senior citizen renewal, medical
  certificate, RC transfer, RC address change, NOC, fitness
  certificate, fancy number booking, and more.
- **Working hours** are now a single, clearly-commented block near the
  top of `server.js` (see `SCHOOL.hours`) — change the open/close
  time or days any time in seconds, no design edits needed. Currently
  set to **7:00 AM – 6:00 PM**.
- **"Government Approved Training" badge removed** from the hero.
- **Owner bio** no longer states a specific number of students —
  it now just says "many students."
- **Animations** — staggered hero text entrance, a slow Ken Burns
  effect on the hero photos, card hover lift/tilt, a button shine
  sweep, a pulsing ring on the floating Call/WhatsApp buttons, and
  scroll-reveal on every section.

Everything else — layout, sections, forms, map, admin dashboard — is
unchanged from the previous version.

## Run it (VS Code)
1. Make sure the folder structure above is exactly as shown (the
   `public` folder must sit next to `server.js`)
2. Open the project **folder** (not a single file) in VS Code
3. Terminal → New Terminal, then:
```bash
npm install
npm start
```
4. Open **http://localhost:3000**
5. Admin dashboard (view enquiries): **http://localhost:3000/admin?key=sarathi123**

⚠️ Change `ADMIN_KEY` at the top of `server.js` before deploying live.

## Customize
- Text/contact info/owner bio/working hours → edit the `SCHOOL` object
  near the top of `server.js`
- Services / RTO services list → edit the `SERVICES` and
  `RTO_SERVICES` arrays in `server.js`
- Colors/fonts → edit the `:root` variables at the top of
  `public/css/style.css`
- Replace any photo, including the logo → drop a new image into
  `public/images/` with the same filename

## Note on the Kannada & Hindi translations
The Kannada and Hindi copy was machine-assisted. It's understandable,
but I'd recommend having a native speaker of each language do a quick
review pass before this goes live for customers, just to make sure
the phrasing feels natural.

## Upgrading the database later
`readDB()` / `writeDB()` in `server.js` are the only functions that
touch storage — swap those out for SQLite/MySQL/MongoDB later without
touching any route logic.
