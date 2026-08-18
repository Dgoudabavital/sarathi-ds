/**
 * =====================================================================
 *  NEW SARATHI MOTOR DRIVING TRAINING SCHOOL — FULL STACK WEBSITE (v2)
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
  taglineKn: "ಸುರಕ್ಷಿತ ಚಾಲನೆ – ಸುರಕ್ಷಿತ ಜೀವನ",
  taglineEn: "Safe Driving — Safe Life",
  cityLine: "Sindhanur, Raichur District, Karnataka",
  phones: ["9008213100", "8884801548", "6362219547"],
  whatsapp: "918884801548",
  address:
    "Near Kustagi Road, Kudalasangameshwara Talkies Life Side, Sindhanur, Raichur District - 584128",
  owner: {
    name: "Ramesh",
    nameKn: "ರಮೇಶ್",
    role: "Founder & Chief Instructor",
    roleKn: "ಸಂಸ್ಥಾಪಕ ಮತ್ತು ಮುಖ್ಯ ತರಬೇತುದಾರ",
    experience: "15+ Years",
    experienceKn: "೧೫+ ವರ್ಷ",
    languages: "Kannada, English",
    bioEn:
      "With over 15 years of hands-on training experience, Ramesh has personally guided thousands of students across Sindhanur to become confident, responsible drivers — with a focus on real road safety, not just passing the test.",
    bioKn:
      "೧೫ ವರ್ಷಗಳಿಗೂ ಹೆಚ್ಚು ಅನುಭವ ಹೊಂದಿರುವ ರಮೇಶ್ ಅವರು ಸಿಂಧನೂರಿನ ಸಾವಿರಾರು ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಆತ್ಮವಿಶ್ವಾಸದ ಮತ್ತು ಜವಾಬ್ದಾರಿಯುತ ಚಾಲಕರಾಗಲು ಮಾರ್ಗದರ್ಶನ ನೀಡಿದ್ದಾರೆ.",
  },
};

const MAP_QUERY = encodeURIComponent(SCHOOL.address);
const MAP_EMBED_URL = `https://www.google.com/maps?q=${MAP_QUERY}&output=embed`;
const MAP_DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${MAP_QUERY}`;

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
};

/* --------------------------------------------------------------------
   FRONTEND — rendered as a single HTML page
-------------------------------------------------------------------- */
function renderPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${SCHOOL.nameEn} | ${SCHOOL.cityLine}</title>
<meta name="description" content="${SCHOOL.nameEn} - LLR, Driving Licence (LMV & MCWG), Two Wheeler & Four Wheeler training, Licence Renewal in Sindhanur, Raichur District." />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Baloo+Tamma+2:wght@500;600;700&family=Inter:wght@400;500;600;700&family=Noto+Sans+Kannada:wght@400;500;600&family=JetBrains+Mono:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/css/style.css">
</head>
<body>

<!-- TOP STRIP -->
<div class="topstrip">
  <div class="container">
    <span>${SCHOOL.taglineKn} — ${SCHOOL.taglineEn}</span>
    <div class="contacts">
      ${SCHOOL.phones.map(p => `<a href="tel:+91${p}">${p}</a>`).join("")}
    </div>
  </div>
</div>

<!-- NAVBAR -->
<nav>
  <div class="container">
    <a href="#top" class="brand">
      <div class="mark"></div>
      <div class="word">New Sarathi <small>MOTOR DRIVING TRAINING SCHOOL</small></div>
    </a>
    <ul class="navlinks" id="navlinks">
      <li><a href="#services">Services</a></li>
      <li><a href="#courses">Courses</a></li>
      <li><a href="#owner">Instructor</a></li>
      <li><a href="#reviews">Reviews</a></li>
      <li><a href="#visit">Visit / Contact</a></li>
      <li><a href="#enroll" class="btn btn-primary" onclick="openModal()">Enroll Now</a></li>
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
      <span class="hero-badge">Government Approved Training</span>
      <h1 class="hero-name-en">New Sarathi <span class="accent">Motor Driving</span><br/>Training School</h1>
      <div class="hero-name-kn kn">${SCHOOL.nameKn}</div>
      <div class="hero-loc">
        ${ICONS.pin}
        <span>${SCHOOL.cityLine}</span>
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
    <div class="kn">${SCHOOL.taglineKn}</div>
    <div class="en">${SCHOOL.taglineEn} — Only driving training & driving licence related services.</div>
  </div>
</div>

