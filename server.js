/**
 * =====================================================================
 *  NEW SARATHI MOTOR DRIVING TRAINING SCHOOL — FULL STACK WEBSITE
 * =====================================================================
 *  ONE FILE. Frontend (HTML/CSS/JS) + Backend (Express API) + Database
 *  (lightweight JSON file store — zero native build tools required).
 *
 *  HOW TO RUN (VS Code):
 *   1. Open this folder in VS Code.
 *   2. Make sure you also have "package.json" (provided alongside this
 *      file) in the same folder.
 *   3. In the VS Code terminal run:
 *          npm install
 *          npm start
 *   4. Open  http://localhost:3000  in your browser.
 *   5. Admin dashboard (view enquiries):
 *          http://localhost:3000/admin?key=sarathi123
 *      (Change ADMIN_KEY below before going live!)
 *
 *  DATABASE:
 *   Uses a simple JSON file "database.json" (auto-created) to store
 *   Enrollment & Contact form submissions. This keeps the project to a
 *   single dependency-free file you can run anywhere instantly.
 *   --> To upgrade to a real DB (SQLite/MySQL/Postgres/MongoDB) later,
 *       just swap out the readDB()/writeDB() functions below — every
 *       route already calls only those two functions.
 * =====================================================================
 */

const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_FILE = path.join(__dirname, "database.json");
const ADMIN_KEY = "sarathi123"; // 🔒 CHANGE THIS before deploying live

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* --------------------------------------------------------------------
   MINI "DATABASE" LAYER (JSON file based)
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
   BUSINESS DATA (edit these to update the whole site instantly)
-------------------------------------------------------------------- */
const SCHOOL = {
  name: "New Sarathi Motor Driving Training School",
  tagline: "Drive Today, Safe Tomorrow",
  kannadaTagline: "ಸುರಕ್ಷಿತ ಚಾಲನೆ – ಸುರಕ್ಷಿತ ಜೀವನ",
  phones: ["9008213100", "8884801548", "6362219547"],
  whatsapp: "918884801548",
  address:
    "Near Kustagi Road, Kudalasangameshwara Talkies Life Side, Sindhanur, Raichur District - 584128",
  services: [
    { icon: "🎓", title: "LLR", sub: "Learner's Licence (LLR)" },
    { icon: "🪪", title: "Driving Licence", sub: "LMV & MCWG" },
    { icon: "🛞", title: "Driving Training", sub: "Two Wheeler & Four Wheeler" },
    { icon: "🔄", title: "Licence Renewal", sub: "DL Renewal" },
  ],
  courses: [
    {
      type: "Two Wheeler",
      icon: "🏍️",
      points: ["Experienced trainers", "Practical training", "Safe driving skills"],
    },
    {
      type: "Four Wheeler",
      icon: "🚗",
      points: ["Practical training", "Safe driving", "Vehicle rules knowledge"],
    },
  ],
  highlights: [
    "Fast & Easy Process",
    "Friendly Service",
    "100% Genuine Guidance",
    "Your Trust, Our Success",
  ],
};

