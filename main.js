// ============ Mobile nav ============
const navlinks = document.getElementById('navlinks');
document.getElementById('menuToggle')?.addEventListener('click', () => navlinks.classList.toggle('open'));
document.querySelectorAll('.navlinks a').forEach(a => a.addEventListener('click', () => navlinks.classList.remove('open')));

// ============ Hero slideshow ============
(function heroSlides(){
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dots button');
  if(!slides.length) return;
  let i = 0;
  function show(idx){
    slides.forEach(s => s.classList.remove('active'));
    dots.forEach(d => d.classList.remove('active'));
    slides[idx].classList.add('active');
    dots[idx]?.classList.add('active');
    i = idx;
  }
  show(0);
  dots.forEach((d, idx) => d.addEventListener('click', () => show(idx)));
  setInterval(() => show((i + 1) % slides.length), 5000);
})();

// ============ Scroll reveal ============
(function scrollReveal(){
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
})();

// ============ Modal ============
function openModal(course){
  document.getElementById('modalOverlay').classList.add('show');
  if(course) document.getElementById('quickCourse').value = course;
}
function closeModal(){
  document.getElementById('modalOverlay').classList.remove('show');
}
document.getElementById('modalOverlay')?.addEventListener('click', (e) => {
  if(e.target.id === 'modalOverlay') closeModal();
});

// ============ Form submission helper ============
function submitForm(formEl, endpoint, msgEl, onSuccess){
  if(!formEl) return;
  formEl.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(formEl).entries());
    msgEl.className = 'form-msg';
    msgEl.style.display = 'none';
    const submitBtn = formEl.querySelector('button[type="submit"]');
    const originalText = submitBtn ? submitBtn.textContent : '';
    if(submitBtn){ submitBtn.disabled = true; submitBtn.textContent = 'Sending...'; }
    try{
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      if(result.success){
        msgEl.textContent = result.message || 'Submitted successfully!';
        msgEl.className = 'form-msg ok';
        formEl.reset();
        if(onSuccess) onSuccess();
      } else {
        msgEl.textContent = result.message || 'Something went wrong. Please try again.';
        msgEl.className = 'form-msg err';
      }
    }catch(err){
      msgEl.textContent = 'Network error. Please check your connection and try again.';
      msgEl.className = 'form-msg err';
    }finally{
      if(submitBtn){ submitBtn.disabled = false; submitBtn.textContent = originalText; }
    }
  });
}

submitForm(document.getElementById('enrollForm'), '/api/enroll', document.getElementById('enrollMsg'));
submitForm(document.getElementById('contactForm'), '/api/contact', document.getElementById('contactMsg'));
submitForm(document.getElementById('quickForm'), '/api/enroll', document.getElementById('quickMsg'), () => {
  setTimeout(closeModal, 1600);
});
