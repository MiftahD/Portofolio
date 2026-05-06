/* ============================================
   PORTFOLIO — Muhammad Miftah Darussalam
   script.js
   ============================================ */

// ── CUSTOM CURSOR ──────────────────────────
const cursor    = document.getElementById('cursor');
const ring      = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
});

function animCursor() {
  rx += (mx - rx) * 0.18;
  ry += (my - ry) * 0.18;
  if (cursor) cursor.style.transform = `translate(${mx - 5}px, ${my - 5}px)`;
  if (ring)   ring.style.transform   = `translate(${rx - 18}px, ${ry - 18}px)`;
  requestAnimationFrame(animCursor);
}
animCursor();

// Scale ring on interactive elements
document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card').forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (ring) ring.style.transform += ' scale(1.5)';
  });
});


// ── NAVBAR SCROLL ──────────────────────────
window.addEventListener('scroll', () => {
  const nav = document.getElementById('navbar');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});


// ── MOBILE MENU ────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.getElementById('mobileClose');

if (hamburger)  hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
if (mobileClose) mobileClose.addEventListener('click', closeMobile);

function closeMobile() {
  if (mobileMenu) mobileMenu.classList.remove('open');
}


// ── TYPING EFFECT ──────────────────────────
const phrases = [
  'Software Engineer',
  'Cloud Computing Engineer',
  'AI Technology Enthusiast',
  'Problem Solver'
];

let phraseIndex = 0;
let charIndex   = 0;
let isDeleting  = false;

function typeLoop() {
  const el = document.getElementById('typedText');
  if (!el) return;

  const phrase = phrases[phraseIndex];

  if (!isDeleting) {
    // Typing forward
    el.textContent = phrase.slice(0, ++charIndex);
    if (charIndex === phrase.length) {
      isDeleting = true;
      setTimeout(typeLoop, 1800); // pause before deleting
      return;
    }
    setTimeout(typeLoop, 70);
  } else {
    // Deleting
    el.textContent = phrase.slice(0, --charIndex);
    if (charIndex === 0) {
      isDeleting   = false;
      phraseIndex  = (phraseIndex + 1) % phrases.length;
      setTimeout(typeLoop, 300); // pause before next phrase
      return;
    }
    setTimeout(typeLoop, 40);
  }
}

typeLoop();


// ── SCROLL REVEAL ──────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));


// ── CONTACT FORM ───────────────────────────
function handleForm(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  if (!btn) return;

  // Tampilkan feedback sukses
  btn.textContent       = '✓ Pesan Terkirim!';
  btn.style.background  = '#059669';

  // Reset setelah 3 detik
  setTimeout(() => {
    btn.textContent      = 'Kirim Pesan →';
    btn.style.background = '';
  }, 3000);
}