/* --------------------------------------------------------------------
   FRONTEND — rendered as a single HTML page (CSS + JS inline)
-------------------------------------------------------------------- */
function renderPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${SCHOOL.name} | Learn to Drive with Confidence</title>
<meta name="description" content="${SCHOOL.name} - Two Wheeler & Four Wheeler driving training, LLR, Driving Licence & Renewal services in Sindhanur, Raichur." />
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Playfair+Display:ital@1&display=swap" rel="stylesheet">
<style>
  :root{
    --navy:#0c1f4b;
    --navy-light:#123071;
    --red:#c8102e;
    --gold:#f4b400;
    --green:#128c3e;
    --white:#ffffff;
    --bg:#f6f7fb;
    --shadow: 0 10px 30px rgba(12,31,75,0.12);
  }
  *{margin:0;padding:0;box-sizing:border-box;}
  html{scroll-behavior:smooth;}
  body{
    font-family:'Poppins',sans-serif;
    background:var(--bg);
    color:#1b2340;
    overflow-x:hidden;
  }
  a{text-decoration:none;color:inherit;}
  ul{list-style:none;}
  img{max-width:100%;display:block;}
  .container{max-width:1200px;margin:0 auto;padding:0 24px;}

  /* ---------- Top strip ---------- */
  .topstrip{
    background:var(--navy);
    color:#dbe3ff;
    font-size:13px;
    padding:6px 0;
  }
  .topstrip .container{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;}
  .topstrip .kannada{color:var(--gold);font-weight:600;}
  .topstrip .contacts{display:flex;gap:16px;flex-wrap:wrap;}

  /* ---------- Navbar ---------- */
  nav{
    position:sticky;top:0;z-index:1000;
    background:rgba(255,255,255,0.92);
    backdrop-filter: blur(10px);
    box-shadow:0 2px 18px rgba(12,31,75,0.08);
  }
  nav .container{display:flex;align-items:center;justify-content:space-between;padding:12px 24px;}
  .brand{display:flex;align-items:center;gap:12px;font-weight:800;color:var(--navy);}
  .brand .logo-circle{
    width:48px;height:48px;border-radius:50%;
    background:conic-gradient(from 180deg, #ff9933, #ffffff, #128807, #ff9933);
    display:flex;align-items:center;justify-content:center;
    font-size:22px;box-shadow:var(--shadow);
  }
  .brand span.sub{display:block;font-size:11px;color:var(--red);font-weight:600;letter-spacing:.5px;}
  .navlinks{display:flex;gap:28px;align-items:center;font-weight:600;font-size:15px;}
  .navlinks a{position:relative;padding:4px 0;color:var(--navy);transition:.25s;}
  .navlinks a:hover{color:var(--red);}
  .navlinks a::after{content:"";position:absolute;left:0;bottom:-4px;height:2px;width:0;background:var(--red);transition:.3s;}
  .navlinks a:hover::after{width:100%;}
  .btn{
    display:inline-block;padding:12px 26px;border-radius:50px;font-weight:700;font-size:14px;
    cursor:pointer;border:none;transition:.3s;letter-spacing:.3px;
  }
  .btn-primary{background:var(--red);color:#fff;box-shadow:0 8px 20px rgba(200,16,46,0.35);}
  .btn-primary:hover{transform:translateY(-3px);box-shadow:0 12px 24px rgba(200,16,46,0.45);}
  .btn-gold{background:var(--gold);color:var(--navy);}
  .btn-gold:hover{transform:translateY(-3px);}
  .btn-outline{background:transparent;border:2px solid #fff;color:#fff;}
  .btn-outline:hover{background:#fff;color:var(--navy);}
  .menu-toggle{display:none;font-size:26px;background:none;border:none;color:var(--navy);cursor:pointer;}

  /* ---------- Hero ---------- */
  .hero{
    position:relative;
    background:
      radial-gradient(circle at 15% 20%, rgba(244,180,0,0.25), transparent 40%),
      radial-gradient(circle at 90% 80%, rgba(200,16,46,0.25), transparent 45%),
      linear-gradient(135deg, var(--navy) 0%, var(--navy-light) 60%, #1a3a8a 100%);
    color:#fff;
    padding:90px 0 110px;
    overflow:hidden;
  }
  .hero .container{display:flex;align-items:center;gap:50px;flex-wrap:wrap;}
  .hero-text{flex:1;min-width:320px;}
  .badge{
    display:inline-block;background:var(--gold);color:var(--navy);
    font-weight:700;font-size:13px;padding:8px 16px;border-radius:50px;
    margin-bottom:20px;letter-spacing:.4px;
  }
  .hero h1{
    font-size:clamp(34px,5vw,58px);
    font-weight:900;line-height:1.08;margin-bottom:18px;
    text-shadow:0 4px 24px rgba(0,0,0,0.25);
  }
  .hero h1 .accent{color:var(--red);-webkit-text-stroke:1px rgba(255,255,255,0.15);}
  .hero p.italic{
    font-family:'Playfair Display', serif;font-style:italic;
    font-size:20px;color:#cdd7ff;margin-bottom:28px;
  }
  .hero-ctas{display:flex;gap:16px;flex-wrap:wrap;margin-bottom:28px;}
  .hero-stats{display:flex;gap:34px;flex-wrap:wrap;margin-top:10px;}
  .hero-stats div h3{font-size:26px;color:var(--gold);font-weight:800;}
  .hero-stats div p{font-size:13px;color:#c6d0f5;}
  .hero-visual{flex:1;min-width:300px;display:flex;justify-content:center;position:relative;}
  .car-card{
    background:rgba(255,255,255,0.08);
    border:1px solid rgba(255,255,255,0.18);
    border-radius:24px;padding:40px;text-align:center;
    backdrop-filter:blur(6px);
    animation:float 4s ease-in-out infinite;
  }
  .car-card .emoji{font-size:120px;filter:drop-shadow(0 20px 20px rgba(0,0,0,0.35));}
  .l-plate{
    position:absolute;top:10px;right:20px;background:#fff;color:var(--red);
    font-weight:900;font-size:22px;padding:6px 14px;border-radius:8px;
    box-shadow:var(--shadow);transform:rotate(8deg);
  }
  @keyframes float{0%,100%{transform:translateY(0);}50%{transform:translateY(-14px);}}

  .wave{position:absolute;bottom:-2px;left:0;width:100%;line-height:0;}

  /* ---------- Section titles ---------- */
  .section{padding:90px 0;}
  .section-head{text-align:center;max-width:640px;margin:0 auto 50px;}
  .section-head .tag{
    color:var(--red);font-weight:700;letter-spacing:2px;font-size:13px;text-transform:uppercase;
  }
  .section-head h2{font-size:clamp(28px,4vw,40px);font-weight:800;color:var(--navy);margin-top:10px;}
  .section-head p{color:#5b6483;margin-top:12px;font-size:15px;}
  .divider{width:70px;height:4px;background:var(--gold);margin:16px auto 0;border-radius:4px;}

  /* ---------- Services ---------- */
  .grid-4{display:grid;grid-template-columns:repeat(4,1fr);gap:26px;}
  .service-card{
    background:#fff;border-radius:18px;padding:32px 22px;text-align:center;
    box-shadow:var(--shadow);transition:.35s;border-bottom:4px solid transparent;
  }
  .service-card:hover{transform:translateY(-10px);border-bottom-color:var(--red);}
  .service-card .icon{font-size:44px;margin-bottom:16px;}
  .service-card h3{color:var(--navy);font-size:18px;font-weight:700;margin-bottom:6px;}
  .service-card p{color:#6a7290;font-size:14px;}

  /* ---------- Courses ---------- */
  .courses-bg{background:linear-gradient(180deg,#fff, #eef1fb);}
  .grid-2{display:grid;grid-template-columns:repeat(2,1fr);gap:32px;}
  .course-card{
    background:var(--navy);color:#fff;border-radius:22px;padding:36px;
    position:relative;overflow:hidden;box-shadow:var(--shadow);
  }
  .course-card::before{
    content:"";position:absolute;top:-40px;right:-40px;width:160px;height:160px;
    background:radial-gradient(circle, rgba(244,180,0,0.35), transparent 70%);
  }
  .course-card .tab{
    display:inline-block;background:var(--red);padding:6px 16px;border-radius:50px;
    font-weight:700;font-size:12px;letter-spacing:1px;margin-bottom:18px;
  }
  .course-card .emoji{font-size:70px;margin-bottom:14px;}
  .course-card h3{font-size:26px;font-weight:800;margin-bottom:14px;}
  .course-card li{margin-bottom:8px;font-size:14.5px;color:#dbe3ff;display:flex;gap:8px;align-items:flex-start;}
  .course-card li::before{content:"✔";color:var(--gold);font-weight:700;}
  .course-card .btn{margin-top:22px;}

  /* ---------- Why us / highlights ---------- */
  .why{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:center;}
  .why-visual{
    background:linear-gradient(135deg,var(--red),#8f0d21);
    border-radius:24px;padding:50px;color:#fff;text-align:center;box-shadow:var(--shadow);
  }
  .why-visual .emoji{font-size:90px;}
  .why-visual h3{font-size:22px;margin-top:16px;font-weight:800;}
  .why ul{display:grid;gap:18px;}
  .why li{
    display:flex;align-items:center;gap:14px;background:#fff;padding:16px 20px;border-radius:14px;
    box-shadow:var(--shadow);font-weight:600;color:var(--navy);
  }
  .why li .tick{
    width:34px;height:34px;border-radius:50%;background:var(--green);color:#fff;
    display:flex;align-items:center;justify-content:center;flex-shrink:0;font-size:16px;
  }

  /* ---------- Testimonials ---------- */
  .testi-bg{background:var(--navy);color:#fff;}
  .testi-bg .section-head h2{color:#fff;}
  .testi-bg .section-head p{color:#c6d0f5;}
  .grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:26px;}
  .testi-card{
    background:rgba(255,255,255,0.06);border:1px solid rgba(255,255,255,0.14);
    border-radius:18px;padding:28px;
  }
  .testi-card .stars{color:var(--gold);margin-bottom:12px;letter-spacing:2px;}
  .testi-card p{color:#dbe3ff;font-size:14.5px;margin-bottom:18px;font-style:italic;}
  .testi-card .who{display:flex;align-items:center;gap:12px;}
  .avatar{
    width:42px;height:42px;border-radius:50%;background:var(--gold);color:var(--navy);
    display:flex;align-items:center;justify-content:center;font-weight:800;
  }
  .who b{display:block;font-size:14px;}
  .who span{font-size:12px;color:#a9b6e8;}

  /* ---------- Enroll + Contact ---------- */
  .form-section{display:grid;grid-template-columns:1fr 1fr;gap:50px;align-items:flex-start;}
  .form-card{
    background:#fff;border-radius:22px;padding:36px;box-shadow:var(--shadow);
  }
  .form-card h3{color:var(--navy);font-size:22px;font-weight:800;margin-bottom:6px;}
  .form-card p.small{color:#6a7290;font-size:13.5px;margin-bottom:22px;}
  .form-row{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;}
  .field{display:flex;flex-direction:column;gap:6px;margin-bottom:16px;}
  .field label{font-size:13px;font-weight:600;color:var(--navy);}
  .field input, .field select, .field textarea{
    padding:12px 14px;border-radius:10px;border:1.5px solid #dfe3f2;font-family:inherit;font-size:14px;
    transition:.2s;background:#fbfcff;
  }
  .field input:focus, .field select:focus, .field textarea:focus{outline:none;border-color:var(--red);background:#fff;}
  .form-msg{margin-top:14px;font-size:14px;font-weight:600;display:none;padding:10px 14px;border-radius:10px;}
  .form-msg.ok{background:#e6f7ea;color:var(--green);display:block;}
  .form-msg.err{background:#fdeaea;color:var(--red);display:block;}

  .info-card{background:var(--navy);color:#fff;border-radius:22px;padding:36px;box-shadow:var(--shadow);}
  .info-card h3{font-size:22px;font-weight:800;margin-bottom:20px;}
  .info-row{display:flex;gap:14px;align-items:flex-start;margin-bottom:20px;}
  .info-row .ic{
    width:42px;height:42px;background:var(--gold);color:var(--navy);border-radius:12px;
    display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;
  }
  .info-row div p{color:#c6d0f5;font-size:14px;}
  .map-frame{border-radius:14px;overflow:hidden;margin-top:10px;border:0;width:100%;height:220px;}

  /* ---------- Footer ---------- */
  footer{background:#081536;color:#c6d0f5;padding-top:60px;}
  .footer-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1.3fr;gap:40px;padding-bottom:40px;}
  .footer-grid h4{color:#fff;font-size:16px;margin-bottom:18px;}
  .footer-grid p, .footer-grid a{font-size:14px;color:#aab5e0;display:block;margin-bottom:10px;}
  .footer-grid a:hover{color:var(--gold);}
  .footer-bottom{
    border-top:1px solid rgba(255,255,255,0.08);text-align:center;padding:20px 0;font-size:13px;color:#7f8bc0;
  }

  /* ---------- Floating buttons ---------- */
  .floaters{position:fixed;bottom:26px;right:26px;display:flex;flex-direction:column;gap:14px;z-index:1200;}
  .fab{
    width:58px;height:58px;border-radius:50%;display:flex;align-items:center;justify-content:center;
    font-size:26px;color:#fff;box-shadow:0 10px 26px rgba(0,0,0,0.25);cursor:pointer;transition:.25s;
  }
  .fab:hover{transform:scale(1.1);}
  .fab.wa{background:#25d366;}
  .fab.call{background:var(--red);}

  /* ---------- Modal (enroll quick popup) ---------- */
  .modal-overlay{
    position:fixed;inset:0;background:rgba(8,15,40,0.6);z-index:2000;
    display:none;align-items:center;justify-content:center;padding:20px;
  }
  .modal-overlay.show{display:flex;}
  .modal-box{background:#fff;border-radius:20px;max-width:460px;width:100%;padding:34px;position:relative;animation:pop .25s ease;}
  @keyframes pop{from{transform:scale(.9);opacity:0;}to{transform:scale(1);opacity:1;}}
  .modal-close{position:absolute;top:16px;right:18px;font-size:22px;background:none;border:none;cursor:pointer;color:#888;}

  /* ---------- Responsive ---------- */
  @media(max-width:980px){
    .grid-4{grid-template-columns:repeat(2,1fr);}
    .grid-3{grid-template-columns:1fr;}
    .grid-2{grid-template-columns:1fr;}
    .why{grid-template-columns:1fr;}
    .form-section{grid-template-columns:1fr;}
    .footer-grid{grid-template-columns:1fr 1fr;}
  }
  @media(max-width:760px){
    .navlinks{
      position:fixed;top:70px;left:0;right:0;background:#fff;flex-direction:column;
      padding:20px;box-shadow:var(--shadow);transform:translateY(-150%);transition:.3s;
    }
    .navlinks.open{transform:translateY(0);}
    .menu-toggle{display:block;}
    .grid-4{grid-template-columns:1fr;}
    .form-row{grid-template-columns:1fr;}
    .footer-grid{grid-template-columns:1fr;}
    .topstrip .container{flex-direction:column;text-align:center;}
  }
</style>
</head>
<body>

<!-- TOP STRIP -->
<div class="topstrip">
  <div class="container">
    <span class="kannada">${SCHOOL.kannadaTagline}</span>
    <div class="contacts">
      ${SCHOOL.phones.map(p => `<span>📞 ${p}</span>`).join("")}
    </div>
  </div>
</div>

<!-- NAVBAR -->
<nav>
  <div class="container">
    <div class="brand">
      <div class="logo-circle">🚦</div>
      <div>
        ${SCHOOL.name.toUpperCase()}
        <span class="sub">TRAINING SCHOOL</span>
      </div>
    </div>
    <ul class="navlinks" id="navlinks">
      <li><a href="#services">Services</a></li>
      <li><a href="#courses">Courses</a></li>
      <li><a href="#why">Why Us</a></li>
      <li><a href="#testimonials">Reviews</a></li>
      <li><a href="#contact">Contact</a></li>
      <li><a href="#enroll" class="btn btn-primary" onclick="openModal()">Enroll Now</a></li>
    </ul>
    <button class="menu-toggle" onclick="document.getElementById('navlinks').classList.toggle('open')">☰</button>
  </div>
</nav>

<!-- HERO -->
<header class="hero">
  <div class="container">
    <div class="hero-text">
      <span class="badge">⭐ LEARN TO DRIVE – DRIVE WITH CONFIDENCE</span>
      <h1>${SCHOOL.name.replace("New Sarathi Motor Driving", "New Sarathi <span class='accent'>Motor Driving</span>")}</h1>
      <p class="italic">"${SCHOOL.tagline}"</p>
      <div class="hero-ctas">
        <button class="btn btn-primary" onclick="openModal()">🚗 Enroll Now</button>
        <a href="tel:+91${SCHOOL.phones[0]}" class="btn btn-outline">📞 Call Us</a>
      </div>
      <div class="hero-stats">
        <div><h3>2000+</h3><p>Students Trained</p></div>
        <div><h3>100%</h3><p>Genuine Guidance</p></div>
        <div><h3>3★</h3><p>Rated School</p></div>
      </div>
    </div>
    <div class="hero-visual">
      <div class="car-card">
        <div class="emoji">🚗</div>
      </div>
      <div class="l-plate">L</div>
    </div>
  </div>
  <svg class="wave" viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg"><path fill="#f6f7fb" d="M0,64L80,58.7C160,53,320,43,480,48C640,53,800,75,960,74.7C1120,75,1280,53,1360,42.7L1440,32L1440,100L0,100Z"></path></svg>
</header>

<!-- SERVICES -->
<section class="section" id="services">
  <div class="container">
    <div class="section-head">
      <span class="tag">Our Services</span>
      <h2>Everything You Need, In One Place</h2>
      <div class="divider"></div>
      <p>Only driving training & driving licence related services — fast, friendly and 100% genuine.</p>
    </div>
    <div class="grid-4">
      ${SCHOOL.services.map(s => `
      <div class="service-card">
        <div class="icon">${s.icon}</div>
        <h3>${s.title}</h3>
        <p>${s.sub}</p>
      </div>`).join("")}
    </div>
  </div>
</section>

<!-- COURSES -->
<section class="section courses-bg" id="courses">
  <div class="container">
    <div class="section-head">
      <span class="tag">Driving Training Classes</span>
      <h2>Choose Your Training Track</h2>
      <div class="divider"></div>
    </div>
    <div class="grid-2">
      ${SCHOOL.courses.map(c => `
      <div class="course-card">
        <span class="tab">${c.type.toUpperCase()}</span>
        <div class="emoji">${c.icon}</div>
        <h3>${c.type} Training</h3>
        <ul>
          ${c.points.map(p => `<li>${p}</li>`).join("")}
        </ul>
        <button class="btn btn-gold" onclick="openModal('${c.type}')">Enroll for ${c.type}</button>
      </div>`).join("")}
    </div>
  </div>
</section>

<!-- WHY US -->
<section class="section" id="why">
  <div class="container why">
    <div class="why-visual">
      <div class="emoji">🏆</div>
      <h3>Expert Trainers.<br/>Safe Driving.<br/>Better Future.</h3>
    </div>
    <ul>
      ${SCHOOL.highlights.map(h => `<li><span class="tick">✔</span> ${h}</li>`).join("")}
    </ul>
  </div>
</section>

<!-- TESTIMONIALS -->
<section class="section testi-bg" id="testimonials">
  <div class="container">
    <div class="section-head">
      <span class="tag" style="color:var(--gold)">Testimonials</span>
      <h2>What Our Students Say</h2>
      <div class="divider"></div>
    </div>
    <div class="grid-3">
      <div class="testi-card">
        <div class="stars">★★★★★</div>
        <p>"Very friendly trainers and genuine guidance. I got my licence without any hassle!"</p>
        <div class="who"><div class="avatar">R</div><div><b>Ravi Kumar</b><span>Four Wheeler Course</span></div></div>
      </div>
      <div class="testi-card">
        <div class="stars">★★★★★</div>
        <p>"Fast and easy process, from LLR to full licence. Highly recommended school in Sindhanur."</p>
        <div class="who"><div class="avatar">S</div><div><b>Sunita Patil</b><span>Two Wheeler Course</span></div></div>
      </div>
      <div class="testi-card">
        <div class="stars">★★★★★</div>
        <p>"Safe driving practices taught really well. Now I drive with full confidence."</p>
        <div class="who"><div class="avatar">M</div><div><b>Manjunath</b><span>Licence Renewal</span></div></div>
      </div>
    </div>
  </div>
</section>

<!-- ENROLL + CONTACT -->
<section class="section" id="enroll">
  <div class="container form-section">
    <div class="form-card">
      <h3>Enroll for Training</h3>
      <p class="small">Fill the form below and our team will contact you shortly.</p>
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
        <button type="submit" class="btn btn-primary" style="width:100%;">🚀 Submit Enrollment</button>
        <div class="form-msg" id="enrollMsg"></div>
      </form>
    </div>

    <div id="contact">
      <div class="info-card">
        <h3>Contact Information</h3>
        <div class="info-row"><div class="ic">📞</div><div><b>Call / WhatsApp</b><p>${SCHOOL.phones.join(" · ")}</p></div></div>
        <div class="info-row"><div class="ic">📍</div><div><b>Address</b><p>${SCHOOL.address}</p></div></div>
        <div class="info-row"><div class="ic">🕒</div><div><b>Working Hours</b><p>Mon – Sat: 7:00 AM – 8:00 PM</p></div></div>
        <div class="map-frame" style="background:linear-gradient(135deg,#1a3a8a,#0c1f4b);display:flex;align-items:center;justify-content:center;color:#fff;font-weight:700;">📍 Sindhanur, Raichur District</div>
      </div>

      <div class="form-card" style="margin-top:26px;">
        <h3>Quick Message</h3>
        <p class="small">Have a question? Send us a message directly.</p>
        <form id="contactForm">
          <div class="field"><label>Name</label><input type="text" name="name" required/></div>
          <div class="field"><label>Phone</label><input type="tel" name="phone" required/></div>
          <div class="field"><label>Message</label><textarea name="message" rows="3" required></textarea></div>
          <button type="submit" class="btn btn-gold" style="width:100%;">Send Message</button>
          <div class="form-msg" id="contactMsg"></div>
        </form>
      </div>
    </div>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="container footer-grid">
    <div>
      <h4>${SCHOOL.name}</h4>
      <p>${SCHOOL.tagline} — ${SCHOOL.kannadaTagline}</p>
      <p>Join Today, Drive Tomorrow. Be a responsible driver.</p>
    </div>
    <div>
      <h4>Quick Links</h4>
      <a href="#services">Services</a>
      <a href="#courses">Courses</a>
      <a href="#why">Why Us</a>
      <a href="#testimonials">Reviews</a>
    </div>
    <div>
      <h4>Services</h4>
      ${SCHOOL.services.map(s => `<a href="#services">${s.title}</a>`).join("")}
    </div>
    <div>
      <h4>Get in Touch</h4>
      ${SCHOOL.phones.map(p => `<a href="tel:+91${p}">📞 ${p}</a>`).join("")}
      <p>${SCHOOL.address}</p>
    </div>
  </div>
  <div class="footer-bottom">© ${new Date().getFullYear()} ${SCHOOL.name}. All rights reserved.</div>
</footer>

<!-- FLOATING BUTTONS -->
<div class="floaters">
  <a class="fab wa" href="https://wa.me/${SCHOOL.whatsapp}" target="_blank" title="WhatsApp Us">💬</a>
  <a class="fab call" href="tel:+91${SCHOOL.phones[0]}" title="Call Us">📞</a>
</div>

<!-- QUICK ENROLL MODAL -->
<div class="modal-overlay" id="modalOverlay">
  <div class="modal-box">
    <button class="modal-close" onclick="closeModal()">✕</button>
    <h3 style="color:var(--navy);font-weight:800;margin-bottom:10px;">Quick Enrollment</h3>
    <p style="color:#6a7290;font-size:13.5px;margin-bottom:20px;">We'll call you back within a few hours.</p>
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
      <button type="submit" class="btn btn-primary" style="width:100%;">Submit</button>
      <div class="form-msg" id="quickMsg"></div>
    </form>
  </div>
</div>

<script>
  // ---------- Mobile nav ----------
  document.querySelectorAll('.navlinks a').forEach(a=>{
    a.addEventListener('click', ()=> document.getElementById('navlinks').classList.remove('open'));
  });

  // ---------- Modal ----------
  function openModal(course){
    document.getElementById('modalOverlay').classList.add('show');
    if(course) document.getElementById('quickCourse').value = course;
  }
  function closeModal(){
    document.getElementById('modalOverlay').classList.remove('show');
  }
  document.getElementById('modalOverlay').addEventListener('click', (e)=>{
    if(e.target.id === 'modalOverlay') closeModal();
  });

  // ---------- Helper to submit forms to backend ----------
  async function submitForm(formEl, endpoint, msgEl, extra){
    formEl.addEventListener('submit', async (e)=>{
      e.preventDefault();
      const data = Object.fromEntries(new FormData(formEl).entries());
      Object.assign(data, extra || {});
      msgEl.className = 'form-msg';
      msgEl.style.display = 'none';
      try{
        const res = await fetch(endpoint, {
          method:'POST',
          headers:{'Content-Type':'application/json'},
          body: JSON.stringify(data)
        });
        const result = await res.json();
        if(result.success){
          msgEl.textContent = result.message || 'Submitted successfully! We will contact you soon.';
          msgEl.className = 'form-msg ok';
          formEl.reset();
        } else {
          msgEl.textContent = result.message || 'Something went wrong. Please try again.';
          msgEl.className = 'form-msg err';
        }
      }catch(err){
        msgEl.textContent = 'Network error. Please check your connection.';
        msgEl.className = 'form-msg err';
      }
    });
  }

  submitForm(document.getElementById('enrollForm'), '/api/enroll', document.getElementById('enrollMsg'));
  submitForm(document.getElementById('contactForm'), '/api/contact', document.getElementById('contactMsg'));
  submitForm(document.getElementById('quickForm'), '/api/enroll', document.getElementById('quickMsg'));

  // Close modal on success after short delay
  document.getElementById('quickForm').addEventListener('submit', ()=>{
    setTimeout(()=>{ closeModal(); }, 1800);
  });
</script>
</body>
</html>`;
}

/* --------------------------------------------------------------------
   ADMIN DASHBOARD PAGE
-------------------------------------------------------------------- */
function renderAdmin(db) {
  const rows = (arr, type) =>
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
<html><head><meta charset="UTF-8"/><title>Admin Dashboard - ${SCHOOL.name}</title>
<style>
  body{font-family:Poppins,Arial,sans-serif;background:#f6f7fb;margin:0;padding:30px;color:#1b2340;}
  h1{color:#0c1f4b;}
  .stats{display:flex;gap:20px;margin:20px 0 30px;}
  .stat{background:#0c1f4b;color:#fff;padding:20px 30px;border-radius:14px;}
  .stat h2{font-size:28px;color:#f4b400;}
  table{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 8px 20px rgba(0,0,0,0.08);margin-bottom:40px;}
  th,td{padding:12px 14px;text-align:left;border-bottom:1px solid #eee;font-size:14px;}
  th{background:#0c1f4b;color:#fff;}
  tr:hover{background:#f6f7fb;}
  h2.section-title{color:#c8102e;margin:30px 0 10px;}
</style>
</head>
<body>
  <h1>🚦 ${SCHOOL.name} — Admin Dashboard</h1>
  <div class="stats">
    <div class="stat"><h2>${db.enrollments.length}</h2><p>Total Enrollments</p></div>
    <div class="stat"><h2>${db.contacts.length}</h2><p>Total Contact Messages</p></div>
  </div>

  <h2 class="section-title">📋 Enrollment Submissions</h2>
  <table>
    <tr><th>ID</th><th>Name</th><th>Phone</th><th>Course</th><th>Message</th><th>Date</th></tr>
    ${rows(db.enrollments) || "<tr><td colspan='6'>No enrollments yet</td></tr>"}
  </table>

  <h2 class="section-title">✉️ Contact Messages</h2>
  <table>
    <tr><th>ID</th><th>Name</th><th>Phone</th><th>Extra</th><th>Message</th><th>Date</th></tr>
    ${rows(db.contacts) || "<tr><td colspan='6'>No messages yet</td></tr>"}
  </table>
</body></html>`;
}

/* --------------------------------------------------------------------
   ROUTES
-------------------------------------------------------------------- */

// Frontend
app.get("/", (req, res) => {
  res.send(renderPage());
});

// Admin dashboard (protected with a simple key — replace with real auth for production)
app.get("/admin", (req, res) => {
  if (req.query.key !== ADMIN_KEY) {
    return res
      .status(401)
      .send(
        "<h2 style='font-family:sans-serif'>401 Unauthorized</h2><p style='font-family:sans-serif'>Add ?key=YOUR_ADMIN_KEY to the URL.</p>"
      );
  }
  const db = readDB();
  res.send(renderAdmin(db));
});

// API: Enroll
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

// API: Contact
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

// API: raw data (for future dashboards / integrations)
app.get("/api/stats", (req, res) => {
  const db = readDB();
  res.json({
    totalEnrollments: db.enrollments.length,
    totalContacts: db.contacts.length,
  });
});

/* --------------------------------------------------------------------
   START SERVER
-------------------------------------------------------------------- */
app.listen(PORT, () => {
  console.log(`\n🚦 ${SCHOOL.name} website running!`);
  console.log(`   ➜ Website : http://localhost:${PORT}`);
  console.log(`   ➜ Admin   : http://localhost:${PORT}/admin?key=${ADMIN_KEY}\n`);
});