<!-- SERVICES (as licence-category cards) -->
<section class="section" id="services">
  <div class="container">
    <div class="section-head reveal">
      <div class="eyebrow">Licence Categories We Handle</div>
      <h2>Our Services</h2>
      <div class="kn-line kn">ನಮ್ಮ ಸೇವೆಗಳು</div>
      <p class="desc">Everything related to your driving licence, in one place — fast processing and honest guidance from start to finish.</p>
    </div>
    <div class="cat-grid">
      <div class="cat-card reveal">
        <span class="cat-code">LLR</span>
        <h3>Learner's Licence</h3>
        <p>Application & test guidance</p>
      </div>
      <div class="cat-card reveal">
        <span class="cat-code">LMV / MCWG</span>
        <h3>Driving Licence</h3>
        <p>Light Motor Vehicle & two-wheeler</p>
      </div>
      <div class="cat-card reveal">
        <span class="cat-code">2W / 4W</span>
        <h3>Driving Training</h3>
        <p>Two wheeler & four wheeler</p>
      </div>
      <div class="cat-card reveal">
        <span class="cat-code">RENEW</span>
        <h3>Licence Renewal</h3>
        <p>DL renewal assistance</p>
      </div>
    </div>
  </div>
</section>

<!-- COURSES -->
<section class="section" id="courses" style="background:var(--paper-dim);border-top:1px solid var(--line);border-bottom:1px solid var(--line);">
  <div class="container">
    <div class="section-head reveal">
      <div class="eyebrow">Hands-On Training</div>
      <h2>Driving Training Classes</h2>
      <div class="kn-line kn">ಚಾಲನಾ ತರಬೇತಿ ತರಗತಿಗಳು</div>
    </div>
    <div class="course-grid">
      <div class="course-card reveal">
        <div class="course-icon">${ICONS.bike}</div>
        <span class="course-tag">Two Wheeler</span>
        <h3>Two Wheeler Training</h3>
        <span class="kn">ದ್ವಿಚಕ್ರ ವಾಹನ ತರಬೇತಿ</span>
        <ul>
          <li>Experienced trainers <span class="mark">✓</span></li>
          <li>Practical, on-road practice <span class="mark">✓</span></li>
          <li>Safe driving fundamentals <span class="mark">✓</span></li>
        </ul>
        <button class="btn btn-gold" onclick="openModal('Two Wheeler')">Enroll for Two Wheeler</button>
      </div>
      <div class="course-card reveal">
        <div class="course-icon">${ICONS.car}</div>
        <span class="course-tag">Four Wheeler</span>
        <h3>Four Wheeler Training</h3>
        <span class="kn">ನಾಲ್ಕು ಚಕ್ರ ವಾಹನ ತರಬೇತಿ</span>
        <ul>
          <li>Practical training <span class="mark">✓</span></li>
          <li>Safe driving practices <span class="mark">✓</span></li>
          <li>Traffic rules & vehicle knowledge <span class="mark">✓</span></li>
        </ul>
        <button class="btn btn-gold" onclick="openModal('Four Wheeler')">Enroll for Four Wheeler</button>
      </div>
    </div>
  </div>
</section>

<!-- OWNER / TRAINER ID CARD -->
<section class="section owner-panel" id="owner">
  <div class="container">
    <div class="section-head reveal">
      <div class="eyebrow">Meet Your Instructor</div>
      <h2>Trained by Experience</h2>
      <div class="kn-line kn" style="color:var(--marigold)">ನಿಮ್ಮ ತರಬೇತುದಾರರನ್ನು ಭೇಟಿ ಮಾಡಿ</div>
    </div>

    <div class="id-card reveal">
      <div class="id-photo">
        <img src="/images/owner-ramesh.jpg" alt="${SCHOOL.owner.name}, Founder & Chief Instructor"/>
      </div>
      <div class="id-body">
        <div class="id-top">
          <div>
            <h3>${SCHOOL.owner.name}</h3>
            <div class="role kn">${SCHOOL.owner.roleKn}</div>
          </div>
          <div class="id-seal"><b>15+</b>YEARS<br/>EXPERIENCE</div>
        </div>
        <div class="id-fields">
          <div class="id-field">
            <label>Role</label>
            <div class="val">${SCHOOL.owner.role}</div>
          </div>
          <div class="id-field">
            <label>Experience</label>
            <div class="val">${SCHOOL.owner.experience}</div>
          </div>
          <div class="id-field">
            <label>Languages</label>
            <div class="val">${SCHOOL.owner.languages}</div>
          </div>
          <div class="id-field">
            <label>Location</label>
            <div class="val">Sindhanur, Raichur</div>
          </div>
        </div>
        <div class="id-bio">
          ${SCHOOL.owner.bioEn}
          <span class="kn">${SCHOOL.owner.bioKn}</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- TESTIMONIALS -->
