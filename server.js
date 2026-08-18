/**
 * =====================================================================
 *  NEW SARATHI MOTOR DRIVING TRAINING SCHOOL — FULL STACK WEBSITE (v3)
 * =====================================================================
 *  Backend: Express API + JSON file database (database.json, auto-created)
 *  Frontend: server-rendered HTML (this file) + /public/css, /public/js,
 *            /public/images (served as static files)
 *
 *  RUN:
 *      npm install
 *      npm start
 *      -> open http://localhost:3000
 *      -> admin dashboard: http://localhost:3000/admin?key=sarathi123
 *
 *  WHAT'S NEW IN v3:
 *   - Real school logo (from your poster) used in the navbar + favicon
 *   - Site works in 3 languages: English / ಕನ್ನಡ / हिंदी — switch with the
 *     EN | KN | HI buttons in the navbar (choice is remembered per visitor)
 *   - New "RTO Services" section under Services, listing everything the
 *     school can help with at the RTO (not just training)
 *   - Working hours are now one line to edit (see SCHOOL.hours below) —
 *     change it any time, no need to touch the design
 *   - "Government Approved Training" badge removed from the hero
 *   - Owner bio no longer claims a specific number of students
 *   - A few tasteful animations added (staggered hero entrance, card
 *     hover motion, animated section reveals, pulsing call/WhatsApp
 *     buttons, animated language switch)
 * =====================================================================
 */

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, "database.json");
const ADMIN_KEY = process.env.ADMIN_KEY || "sarathi123"; // change before going live

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

