/* ─── PAGE LOADER ─── */
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  const chars = document.querySelectorAll('.loader-text span');
  chars.forEach((c, i) => { c.style.animationDelay = `${i * 0.08}s`; });
  setTimeout(() => { loader.classList.add('hidden'); }, 1800);
});

/* ─── PARTICLES ─── */
function createParticles() {
  const container = document.createElement('div');
  container.className = 'particles';
  document.body.appendChild(container);
  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    p.style.cssText = `
      width:${size}px; height:${size}px;
      left:${Math.random()*100}%;
      animation-duration:${Math.random()*15+10}s;
      animation-delay:${Math.random()*10}s;
      opacity:0;
    `;
    container.appendChild(p);
  }
}
createParticles();

/* ─── CUSTOM CURSOR ─── */
const cursor = document.getElementById('cursor');
const ring   = document.getElementById('cursorRing');
let mx=0, my=0, rx=0, ry=0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
document.addEventListener('mousedown', () => cursor.classList.add('clicking'));
document.addEventListener('mouseup',   () => cursor.classList.remove('clicking'));

function animateCursor() {
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
  rx += (mx - rx) * 0.1;
  ry += (my - ry) * 0.1;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

document.querySelectorAll('a, button, .skill-card, .fact-item').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '6px'; cursor.style.height = '6px';
    ring.style.width = '54px'; ring.style.height = '54px';
    ring.style.borderColor = 'var(--accent2)';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '10px'; cursor.style.height = '10px';
    ring.style.width = '36px'; ring.style.height = '36px';
    ring.style.borderColor = 'var(--accent)';
  });
});

/* ─── SCROLL PROGRESS BAR ─── */
const bar = document.createElement('div');
bar.id = 'progress-bar';
document.body.appendChild(bar);

window.addEventListener('scroll', () => {
  const pct = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100;
  bar.style.width = pct + '%';
});

/* ─── NAV SHRINK ON SCROLL ─── */
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

/* ─── SCROLL REVEAL (multi-direction) ─── */
const revealEls = document.querySelectorAll('.reveal');
revealEls.forEach((el, i) => {
  if (i % 3 === 1) el.classList.add('from-left');
  else if (i % 3 === 2) el.classList.add('from-right');
});
const revObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 100);
      revObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revObs.observe(el));

/* ─── NAV ACTIVE HIGHLIGHT ─── */
const sections  = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let cur = '';
  sections.forEach(s => { if (window.scrollY >= s.offsetTop - 220) cur = s.id; });
  navLinks.forEach(a => {
    const active = a.getAttribute('href') === '#' + cur;
    a.style.color = active ? 'var(--accent)' : '';
  });
});

/* ─── COUNTER ANIMATION ─── */
function animateCounter(el, target) {
  let start = 0;
  const dur = 1500;
  const step = timestamp => {
    if (!start) start = timestamp;
    const progress = Math.min((timestamp - start) / dur, 1);
    const ease = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.floor(ease * target) + '+';
    if (progress < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const statsObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      document.querySelectorAll('.stat-num').forEach(el => {
        const val = parseInt(el.textContent);
        animateCounter(el, val);
      });
      statsObs.disconnect();
    }
  });
}, { threshold: 0.5 });
const statsEl = document.querySelector('.hero-stats');
if (statsEl) statsObs.observe(statsEl);

/* ─── SKILL TAGS STAGGER ─── */
document.querySelectorAll('.skill-card').forEach(card => {
  const tags = card.querySelectorAll('.skill-tag');
  card.addEventListener('mouseenter', () => {
    tags.forEach((tag, i) => {
      tag.style.transitionDelay = `${i * 40}ms`;
    });
  });
  card.addEventListener('mouseleave', () => {
    tags.forEach(tag => { tag.style.transitionDelay = '0ms'; });
  });
});

/* ─── TILT EFFECT ON PHOTO ─── */
const photoWrap = document.querySelector('.hero-photo-wrap');
if (photoWrap) {
  photoWrap.addEventListener('mousemove', e => {
    const rect = photoWrap.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    photoWrap.style.transform = `perspective(600px) rotateY(${x*10}deg) rotateX(${-y*10}deg)`;
  });
  photoWrap.addEventListener('mouseleave', () => {
    photoWrap.style.transform = 'perspective(600px) rotateY(0deg) rotateX(0deg)';
    photoWrap.style.transition = 'transform 0.5s cubic-bezier(0.22,1,0.36,1)';
  });
  photoWrap.addEventListener('mouseenter', () => {
    photoWrap.style.transition = 'transform 0.1s';
  });
}

/* ─── MAGNETIC BUTTONS ─── */
document.querySelectorAll('.btn-primary, .btn-outline').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top  - rect.height / 2;
    btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15 - 3}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = 'translate(0,0)';
    btn.style.transition = 'transform 0.5s cubic-bezier(0.22,1,0.36,1)';
  });
  btn.addEventListener('mouseenter', () => {
    btn.style.transition = 'transform 0.1s, box-shadow 0.4s, background 0.4s';
  });
});

/* ─── SOCIAL LINKS MAGNETIC ─── */
document.querySelectorAll('.social-link').forEach(btn => {
  btn.addEventListener('mousemove', e => {
    const rect = btn.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top  - rect.height / 2;
    btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1 - 4}px)`;
  });
  btn.addEventListener('mouseleave', () => {
    btn.style.transform = '';
    btn.style.transition = 'all 0.5s cubic-bezier(0.22,1,0.36,1)';
  });
  btn.addEventListener('mouseenter', () => {
    btn.style.transition = 'transform 0.1s, box-shadow 0.4s, border-color 0.4s, color 0.4s';
  });
});

/* ─── GLITCH on NAV LOGO ─── */
const logo = document.querySelector('.nav-logo');
if (logo) {
  logo.addEventListener('mouseenter', () => {
    logo.style.animation = 'none';
    let count = 0;
    const glitch = setInterval(() => {
      logo.style.textShadow = count % 2 === 0
        ? '2px 0 var(--accent2), -2px 0 var(--accent)'
        : 'none';
      count++;
      if (count > 5) { clearInterval(glitch); logo.style.textShadow = 'none'; }
    }, 60);
  });
}

/* ─── SMOOTH SECTION TRANSITION GLOW ─── */
const sectionObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.transition = 'background 0.6s ease';
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('section').forEach(s => sectionObs.observe(s));