<section class="section" id="reviews">
  <div class="container">
    <div class="section-head reveal">
      <div class="eyebrow">Student Feedback</div>
      <h2>What Our Students Say</h2>
      <div class="kn-line kn">ವಿದ್ಯಾರ್ಥಿಗಳ ಅಭಿಪ್ರಾಯ</div>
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
      <div class="eyebrow">Get Started</div>
      <h2>Enroll for Training</h2>
      <div class="kn-line kn">ತರಬೇತಿಗಾಗಿ ನೋಂದಾಯಿಸಿ</div>
      <p class="desc">Fill the form below and our team will call you back shortly.</p>
    </div>
    <div class="form-grid">
      <div class="form-card reveal">
        <h3>Enrollment Form</h3>
        <p class="small">We'll confirm your slot over a phone call.</p>
        <form id="enrollForm">
          <div class="form-row">
            <div class="field"><label>Full Name</label><input type="text" name="name" required placeholder="Your name"/></div>
            <div class="field"><label>Phone Number</label><input type="tel" name="phone" required placeholder="10-digit mobile"/></div>
          </div>
          <div class="form-row">
            <div class="field">
              <label>Course</label>
              <select name="course" required>
                <option value="">Select course</option>
                <option value="Two Wheeler">Two Wheeler Training</option>
                <option value="Four Wheeler">Four Wheeler Training</option>
                <option value="LLR">Learner's Licence (LLR)</option>
                <option value="Licence Renewal">Licence Renewal</option>
              </select>
            </div>
            <div class="field"><label>Preferred Date</label><input type="date" name="date"/></div>
          </div>
          <div class="field"><label>Message (optional)</label><textarea name="message" rows="3" placeholder="Anything you'd like us to know"></textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;">Submit Enrollment</button>
          <div class="form-msg" id="enrollMsg"></div>
        </form>
      </div>

      <div class="form-card reveal">
        <h3>Quick Message</h3>
        <p class="small">Have a question first? Send us a message.</p>
        <form id="contactForm">
          <div class="field"><label>Name</label><input type="text" name="name" required/></div>
          <div class="field"><label>Phone</label><input type="tel" name="phone" required/></div>
          <div class="field"><label>Message</label><textarea name="message" rows="4" required></textarea></div>
          <button type="submit" class="btn btn-outline-dark" style="width:100%;justify-content:center;">Send Message</button>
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
      <div class="eyebrow">Find Us</div>
      <h2>Visit Our School</h2>
      <div class="kn-line kn">ನಮ್ಮ ಶಾಲೆಗೆ ಭೇಟಿ ನೀಡಿ</div>
    </div>
    <div class="map-contact reveal">
      <div class="contact-info">
        <h3>Contact Information</h3>
        <div class="info-row">
          <div class="ic">${ICONS.phone}</div>
          <div><label>Call / WhatsApp</label><div class="val">${SCHOOL.phones.join(" · ")}</div></div>
        </div>
        <div class="info-row">
          <div class="ic">${ICONS.pin}</div>
          <div><label>Address</label><div class="val">${SCHOOL.address}</div></div>
        </div>
        <div class="info-row">
          <div class="ic">${ICONS.clock}</div>
          <div><label>Working Hours</label><div class="val">Mon – Sat, 7:00 AM – 8:00 PM</div></div>
        </div>
        <div style="margin-top:auto;padding-top:10px;">
          <a href="${MAP_DIRECTIONS_URL}" target="_blank" class="btn btn-primary" style="width:100%;justify-content:center;">Get Directions</a>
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
      <p>${SCHOOL.taglineEn}. Join today, drive tomorrow — be a responsible driver.</p>
    </div>
    <div>
      <h4>Quick Links</h4>
      <a href="#services">Services</a>
      <a href="#courses">Courses</a>
      <a href="#owner">Instructor</a>
      <a href="#reviews">Reviews</a>
    </div>
    <div>
      <h4>Services</h4>
      <a href="#services">LLR</a>
      <a href="#services">Driving Licence</a>
      <a href="#courses">Driving Training</a>
      <a href="#services">Licence Renewal</a>
    </div>
    <div>
      <h4>Get in Touch</h4>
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
    <h3 style="font-family:var(--f-display-en);color:var(--ink);font-weight:600;margin-bottom:6px;">Quick Enrollment</h3>
    <p style="color:var(--text-muted);font-size:13.5px;margin-bottom:20px;">We'll call you back within a few hours.</p>
    <form id="quickForm">
      <div class="field"><label>Name</label><input type="text" name="name" required/></div>
      <div class="field"><label>Phone</label><input type="tel" name="phone" required/></div>
      <div class="field">
        <label>Course</label>
        <select name="course" id="quickCourse">
          <option value="Two Wheeler">Two Wheeler</option>
          <option value="Four Wheeler">Four Wheeler</option>
        </select>
      </div>
      <button type="submit" class="btn btn-primary" style="width:100%;justify-content:center;">Submit</button>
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
  res.json({
    success: true,
    message: `Thank you ${name}! Your enrollment for ${entry.course} has been received. We will call you at ${phone} shortly.`,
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
  res.json({ success: true, message: `Thanks ${name}, we received your message and will reply soon!` });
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