/* --------------------------------------------------------------------
   MINI "DATABASE" LAYER (JSON file based — swap readDB/writeDB for a
   real database later; every route only ever calls these two functions)
-------------------------------------------------------------------- */
function readDB() {
  if (!fs.existsSync(DB_FILE)) {
    const initial = { enrollments: [], contacts: [] };
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2));
    return initial;
  }
  return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
}
function writeDB(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

/* --------------------------------------------------------------------
   BUSINESS DATA — edit here to update the whole site
-------------------------------------------------------------------- */
const SCHOOL = {
  nameEn: "New Sarathi Motor Driving Training School",
  nameKn: "ನ್ಯೂ ಸಾರಥಿ ಮೋಟಾರ್ ಡ್ರೈವಿಂಗ್ ತರಬೇತಿ ಶಾಲೆ",
  nameHi: "न्यू सारथी मोटर ड्राइविंग ट्रेनिंग स्कूल",
  taglineKn: "ಸುರಕ್ಷಿತ ಚಾಲನೆ – ಸುರಕ್ಷಿತ ಜೀವನ",
  taglineEn: "Safe Driving — Safe Life",
  taglineHi: "सुरक्षित ड्राइविंग – सुरक्षित जीवन",
  cityLine: "Sindhanur, Raichur District, Karnataka",
  cityLineKn: "ಸಿಂಧನೂರು, ರಾಯಚೂರು ಜಿಲ್ಲೆ, ಕರ್ನಾಟಕ",
  cityLineHi: "सिंधनूर, रायचूर जिला, कर्नाटक",
  phones: ["9008213100", "8884801548", "6362219547"],
  whatsapp: "918884801548",
  address:
    "Near Kustagi Road, Kudalasangameshwara Talkies Life Side, Sindhanur, Raichur District - 584128",

  // ---- EDIT WORKING HOURS HERE — change any time, nothing else to touch ----
  hours: {
    days: "Mon – Sat",
    daysKn: "ಸೋಮ – ಶನಿ",
    daysHi: "सोम – शनि",
    open: "7:00 AM",
    close: "6:00 PM",
  },

  owner: {
    name: "Ramesh",
    nameKn: "ರಮೇಶ್",
    role: "Founder & Chief Instructor",
    roleKn: "ಸಂಸ್ಥಾಪಕ ಮತ್ತು ಮುಖ್ಯ ತರಬೇತುದಾರ",
    roleHi: "संस्थापक और मुख्य प्रशिक्षक",
    experience: "15+ Years",
    experienceKn: "೧೫+ ವರ್ಷ",
    experienceHi: "15+ वर्ष",
    languages: "Kannada, English",
    bioEn:
      "With over 15 years of hands-on training experience, Ramesh has personally guided many students across Sindhanur to become confident, responsible drivers — with a focus on real road safety, not just passing the test.",
    bioKn:
      "೧೫ ವರ್ಷಗಳಿಗೂ ಹೆಚ್ಚು ಅನುಭವ ಹೊಂದಿರುವ ರಮೇಶ್ ಅವರು ಸಿಂಧನೂರಿನ ಅನೇಕ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಆತ್ಮವಿಶ್ವಾಸದ ಮತ್ತು ಜವಾಬ್ದಾರಿಯುತ ಚಾಲಕರಾಗಲು ವೈಯಕ್ತಿಕವಾಗಿ ಮಾರ್ಗದರ್ಶನ ನೀಡಿದ್ದಾರೆ — ಕೇವಲ ಪರೀಕ್ಷೆ ಪಾಸಾಗುವುದಷ್ಟೇ ಅಲ್ಲ, ನಿಜವಾದ ರಸ್ತೆ ಸುರಕ್ಷತೆಯ ಮೇಲೆ ಗಮನ.",
    bioHi:
      "15 वर्षों से अधिक के व्यावहारिक प्रशिक्षण अनुभव के साथ, रमेश ने सिंधनूर के कई विद्यार्थियों को आत्मविश्वासी और ज़िम्मेदार चालक बनने के लिए व्यक्तिगत रूप से मार्गदर्शन दिया है — केवल परीक्षा पास करने पर नहीं, बल्कि असली सड़क सुरक्षा पर ध्यान केंद्रित करते हुए।",
  },
};

const MAP_QUERY = encodeURIComponent(SCHOOL.address);
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;
const HOURS_LINE_EN = `${SCHOOL.hours.days}, ${SCHOOL.hours.open} – ${SCHOOL.hours.close}`;
const HOURS_LINE_KN = `${SCHOOL.hours.daysKn}, ${SCHOOL.hours.open} – ${SCHOOL.hours.close}`;
const HOURS_LINE_HI = `${SCHOOL.hours.daysHi}, ${SCHOOL.hours.open} – ${SCHOOL.hours.close}`;

/* --------------------------------------------------------------------
   SMALL INLINE ICONS (kept as plain SVG strings — no external deps)
-------------------------------------------------------------------- */
const ICONS = {
  bike: `<svg viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="34" r="7"/><circle cx="38" cy="34" r="7"/><path d="M10 34l7-16h9l6 9h6"/><path d="M17 18l4-6h6"/><path d="M27 27l-3-9"/></svg>`,
  car: `<svg viewBox="0 0 48 48" fill="none" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 28l3-10a4 4 0 0 1 4-3h22a4 4 0 0 1 4 3l3 10"/><rect x="4" y="28" width="40" height="9" rx="3"/><circle cx="13" cy="37" r="3.4"/><circle cx="35" cy="37" r="3.4"/><path d="M12 18h24"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.198.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M12.004 2C6.477 2 2 6.477 2 12.004c0 1.984.578 3.83 1.575 5.386L2 22l4.75-1.55A9.94 9.94 0 0 0 12.004 22C17.53 22 22 17.53 22 12.004 22 6.477 17.53 2 12.004 2zm0 18.09a8.06 8.06 0 0 1-4.114-1.127l-.295-.176-2.816.92.925-2.744-.192-.283A8.06 8.06 0 1 1 20.06 12.004a8.07 8.07 0 0 1-8.056 8.086z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
};

/* --------------------------------------------------------------------
   3-LANGUAGE HELPER
   tri(en, kn, hi) renders three inline spans; only one is shown at a
   time (controlled by the EN / KN / HI switcher in the navbar — see
   /public/css/style.css and /public/js/main.js for the mechanism).
-------------------------------------------------------------------- */
function tri(en, kn, hi) {
  return `<span class="i18n i18n-en">${en}</span><span class="i18n i18n-kn kn">${kn}</span><span class="i18n i18n-hi hi">${hi}</span>`;
}

/* --------------------------------------------------------------------
   SERVICE + RTO DATA
-------------------------------------------------------------------- */
const SERVICES = [
  { code: "LLR", en: ["Learner's Licence", "Application & test guidance"], kn: ["ಕಲಿಕಾ ಪರವಾನಗಿ", "ಅರ್ಜಿ ಮತ್ತು ಪರೀಕ್ಷಾ ಮಾರ್ಗದರ್ಶನ"], hi: ["लर्नर लाइसेंस", "आवेदन और परीक्षा मार्गदर्शन"] },
  { code: "LMV / MCWG", en: ["Driving Licence", "Light Motor Vehicle & two-wheeler"], kn: ["ಚಾಲನಾ ಪರವಾನಗಿ", "ಲಘು ವಾಹನ ಮತ್ತು ದ್ವಿಚಕ್ರ ವಾಹನ"], hi: ["ड्राइविंग लाइसेंस", "हल्के वाहन और दोपहिया वाहन"] },
  { code: "2W / 4W", en: ["Driving Training", "Two wheeler & four wheeler"], kn: ["ಚಾಲನಾ ತರಬೇತಿ", "ದ್ವಿಚಕ್ರ ಮತ್ತು ನಾಲ್ಕು ಚಕ್ರ ವಾಹನ"], hi: ["ड्राइविंग प्रशिक्षण", "दोपहिया और चार पहिया वाहन"] },
  { code: "RENEW", en: ["Licence Renewal", "DL renewal assistance"], kn: ["ಪರವಾನಗಿ ನವೀಕರಣ", "ಡಿಎಲ್ ನವೀಕರಣ ಸಹಾಯ"], hi: ["लाइसेंस नवीनीकरण", "डीएल नवीनीकरण सहायता"] },
  { code: "DUPLI", en: ["Duplicate Licence", "Lost or damaged DL reissue"], kn: ["ನಕಲಿ ಪರವಾನಗಿ", "ಕಳೆದುಹೋದ/ಹಾನಿಗೊಳಗಾದ ಡಿಎಲ್ ಮರುಪಡೆಯುವಿಕೆ"], hi: ["डुप्लीकेट लाइसेंस", "खोया/क्षतिग्रस्त डीएल पुनः जारी"] },
  { code: "IDP", en: ["International Permit", "Driving-abroad permit"], kn: ["ಅಂತರರಾಷ್ಟ್ರೀಯ ಪರವಾನಗಿ", "ವಿದೇಶದಲ್ಲಿ ಚಾಲನೆಗೆ ಪರವಾನಗಿ"], hi: ["अंतरराष्ट्रीय परमिट", "विदेश में ड्राइविंग हेतु परमिट"] },
];

const RTO_SERVICES = [
  { en: "Learner's Licence (LLR) Application", kn: "ಕಲಿಕಾ ಪರವಾನಗಿ (LLR) ಅರ್ಜಿ", hi: "लर्नर लाइसेंस (LLR) आवेदन" },
  { en: "Permanent Driving Licence (LMV/MCWG)", kn: "ಶಾಶ್ವತ ಚಾಲನಾ ಪರವಾನಗಿ (LMV/MCWG)", hi: "स्थायी ड्राइविंग लाइसेंस (LMV/MCWG)" },
  { en: "International Driving Permit (IDP)", kn: "ಅಂತರರಾಷ್ಟ್ರೀಯ ಚಾಲನಾ ಪರವಾನಗಿ (IDP)", hi: "अंतरराष्ट्रीय ड्राइविंग परमिट (IDP)" },
  { en: "Driving Licence Renewal", kn: "ಚಾಲನಾ ಪರವಾನಗಿ ನವೀಕರಣ", hi: "ड्राइविंग लाइसेंस नवीनीकरण" },
  { en: "Duplicate Driving Licence", kn: "ನಕಲಿ (ಡುಪ್ಲಿಕೇಟ್) ಚಾಲನಾ ಪರವಾನಗಿ", hi: "डुप्लीकेट ड्राइविंग लाइसेंस" },
  { en: "Address Change in DL", kn: "ಡಿಎಲ್‌ನಲ್ಲಿ ವಿಳಾಸ ಬದಲಾವಣೆ", hi: "डीएल में पता परिवर्तन" },
  { en: "Name / DOB Correction in DL", kn: "ಡಿಎಲ್‌ನಲ್ಲಿ ಹೆಸರು / ಜನ್ಮ ದಿನಾಂಕ ತಿದ್ದುಪಡಿ", hi: "डीएल में नाम / जन्मतिथि सुधार" },
  { en: "Addition of Vehicle Class in DL", kn: "ಡಿಎಲ್‌ಗೆ ವಾಹನ ವರ್ಗ ಸೇರ್ಪಡೆ", hi: "डीएल में वाहन श्रेणी जोड़ना" },
  { en: "Driving Test Slot Booking", kn: "ಚಾಲನಾ ಪರೀಕ್ಷೆ ಸ್ಲಾಟ್ ಬುಕ್ಕಿಂಗ್", hi: "ड्राइविंग टेस्ट स्लॉट बुकिंग" },
  { en: "Senior Citizen Licence Renewal", kn: "ಹಿರಿಯ ನಾಗರಿಕರ ಪರವಾನಗಿ ನವೀಕರಣ", hi: "वरिष्ठ नागरिक लाइसेंस नवीनीकरण" },
  { en: "Medical Certificate Assistance", kn: "ವೈದ್ಯಕೀಯ ಪ್ರಮಾಣಪತ್ರ ಸಹಾಯ", hi: "मेडिकल सर्टिफिकेट सहायता" },
  { en: "Vehicle RC Transfer Assistance", kn: "ವಾಹನ ಆರ್‌ಸಿ ವರ್ಗಾವಣೆ ಸಹಾಯ", hi: "वाहन आरसी ट्रांसफर सहायता" },
  { en: "RC Address Change Assistance", kn: "ಆರ್‌ಸಿ ವಿಳಾಸ ಬದಲಾವಣೆ ಸಹಾಯ", hi: "आरसी पता परिवर्तन सहायता" },
  { en: "NOC (No Objection Certificate) Assistance", kn: "ಎನ್‌ಒಸಿ ಸಹಾಯ", hi: "एनओसी (अनापत्ति प्रमाण पत्र) सहायता" },
  { en: "Fitness Certificate Assistance", kn: "ಫಿಟ್‌ನೆಸ್ ಪ್ರಮಾಣಪತ್ರ ಸಹಾಯ", hi: "फिटनेस सर्टिफिकेट सहायता" },
  { en: "Fancy Number Booking Assistance", kn: "ಫ್ಯಾನ್ಸಿ ನಂಬರ್ ಬುಕ್ಕಿಂಗ್ ಸಹಾಯ", hi: "फैंसी नंबर बुकिंग सहायता" },
];

/* --------------------------------------------------------------------
   FRONTEND — rendered as a single HTML page
-------------------------------------------------------------------- */
function renderPage() {
  return `<!DOCTYPE html>
<html lang="en" data-lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${SCHOOL.nameEn} | ${SCHOOL.cityLine}</title>
<meta name="description" content="${SCHOOL.nameEn} - LLR, Driving Licence (LMV & MCWG), Two Wheeler & Four Wheeler training, Licence Renewal and RTO services in Sindhanur, Raichur District." />
<link rel="icon" type="image/png" href="/images/logo.png" />
<link rel="apple-touch-icon" href="/images/logo.png" />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Baloo+Tamma+2:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Noto+Sans+Kannada:wght@400;500;600&family=Noto+Sans+Devanagari:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
</head>
<body>

<!-- TOP STRIP -->
<div class="topstrip">
  <div class="container">
    <span>${tri(SCHOOL.taglineEn, SCHOOL.taglineKn, SCHOOL.taglineHi)}</span>
    <div class="contacts">
      ${SCHOOL.phones.map(p => `<a href="tel:+91${p}">${p}</a>`).join("")}
    </div>
  </div>
</div>

<!-- NAVBAR -->
<nav>
  <div class="container">
    <a href="#top" class="brand">
      <div class="mark"><img src="/images/logo.png" alt="New Sarathi Motor Driving Training School logo"/></div>
      <div class="word">New Sarathi <small>MOTOR DRIVING TRAINING SCHOOL</small></div>
    </a>
    <ul class="navlinks" id="navlinks">
      <li><a href="#services">${tri("Services", "ಸೇವೆಗಳು", "सेवाएं")}</a></li>
      <li><a href="#rto">${tri("RTO Services", "ಆರ್‌ಟಿಒ ಸೇವೆಗಳು", "आरटीओ सेवाएं")}</a></li>
      <li><a href="#courses">${tri("Courses", "ತರಬೇತಿ ತರಗತಿಗಳು", "प्रशिक्षण कक्षाएं")}</a></li>
      <li><a href="#owner">${tri("Instructor", "ತರಬೇತುದಾರ", "प्रशिक्षक")}</a></li>
      <li><a href="#reviews">${tri("Reviews", "ಅಭಿಪ್ರಾಯಗಳು", "समीक्षाएं")}</a></li>
      <li><a href="#visit">${tri("Visit / Contact", "ಭೇಟಿ / ಸಂಪರ್ಕ", "मिलें / संपर्क करें")}</a></li>
      <li class="lang-switch" id="langSwitch">
        <button type="button" data-lang-btn="en" class="active">EN</button>
        <button type="button" data-lang-btn="kn">ಕನ್ನಡ</button>
        <button type="button" data-lang-btn="hi">हिंदी</button>
      </li>
      <li><a href="#enroll" class="btn btn-primary" onclick="openModal()">${tri("Enroll Now", "ಈಗ ಸೇರಿ", "अभी नामांकन करें")}</a></li>
    </ul>
    <button class="menu-toggle" id="menuToggle">☰</button>
  </div>
</nav>

<!-- HERO — name + location only, real photo slideshow -->
<header class="hero" id="top">
  <div class="hero-slides">
    <div class="hero-slide active" style="background-image:url('/images/slide1-instruction.jpg')"></div>
    <div class="hero-slide" style="background-image:url('/images/slide2-classroom.jpg')"></div>
    <div class="hero-slide" style="background-image:url('/images/slide3-license.jpg')"></div>
  </div>
  <div class="hero-scrim"></div>
  <div class="hero-content">
    <div class="container">
      <h1 class="hero-name-en hero-anim" style="animation-delay:.05s">New Sarathi <span class="accent">Motor Driving</span><br/>Training School</h1>
      <div class="hero-name-kn hero-anim" style="animation-delay:.2s">${tri(SCHOOL.nameEn, SCHOOL.nameKn, SCHOOL.nameHi)}</div>
      <div class="hero-loc hero-anim" style="animation-delay:.35s">
        ${ICONS.pin}
        <span>${tri(SCHOOL.cityLine, SCHOOL.cityLineKn, SCHOOL.cityLineHi)}</span>
      </div>
    </div>
  </div>
  <div class="hero-dots">
    <button class="active"></button><button></button><button></button>
  </div>
  <div class="hero-scroll">SCROLL</div>
</header>

<!-- MISSION STRIP -->
<div class="mission">
  <div class="container">
    <div>${tri(SCHOOL.taglineEn, SCHOOL.taglineKn, SCHOOL.taglineHi)}</div>
    <div class="en">${tri(
      "Only driving training &amp; driving licence related services.",
      "ಕೇವಲ ಚಾಲನಾ ತರಬೇತಿ ಮತ್ತು ಚಾಲನಾ ಪರವಾನಗಿ ಸಂಬಂಧಿತ ಸೇವೆಗಳು ಮಾತ್ರ.",
      "केवल ड्राइविंग प्रशिक्षण और ड्राइविंग लाइसेंस संबंधित सेवाएं।"
    )}</div>
  </div>
</div>

<!-- SERVICES (as licence-category cards) -->
<section class="section" id="services">
  <div class="container">
    <div class="section-head reveal">
      <div class="eyebrow">${tri("Licence Categories We Handle", "ನಾವು ನಿರ್ವಹಿಸುವ ಪರವಾನಗಿ ವಿಭಾಗಗಳು", "हम जिन लाइसेंस श्रेणियों को संभालते हैं")}</div>
      <h2>${tri("Our Services", "ನಮ್ಮ ಸೇವೆಗಳು", "हमारी सेवाएं")}</h2>
      <p class="desc">${tri(
        "Everything related to your driving licence, in one place — fast processing and honest guidance from start to finish.",
        "ನಿಮ್ಮ ಚಾಲನಾ ಪರವಾನಗಿಗೆ ಸಂಬಂಧಿಸಿದ ಎಲ್ಲವೂ ಒಂದೇ ಸ್ಥಳದಲ್ಲಿ — ಪ್ರಾರಂಭದಿಂದ ಅಂತ್ಯದವರೆಗೆ ವೇಗದ ಪ್ರಕ್ರಿಯೆ ಮತ್ತು ಪ್ರಾಮಾಣಿಕ ಮಾರ್ಗದರ್ಶನ.",
        "आपके ड्राइविंग लाइसेंस से जुड़ी हर चीज़ एक ही जगह — शुरू से अंत तक तेज़ प्रक्रिया और ईमानदार मार्गदर्शन।"
      )}</p>
    </div>
    <div class="cat-grid">
      ${SERVICES.map((s, i) => `
      <div class="cat-card reveal" style="transition-delay:${i * 0.06}s">
        <span class="cat-code">${s.code}</span>
        <h3>${tri(s.en[0], s.kn[0], s.hi[0])}</h3>
        <p>${tri(s.en[1], s.kn[1], s.hi[1])}</p>
      </div>`).join("")}
    </div>
  </div>
</section>

<!-- RTO SERVICES -->
<section class="section rto-panel" id="rto">
  <div class="container">
    <div class="section-head reveal">
      <div class="eyebrow">${tri("Complete RTO Assistance", "ಸಂಪೂರ್ಣ ಆರ್‌ಟಿಒ ಸಹಾಯ", "संपूर्ण आरटीओ सहायता")}</div>
      <h2>${tri("RTO Services", "ಆರ್‌ಟಿಒ ಸೇವೆಗಳು", "आरटीओ सेवाएं")}</h2>
      <p class="desc">${tri(
        "We assist with all RTO (Regional Transport Office) related paperwork and services — beyond just driving training.",
        "ನಾವು ಎಲ್ಲಾ ಆರ್‌ಟಿಒ (ಪ್ರಾದೇಶಿಕ ಸಾರಿಗೆ ಕಚೇರಿ) ಸಂಬಂಧಿತ ಕಾಗದಪತ್ರ ಮತ್ತು ಸೇವೆಗಳಲ್ಲಿ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ — ಕೇವಲ ಚಾಲನಾ ತರಬೇತಿ ಮಾತ್ರವಲ್ಲ.",
        "हम सभी आरटीओ (क्षेत्रीय परिवहन कार्यालय) संबंधित कागज़ी कार्रवाई और सेवाओं में सहायता करते हैं — केवल ड्राइविंग प्रशिक्षण ही नहीं।"
      )}</p>
    </div>
    <div class="rto-grid">
      ${RTO_SERVICES.map((r, i) => `
      <div class="rto-item reveal" style="transition-delay:${(i % 8) * 0.05}s">
        <span class="rto-check">${ICONS.check}</span>
        <span>${tri(r.en, r.kn, r.hi)}</span>
      </div>`).join("")}
    </div>
  </div>
</section>

<!-- COURSES -->
<section class="section" id="courses" style="background:var(--paper-dim);border-top:1px solid var(--line);border-bottom:1px solid var(--line);">
  <div class="container">
    <div class="section-head reveal">
      <div class="eyebrow">${tri("Hands-On Training", "ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ", "व्यावहारिक प्रशिक्षण")}</div>
      <h2>${tri("Driving Training Classes", "ಚಾಲನಾ ತರಬೇತಿ ತರಗತಿಗಳು", "ड्राइविंग प्रशिक्षण कक्षाएं")}</h2>
    </div>
    <div class="course-grid">
      <div class="course-card reveal">
        <div class="course-icon">${ICONS.bike}</div>
        <span class="course-tag">${tri("Two Wheeler", "ದ್ವಿಚಕ್ರ ವಾಹನ", "दोपहिया वाहन")}</span>
        <h3>${tri("Two Wheeler Training", "ದ್ವಿಚಕ್ರ ವಾಹನ ತರಬೇತಿ", "दोपहिया वाहन प्रशिक्षण")}</h3>
        <ul>
          <li>${tri("Experienced trainers", "ಅನುಭವಿ ತರಬೇತುದಾರರು", "अनुभवी प्रशिक्षक")} <span class="mark">✓</span></li>
          <li>${tri("Practical, on-road practice", "ಪ್ರಾಯೋಗಿಕ ರಸ್ತೆ ಅಭ್ಯಾಸ", "व्यावहारिक सड़क अभ्यास")} <span class="mark">✓</span></li>
          <li>${tri("Safe driving fundamentals", "ಸುರಕ್ಷಿತ ಚಾಲನಾ ಮೂಲಭೂತಗಳು", "सुरक्षित ड्राइविंग की बुनियादी बातें")} <span class="mark">✓</span></li>
        </ul>
        <button class="btn btn-gold" onclick="openModal('Two Wheeler')">${tri("Enroll for Two Wheeler", "ದ್ವಿಚಕ್ರಕ್ಕೆ ಸೇರಿ", "दोपहिया के लिए नामांकन करें")}</button>
      </div>
      <div class="course-card reveal">
        <div class="course-icon">${ICONS.car}</div>
        <span class="course-tag">${tri("Four Wheeler", "ನಾಲ್ಕು ಚಕ್ರ ವಾಹನ", "चार पहिया वाहन")}</span>
        <h3>${tri("Four Wheeler Training", "ನಾಲ್ಕು ಚಕ್ರ ವಾಹನ ತರಬೇತಿ", "चार पहिया वाहन प्रशिक्षण")}</h3>
        <ul>
          <li>${tri("Practical training", "ಪ್ರಾಯೋಗಿಕ ತರಬೇತಿ", "व्यावहारिक प्रशिक्षण")} <span class="mark">✓</span></li>
          <li>${tri("Safe driving practices", "ಸುರಕ್ಷಿತ ಚಾಲನಾ ಅಭ್ಯಾಸಗಳು", "सुरक्षित ड्राइविंग अभ्यास")} <span class="mark">✓</span></li>
          <li>${tri("Traffic rules &amp; vehicle knowledge", "ಸಂಚಾರ ನಿಯಮಗಳು ಮತ್ತು ವಾಹನ ಜ್ಞಾನ", "यातायात नियम और वाहन ज्ञान")} <span class="mark">✓</span></li>
        </ul>
        <button class="btn btn-gold" onclick="openModal('Four Wheeler')">${tri("Enroll for Four Wheeler", "ನಾಲ್ಕು ಚಕ್ರಕ್ಕೆ ಸೇರಿ", "चार पहिया के लिए नामांकन करें")}</button>
      </div>
    </div>
  </div>
</section>

<!-- OWNER / TRAINER ID CARD -->
<section class="section owner-panel" id="owner">
  <div class="container">
    <div class="section-head reveal">
      <div class="eyebrow">${tri("Meet Your Instructor", "ನಿಮ್ಮ ತರಬೇತುದಾರರನ್ನು ಭೇಟಿ ಮಾಡಿ", "अपने प्रशिक्षक से मिलें")}</div>
      <h2>${tri("Trained by Experience", "ಅನುಭವದಿಂದ ತರಬೇತಿ", "अनुभव से प्रशिक्षित")}</h2>
    </div>

    <div class="id-card reveal">
      <div class="id-photo">
        <img src="/images/owner-ramesh.jpg" alt="${SCHOOL.owner.name}, Founder & Chief Instructor"/>
      </div>
      <div class="id-body">
        <div class="id-top">
          <div>
            <h3>${SCHOOL.owner.name}</h3>
            <div class="role">${tri(SCHOOL.owner.role, SCHOOL.owner.roleKn, SCHOOL.owner.roleHi)}</div>
          </div>
          <div class="id-seal"><b>15+</b>${tri("YEARS<br/>EXPERIENCE", "ವರ್ಷಗಳ<br/>ಅನುಭವ", "वर्षों का<br/>अनुभव")}</div>
        </div>
        <div class="id-fields">
          <div class="id-field">
            <label>${tri("Role", "ಪಾತ್ರ", "भूमिका")}</label>
            <div class="val">${tri(SCHOOL.owner.role, SCHOOL.owner.roleKn, SCHOOL.owner.roleHi)}</div>
          </div>
          <div class="id-field">
            <label>${tri("Experience", "ಅನುಭವ", "अनुभव")}</label>
            <div class="val">${tri(SCHOOL.owner.experience, SCHOOL.owner.experienceKn, SCHOOL.owner.experienceHi)}</div>
          </div>
          <div class="id-field">
            <label>${tri("Languages", "ಭಾಷೆಗಳು", "भाषाएं")}</label>
            <div class="val">${SCHOOL.owner.languages}</div>
          </div>
          <div class="id-field">
            <label>${tri("Location", "ಸ್ಥಳ", "स्थान")}</label>
            <div class="val">Sindhanur, Raichur</div>
          </div>
        </div>
        <div class="id-bio">
          ${tri(SCHOOL.owner.bioEn, SCHOOL.owner.bioKn, SCHOOL.owner.bioHi)}
        </div>
      </div>
    </div>
  </div>
</section>

<!-- TESTIMONIALS -->
<section class="section" id="reviews">
  <div class="container">
    <div class="section-head reveal">
      <div class="eyebrow">${tri("Student Feedback", "ವಿದ್ಯಾರ್ಥಿಗಳ ಪ್ರತಿಕ್ರಿಯೆ", "छात्र प्रतिक्रिया")}</div>
      <h2>${tri("What Our Students Say", "ನಮ್ಮ ವಿದ್ಯಾರ್ಥಿಗಳು ಏನು ಹೇಳುತ್ತಾರೆ", "हमारे छात्र क्या कहते हैं")}</h2>
    </div>
    <div class="testi-grid">
      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p>"Very friendly trainers and genuine guidance. I got my licence without any hassle."</p>
        <div class="testi-who"><div class="testi-avatar">R</div><div><b>Ravi Kumar</b><span>Four Wheeler Course</span></div></div>
      </div>
      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p>"Fast and easy process, from LLR to full licence. Highly recommended school in Sindhanur."</p>
        <div class="testi-who"><div class="testi-avatar">S</div><div><b>Sunita Patil</b><span>Two Wheeler Course</span></div></div>
      </div>
      <div class="testi-card reveal">
        <div class="testi-stars">★★★★★</div>
        <p>"Safe driving practices taught really well by Ramesh sir. Now I drive with full confidence."</p>
        <div class="testi-who"><div class="testi-avatar">M</div><div><b>Manjunath</b><span>Licence Renewal</span></div></div>
      </div>
    </div>
  </div>
</section>

<!-- ENROLL FORM -->
<section class="section" id="enroll" style="background:var(--paper-dim);border-top:1px solid var(--line);border-bottom:1px solid var(--line);">
  <div class="container">
    <div class="section-head reveal">
      <div class="eyebrow">${tri("Get Started", "ಪ್ರಾರಂಭಿಸಿ", "शुरू करें")}</div>
      <h2>${tri("Enroll for Training", "ತರಬೇತಿಗಾಗಿ ನೋಂದಾಯಿಸಿ", "प्रशिक्षण के लिए नामांकन करें")}</h2>
      <p class="desc">${tri(
        "Fill the form below and our team will call you back shortly.",
        "ಕೆಳಗಿನ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ, ನಮ್ಮ ತಂಡ ಶೀಘ್ರದಲ್ಲೇ ನಿಮಗೆ ಕರೆ ಮಾಡುತ್ತದೆ.",
        "नीचे दिया गया फ़ॉर्म भरें, हमारी टीम जल्द ही आपको कॉल करेगी।"
      )}</p>
    </div>
    <div class="form-grid">
      <div class="form-card reveal">
        <h3>${tri("Enrollment Form", "ನೋಂದಣಿ ಫಾರ್ಮ್", "नामांकन फ़ॉर्म")}</h3>
        <p class="small">${tri("We'll confirm your slot over a phone call.", "ನಾವು ಫೋನ್ ಕರೆ ಮೂಲಕ ನಿಮ್ಮ ಸ್ಲಾಟ್ ಖಚಿತಪಡಿಸುತ್ತೇವೆ.", "हम फोन कॉल के माध्यम से आपका स्लॉट पुष्टि करेंगे।")}</p>
        <form id="enrollForm">
          <div class="form-row">
            <div class="field"><label>${tri("Full Name", "ಪೂರ್ಣ ಹೆಸರು", "पूरा नाम")}</label><input type="text" name="name" required placeholder="Your name"/></div>
            <div class="field"><label>${tri("Phone Number", "ಫೋನ್ ಸಂಖ್ಯೆ", "फ़ोन नंबर")}</label><input type="tel" name="phone" required placeholder="10-digit mobile"/></div>
          </div>
          <div class="form-row">
            <div class="field">
              <label>${tri("Course", "ಕೋರ್ಸ್", "कोर्स")}</label>
              <select name="course" required>
                <option value="">Select course</option>
                <option value="Two Wheeler">Two Wheeler Training</option>
                <option value="Four Wheeler">Four Wheeler Training</option>
                <option value="LLR">Learner's Licence (LLR)</option>
                <option value="Licence Renewal">Licence Renewal</option>
                <option value="RTO Service">Other RTO Service</option>
              </select>
            </div>
            <div class="field"><label>${tri("Preferred Date", "ಆದ್ಯತೆಯ ದಿನಾಂಕ", "पसंदीदा तिथि")}</label><input type="date" name="date"/></div>
          </div>
          <div class="field"><label>${tri("Message (optional)", "ಸಂದೇಶ (ಐಚ್ಛಿಕ)", "संदेश (वैकल्पिक)")}</label><textarea name="message" rows="3" placeholder="Anything you'd like us to know"></textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;">${tri("Submit Enrollment", "ನೋಂದಣಿ ಸಲ್ಲಿಸಿ", "नामांकन जमा करें")}</button>
          <div class="form-msg" id="enrollMsg"></div>
        </form>
      </div>

      <div class="form-card reveal">
        <h3>${tri("Quick Message", "ತ್ವರಿತ ಸಂದೇಶ", "त्वरित संदेश")}</h3>
        <p class="small">${tri("Have a question first? Send us a message.", "ಮೊದಲು ಪ್ರಶ್ನೆ ಇದೆಯೇ? ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ.", "कोई सवाल है? हमें संदेश भेजें।")}</p>
        <form id="contactForm">
          <div class="field"><label>${tri("Name", "ಹೆಸರು", "नाम")}</label><input type="text" name="name" required/></div>
          <div class="field"><label>${tri("Phone", "ಫೋನ್", "फ़ोन")}</label><input type="tel" name="phone" required/></div>
          <div class="field"><label>${tri("Message", "ಸಂದೇಶ", "संदेश")}</label><textarea name="message" rows="4" required></textarea></div>
          <button type="submit" class="btn btn-outline-dark" style="width:100%;justify-content:center;">${tri("Send Message", "ಸಂದೇಶ ಕಳುಹಿಸಿ", "संदेश भेजें")}</button>
          <div class="form-msg" id="contactMsg"></div>
        </form>
      </div>
    </div>
  </div>
</section>

<!-- MAP + CONTACT -->
<section class="section" id="visit">
  <div class="container">
    <div class="section-head reveal">
      <div class="eyebrow">${tri("Find Us", "ನಮ್ಮನ್ನು ಹುಡುಕಿ", "हमें खोजें")}</div>
      <h2>${tri("Visit Our School", "ನಮ್ಮ ಶಾಲೆಗೆ ಭೇಟಿ ನೀಡಿ", "हमारे स्कूल आएं")}</h2>
    </div>
    <div class="map-contact reveal">
      <div class="contact-info">
        <h3>${tri("Contact Information", "ಸಂಪರ್ಕ ಮಾಹಿತಿ", "संपर्क जानकारी")}</h3>
        <div class="info-row">
          <div class="ic">${ICONS.phone}</div>
          <div><label>${tri("Call / WhatsApp", "ಕರೆ / ವಾಟ್ಸಾಪ್", "कॉल / व्हाट्सएप")}</label><div class="val">${SCHOOL.phones.join(" · ")}</div></div>
        </div>
        <div class="info-row">
          <div class="ic">${ICONS.pin}</div>
          <div><label>${tri("Address", "ವಿಳಾಸ", "पता")}</label><div class="val">${SCHOOL.address}</div></div>
        </div>
        <div class="info-row">
          <div class="ic">${ICONS.clock}</div>
          <div><label>${tri("Working Hours", "ಕಾರ್ಯ ಸಮಯ", "कार्य समय")}</label><div class="val">${tri(HOURS_LINE_EN, HOURS_LINE_KN, HOURS_LINE_HI)}</div></div>
        </div>
        <div style="margin-top:auto;padding-top:10px;">
          <a href="${MAP_DIRECTIONS_URL}" target="_blank" class="btn btn-primary" style="width:100%;justify-content:center;">${tri("Get Directions", "ದಿಕ್ಕುಗಳನ್ನು ಪಡೆಯಿರಿ", "दिशा-निर्देश प्राप्त करें")}</a>
        </div>
      </div>
      <div class="map-frame">
        <iframe src="${MAP_EMBED_URL}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="School location on Google Maps"></iframe>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="container footer-grid">
    <div>
      <h4>New Sarathi Motor Driving Training School</h4>
      <p class="kn">${SCHOOL.taglineKn}</p>
      <p>${tri(
        "Safe Driving — Safe Life. Join today, drive tomorrow — be a responsible driver.",
        "ಸುರಕ್ಷಿತ ಚಾಲನೆ – ಸುರಕ್ಷಿತ ಜೀವನ. ಇಂದು ಸೇರಿ, ನಾಳೆ ಚಾಲನೆ ಮಾಡಿ — ಜವಾಬ್ದಾರಿಯುತ ಚಾಲಕರಾಗಿ.",
        "सुरक्षित ड्राइविंग – सुरक्षित जीवन। आज जुड़ें, कल ड्राइव करें — एक ज़िम्मेदार ड्राइवर बनें।"
      )}</p>
    </div>
    <div>
      <h4>${tri("Quick Links", "ತ್ವರಿತ ಲಿಂಕ್‌ಗಳು", "त्वरित लिंक")}</h4>
      <a href="#services">${tri("Services", "ಸೇವೆಗಳು", "सेवाएं")}</a>
      <a href="#rto">${tri("RTO Services", "ಆರ್‌ಟಿಒ ಸೇವೆಗಳು", "आरटीओ सेवाएं")}</a>
      <a href="#courses">${tri("Courses", "ತರಬೇತಿ", "प्रशिक्षण")}</a>
      <a href="#owner">${tri("Instructor", "ತರಬೇತುದಾರ", "प्रशिक्षक")}</a>
      <a href="#reviews">${tri("Reviews", "ಅಭಿಪ್ರಾಯಗಳು", "समीक्षाएं")}</a>
    </div>
    <div>
      <h4>${tri("Services", "ಸೇವೆಗಳು", "सेवाएं")}</h4>
      <a href="#services">LLR</a>
      <a href="#services">${tri("Driving Licence", "ಚಾಲನಾ ಪರವಾನಗಿ", "ड्राइविंग लाइसेंस")}</a>
      <a href="#courses">${tri("Driving Training", "ಚಾಲನಾ ತರಬೇತಿ", "ड्राइविंग प्रशिक्षण")}</a>
      <a href="#rto">${tri("RTO Services", "ಆರ್‌ಟಿಒ ಸೇವೆಗಳು", "आरटीओ सेवाएं")}</a>
    </div>
    <div>
      <h4>${tri("Get in Touch", "ಸಂಪರ್ಕಿಸಿ", "संपर्क करें")}</h4>
      ${SCHOOL.phones.map(p => `<a href="tel:+91${p}">${p}</a>`).join("")}
      <p>${SCHOOL.address}</p>
    </div>
  </div>
  <div class="footer-bottom">© ${new Date().getFullYear()} ${SCHOOL.nameEn}. All rights reserved.</div>
</footer>

<!-- FLOATING BUTTONS -->
<div class="floaters">
  <a class="fab wa" href="https://wa.me/${SCHOOL.whatsapp}" target="_blank" title="WhatsApp Us">${ICONS.whatsapp}</a>
  <a class="fab call" href="tel:+91${SCHOOL.phones[0]}" title="Call Us">${ICONS.phone.replace('currentColor', '#fff')}</a>
</div>

<!-- QUICK ENROLL MODAL -->
<div class="modal-overlay" id="modalOverlay">
  <div class="modal-box">
    <button class="modal-close" onclick="closeModal()">✕</button>
    <h3 style="font-family:var(--f-display-en);color:var(--ink);font-weight:600;margin-bottom:6px;">${tri("Quick Enrollment", "ತ್ವರಿತ ನೋಂದಣಿ", "त्वरित नामांकन")}</h3>
    <p style="color:var(--text-muted);font-size:13.5px;margin-bottom:20px;">${tri("We'll call you back within a few hours.", "ನಾವು ಕೆಲವೇ ಗಂಟೆಗಳಲ್ಲಿ ನಿಮಗೆ ಮರಳಿ ಕರೆ ಮಾಡುತ್ತೇವೆ.", "हम कुछ घंटों के भीतर आपको वापस कॉल करेंगे।")}</p>
    <form id="quickForm">
      <div class="field"><label>${tri("Name", "ಹೆಸರು", "नाम")}</label><input type="text" name="name" required/></div>
      <div class="field"><label>${tri("Phone", "ಫೋನ್", "फ़ोन")}</label><input type="tel" name="phone" required/></div>
      <div class="field">
        <label>${tri("Course", "ಕೋರ್ಸ್", "कोर्स")}</label>
        <select name="course" id="quickCourse">
          <option value="Two Wheeler">Two Wheeler</option>
          <option value="Four Wheeler">Four Wheeler</option>
        </select>
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;">${tri("Submit", "ಸಲ್ಲಿಸಿ", "जमा करें")}</button>
      <div class="form-msg" id="quickMsg"></div>
    </form>
  </div>
</div>

<script src="/js/main.js"></script>
</body>
</html>`;
}

/* --------------------------------------------------------------------
   ADMIN DASHBOARD PAGE
-------------------------------------------------------------------- */
function renderAdmin(db) {
  const rows = (arr) =>
    arr
      .slice()
      .reverse()
      .map(
        (r) => `
      <tr>
        <td>${r.id}</td>
        <td>${r.name || "-"}</td>
        <td>${r.phone || "-"}</td>
        <td>${r.course || r.email || "-"}</td>
        <td>${r.message || "-"}</td>
        <td>${new Date(r.createdAt).toLocaleString()}</td>
      </tr>`
      )
      .join("");

  return `<!DOCTYPE html>
<html><head><meta charset="UTF-8"/><title>Admin Dashboard - ${SCHOOL.nameEn}</title>
<style>
  body{font-family:Inter,Arial,sans-serif;background:#FBF7EE;margin:0;padding:30px;color:#14213D;}
  h1{color:#14213D;}
  .stats{display:flex;gap:20px;margin:20px 0 30px;}
  .stat{background:#14213D;color:#fff;padding:20px 30px;border-radius:14px;}
  .stat h2{font-size:28px;color:#E2A426;}
  table{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);margin-bottom:40px;}
  th,td{padding:12px 14px;text-align:left;border-bottom:1px solid #eee;font-size:14px;}
  th{background:#14213D;color:#fff;}
  tr:hover{background:#F1EADA;}
  h2.section-title{color:#A6291B;margin:30px 0 10px;}
</style>
</head>
<body>
  <h1>New Sarathi — Admin Dashboard</h1>
  <div class="stats">
    <div class="stat"><h2>${db.enrollments.length}</h2><p>Total Enrollments</p></div>
    <div class="stat"><h2>${db.contacts.length}</h2><p>Total Contact Messages</p></div>
  </div>

  <h2 class="section-title">Enrollment Submissions</h2>
  <table>
    <tr><th>ID</th><th>Name</th><th>Phone</th><th>Course</th><th>Message</th><th>Date</th></tr>
    ${rows(db.enrollments) || "<tr><td colspan='6'>No enrollments yet</td></tr>"}
  </table>

  <h2 class="section-title">Contact Messages</h2>
  <table>
    <tr><th>ID</th><th>Name</th><th>Phone</th><th>Extra</th><th>Message</th><th>Date</th></tr>
    ${rows(db.contacts) || "<tr><td colspan='6'>No messages yet</td></tr>"}
  </table>
</body></html>`;
}

/* --------------------------------------------------------------------
   ROUTES
-------------------------------------------------------------------- */
app.get("/", (req, res) => res.send(renderPage()));

app.get("/admin", (req, res) => {
  if (req.query.key !== ADMIN_KEY) {
    return res
      .status(401)
      .send(
        "<h2 style='font-family:sans-serif'>401 Unauthorized</h2><p style='font-family:sans-serif'>Add ?key=YOUR_ADMIN_KEY to the URL.</p>"
      );
  }
  res.send(renderAdmin(readDB()));
});

/* Send WhatsApp notification to school */
function sendWhatsAppNotification(text) {
  // School's WhatsApp number: 918884801548
  // This is a simple logging function that stores the notification
  // You can integrate with Twilio, Make.com, or WhatsApp Business API here
  console.log(`📱 WhatsApp Notification to 918884801548:\n${text}`);
  
  // Optional: Send via WhatsApp using a webhook or API
  // Example: fetch('https://api.your-service.com/send', { method: 'POST', body: JSON.stringify({...}) })
  
  // For now, the notification is logged and the data is saved in the database
  // The admin dashboard will show all submissions
}

app.post("/api/enroll", (req, res) => {
  const { name, phone, course, date, message } = req.body;
  if (!name || !phone) {
    return res.json({ success: false, message: "Name and phone are required." });
  }
  const db = readDB();
  const entry = {
    id: db.enrollments.length + 1,
    name,
    phone,
    course: course || "Not specified",
    date: date || null,
    message: message || "",
    createdAt: new Date().toISOString(),
  };
  db.enrollments.push(entry);
  writeDB(db);
  
  // Send WhatsApp notification to school
  const whatsappText = `🎓 NEW ENROLLMENT\n\nName: ${name}\nPhone: ${phone}\nCourse: ${course || "Not specified"}\nDate: ${date || "Not specified"}\nMessage: ${message || "None"}\n\nSubmitted at: ${new Date().toLocaleString()}`;
  sendWhatsAppNotification(whatsappText);
  
  res.json({
    success: true,
    message: `✅ Submitted Successfully! Thank you ${name}, your enrollment for ${entry.course} has been received. We will contact you at ${phone} shortly.`,
  });
});

app.post("/api/contact", (req, res) => {
  const { name, phone, message, email } = req.body;
  if (!name || !phone || !message) {
    return res.json({ success: false, message: "Name, phone and message are required." });
  }
  const db = readDB();
  const entry = {
    id: db.contacts.length + 1,
    name,
    phone,
    email: email || "",
    message,
    createdAt: new Date().toISOString(),
  };
  db.contacts.push(entry);
  writeDB(db);
  
  // Send WhatsApp notification to school
  const whatsappText = `💬 NEW CONTACT MESSAGE\n\nName: ${name}\nPhone: ${phone}\nEmail: ${email || "Not provided"}\nMessage: ${message}\n\nSubmitted at: ${new Date().toLocaleString()}`;
  sendWhatsAppNotification(whatsappText);
  
  res.json({ success: true, message: `✅ Submitted Successfully! Thanks ${name}, we received your message and will reply soon!` });
});

app.get("/api/stats", (req, res) => {
  const db = readDB();
  res.json({ totalEnrollments: db.enrollments.length, totalContacts: db.contacts.length });
});

/* --------------------------------------------------------------------
   START
-------------------------------------------------------------------- */
app.listen(PORT, () => {
  console.log(`\n${SCHOOL.nameEn} website running!`);
  console.log(`   Website : http://localhost:${PORT}`);
  console.log(`   Admin   : http://localhost:${PORT}/admin?key=${ADMIN_KEY}\n`);
});
