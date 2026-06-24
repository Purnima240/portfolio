// ============================================================
// HERO SIGNAL WAVE — generates an EMG-like waveform path
// ============================================================
(function buildHeroWave(){
  const path = document.getElementById('heroWavePath');
  if(!path) return;
  let d = 'M 0 150 ';
  const width = 1200, mid = 150;
  let x = 0;
  while(x < width){
    const seg = 40 + Math.random()*30;
    const spike = (Math.random() - 0.5) * 110;
    const cx1 = x + seg*0.3, cx2 = x + seg*0.6;
    d += `C ${cx1} ${mid+spike*0.6}, ${cx2} ${mid+spike}, ${x+seg} ${mid} `;
    x += seg;
  }
  path.setAttribute('d', d);
})();

// ============================================================
// MOBILE NAV TOGGLE
// ============================================================
const navToggle = document.getElementById('navToggle');
const navLinks = document.querySelector('.nav-links');
if(navToggle){
  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// ============================================================
// SCROLL REVEAL — IntersectionObserver driven
// ============================================================
const revealTargets = document.querySelectorAll(
  '.about-photo-wrap, .about-text, .exp-card, .edu-card, .proj-card, .skill-cat, .cert-card, .ach-card, .contact-form, .contact-info'
);
revealTargets.forEach(el => el.classList.add('reveal-base'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('is-visible');

      // trigger skill bars within this element
      if(entry.target.classList.contains('skill-cat')){
        animateBars(entry.target);
      }
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.18 });

revealTargets.forEach(el => revealObserver.observe(el));

// ============================================================
// SKILL BARS — animate width + count up percentage
// ============================================================
function animateBars(container){
  const rows = container.querySelectorAll('.skill-row');
  rows.forEach((row, i) => {
    const pct = parseInt(row.dataset.pct, 10) || 0;
    const fill = row.querySelector('.bar-fill');
    const pctLabel = row.querySelector('.bar-pct');
    setTimeout(() => {
      if(fill) fill.style.width = pct + '%';
      animateCount(pctLabel, pct);
    }, i * 90);
  });
}

function animateCount(el, target){
  if(!el) return;
  const duration = 1000;
  const start = performance.now();
  function tick(now){
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(eased * target) + '%';
    if(progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// ============================================================
// ACHIEVEMENT STAT COUNTERS
// ============================================================
const statNums = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10) || 0;
      const start = performance.now();
      const duration = 1200;
      function tick(now){
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if(progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      statObserver.unobserve(el);
    }
  });
}, { threshold: 0.5 });
statNums.forEach(el => statObserver.observe(el));

// ============================================================
// CONTACT FORM — mailto handoff + floating label support
// ============================================================
document.querySelectorAll('.field-group input, .field-group textarea').forEach(field => {
  field.setAttribute('placeholder', ' '); // enables :not(:placeholder-shown)
});

const contactForm = document.getElementById('contactForm');
if(contactForm){
  contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    const name = document.getElementById('cf-name').value;
    const email = document.getElementById('cf-email').value;
    const subject = document.getElementById('cf-subject').value;
    const message = document.getElementById('cf-message').value;

    const body = `From: ${name} (${email})%0D%0A%0D%0A${encodeURIComponent(message)}`;
    const mailto = `mailto:purnimaadhikari.10july@gmail.com?subject=${encodeURIComponent(subject || 'Portfolio Contact')}&body=${body}`;
    window.location.href = mailto;
  });
}

// ============================================================
// NAVBAR background intensify on scroll
// ============================================================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if(window.scrollY > 40){
    navbar.style.background = 'rgba(242,234,217,0.94)';
  } else {
    navbar.style.background = 'rgba(242,234,217,0.82)';
  }
}, { passive:true });
