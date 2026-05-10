/* ==============================
   ARADHYA PORTFOLIO — script.js
============================== */

// ── LOADER ──────────────────────────────────────────
window.addEventListener('load', () => {
  setTimeout(() => {
    document.getElementById('loader').classList.add('hidden');
    document.body.style.overflow = '';
    animateHero();
  }, 1200);
});
document.body.style.overflow = 'hidden';

// ── CUSTOM CURSOR ─────────────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0, fX = 0, fY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
});

(function animateCursor() {
  fX += (mouseX - fX) * 0.12;
  fY += (mouseY - fY) * 0.12;
  follower.style.transform = `translate(${fX}px, ${fY}px)`;
  requestAnimationFrame(animateCursor);
})();

// ── NAVBAR SCROLL ─────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── HAMBURGER MENU ────────────────────────────────
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
  });
});

// ── TYPEWRITER ───────────────────────────────────
const roles = [
  'Web Developer',
  'Cybersecurity Enthusiast',
  'Freelancer',
  'UI/UX Craftsman',
  'Full-Stack Builder',
];
let rIdx = 0, cIdx = 0, deleting = false;
const tw = document.getElementById('typewriter');

function typewrite() {
  const word = roles[rIdx];
  if (!deleting) {
    tw.textContent = word.slice(0, ++cIdx);
    if (cIdx === word.length) { deleting = true; setTimeout(typewrite, 1800); return; }
  } else {
    tw.textContent = word.slice(0, --cIdx);
    if (cIdx === 0) { deleting = false; rIdx = (rIdx + 1) % roles.length; }
  }
  setTimeout(typewrite, deleting ? 55 : 90);
}
setTimeout(typewrite, 1400);

// ── HERO ANIMATE ─────────────────────────────────
function animateHero() {
  document.querySelectorAll('.line-inner').forEach((el, i) => {
    el.style.animationPlayState = 'running';
  });
}

// ── BACKGROUND CANVAS ─────────────────────────────
(function initCanvas() {
  const canvas = document.getElementById('bgCanvas');
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 10;
      this.r = Math.random() * 1.5 + 0.3;
      this.speed = Math.random() * 0.4 + 0.1;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.color = Math.random() > 0.5 ? '124,108,252' : '74,222,128';
    }
    update() {
      this.y -= this.speed;
      if (this.y < -10) this.reset(false);
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
      ctx.fill();
    }
  }

  for (let i = 0; i < 120; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
})();

// ── SCROLL REVEAL ─────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.style.transitionDelay = `${i * 0.08}s`;
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── SKILL BARS ────────────────────────────────────
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        setTimeout(() => {
          bar.style.width = bar.dataset.width + '%';
        }, 200);
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const skillsSection = document.getElementById('skills');
if (skillsSection) skillObserver.observe(skillsSection);

// ── SMOOTH SCROLL (nav links) ─────────────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ── ACTIVE NAV LINK ───────────────────────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

const activeLinkObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (link) link.classList.add('active');
    }
  });
}, { threshold: 0.5 });

sections.forEach(s => activeLinkObserver.observe(s));

// ── CONTACT FORM ──────────────────────────────────
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearErrors();
    if (!validate()) return;

    const btn = document.getElementById('submitBtn');
    btn.querySelector('.btn-text').style.display = 'none';
    btn.querySelector('.btn-loader').style.display = 'inline-block';
    btn.disabled = true;

    const formData = new FormData(form);

    try {
      const res = await fetch('db.php', {
        method: 'POST',
        body: formData,
      });
      const text = await res.text();
      let data;
      try { data = JSON.parse(text); } catch { data = { success: false, message: 'Server error.' }; }

      showStatus(data.success, data.message);
      if (data.success) form.reset();
    } catch (err) {
      showStatus(false, 'Network error. Please try again or email directly.');
    } finally {
      btn.querySelector('.btn-text').style.display = '';
      btn.querySelector('.btn-loader').style.display = 'none';
      btn.disabled = false;
    }
  });
}

function validate() {
  let valid = true;
  const name = document.getElementById('name');
  const email = document.getElementById('email');
  const message = document.getElementById('message');

  if (!name.value.trim() || name.value.trim().length < 2) {
    showError('nameError', name, 'Please enter your name (at least 2 characters).');
    valid = false;
  }
  if (!email.value.trim() || !isValidEmail(email.value.trim())) {
    showError('emailError', email, 'Please enter a valid email address.');
    valid = false;
  }
  if (!message.value.trim() || message.value.trim().length < 10) {
    showError('messageError', message, 'Message must be at least 10 characters.');
    valid = false;
  }
  return valid;
}

function isValidEmail(e) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

function showError(id, field, msg) {
  document.getElementById(id).textContent = msg;
  field.classList.add('error');
}

function clearErrors() {
  ['nameError','emailError','messageError'].forEach(id => {
    document.getElementById(id).textContent = '';
  });
  document.querySelectorAll('.form-group input, .form-group textarea').forEach(f => {
    f.classList.remove('error');
  });
  const status = document.getElementById('formStatus');
  status.style.display = 'none';
  status.className = 'form-status';
}

function showStatus(success, message) {
  const status = document.getElementById('formStatus');
  status.textContent = success ? '✓ ' + message : '✕ ' + message;
  status.className = 'form-status ' + (success ? 'success' : 'error');
}

// ── PROJECT CARD TILT ─────────────────────────────
document.querySelectorAll('.project-card, .service-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(600px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .4s ease';
    setTimeout(() => card.style.transition = '', 400);
  });
});

// ── STAGGER CHILDREN ON LOAD ──────────────────────
document.querySelectorAll('.about-right .about-card').forEach((el, i) => {
  el.style.transitionDelay = `${i * 0.1}s`;
});
