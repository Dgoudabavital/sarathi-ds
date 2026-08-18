# New Sarathi Motor Driving Training School — Website (v2)

Professional, bilingual (Kannada + English) full-stack website.

## Folder structure
```
sarathi-driving-school/
├── server.js              ← backend + page generation (run this)
├── package.json
├── database.json          ← auto-created on first form submission
└── public/
    ├── css/style.css       ← all styling
    ├── js/main.js          ← slideshow, forms, nav, scroll reveal
    └── images/
        ├── owner-ramesh.jpg
        ├── slide1-instruction.jpg
        ├── slide2-classroom.jpg
        └── slide3-license.jpg
```
**Keep this exact folder structure** — the site loads `/css/style.css`,
`/js/main.js`, and `/images/...` from the `public` folder automatically.

## What's new in v2
- **Homepage/hero** now shows only the school name + location, with a
  full-screen background slideshow of your 3 uploaded photos
- **Bilingual** — Kannada + English side by side throughout
- **Owner section** — Ramesh's photo styled as a driving-licence style
  ID card, with 15+ years experience, role, and languages
- **Live Google Map** — embedded directly with your exact address, plus
  a "Get Directions" button
- **More professional visual design** — licence-category cards, muted
  navy/gold/ivory palette, serif + Kannada display type, restrained
  motion (no busy poster-style clutter)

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
- Text/contact info/owner bio → edit the `SCHOOL` object near the top
  of `server.js`
- Colors/fonts → edit the `:root` variables at the top of
  `public/css/style.css`
- Replace any photo → drop a new image into `public/images/` with the
  same filename

## Note on the Kannada translations
The Kannada copy was machine-assisted. It's understandable, but I'd
recommend having a native Kannada speaker do a quick review pass
before this goes live for customers, just to make sure the phrasing
feels natural.

## Upgrading the database later
`readDB()` / `writeDB()` in `server.js` are the only functions that
touch storage — swap those out for SQLite/MySQL/MongoDB later without
touching any route logic.
