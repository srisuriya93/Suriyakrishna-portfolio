/**
 * SURIYA KRISHNA — FUTURE DIGITAL LAB 2030
 * Main JavaScript Controller
 * All features: cursor, preloader, nav, Three.js, scroll-reveal,
 *               counters, project filters, modal, AI chat, contact form
 */

'use strict';

/* ═══════════════════════════════════════════
   PROJECT DATA
   ═══════════════════════════════════════════ */
const PROJECTS = {
  'dream-cars': {
    emoji: '🚗',
    category: 'Frontend',
    title: 'Car Rental',
    desc: 'A premium automotive booking platform built with Django and MySQL. Features a full vehicle catalogue with filtering, booking flow, user authentication, admin dashboard, and responsive design. Built with performance-first architecture.',
    tech: ['Python', 'Django', 'MySQL', 'JavaScript', 'Bootstrap', 'REST API'],
    links: [{ label: 'GitHub', href: '#' }, { label: 'Live Demo', href: '#' }],
  },
  'student-mgmt': {
    emoji: '🎓',
    category: 'Python · Database',
    title: 'Student Management System',
    desc: 'A comprehensive academic management platform with Django backend and MySQL. Includes student records, attendance tracking, grade management, teacher dashboards, and exportable reports with Chart.js visualisations.',
    tech: ['Python', 'Django', 'MySQL', 'Chart.js', 'HTML5', 'CSS3'],
    links: [{ label: 'GitHub', href: '#' }, { label: 'Case Study', href: '#' }],
  },
  'ai-assistant': {
    emoji: '🤖',
    category: 'AI · Python',
    title: 'AI Portfolio Assistant',
    desc: 'An intelligent chatbot that understands natural language queries about Suriya\'s portfolio — projects, skills, pricing, and availability. Built with Django REST backend, AI API integration, and context-aware response generation. Credentials are kept server-side using environment variables.',
    tech: ['Python', 'Django', 'AI API', 'JavaScript', 'REST', 'WebSockets'],
    links: [{ label: 'Live Chat', href: '#' }, { label: 'GitHub', href: '#' }],
  },
  'brand-identity': {
    emoji: '💎',
    category: 'Branding · Identity',
    title: 'Brand Identity System',
    desc: 'A complete visual identity project — primary logo, logo variations, colour palette with hex codes, typography pairings, stationery mockups, and a comprehensive brand guideline PDF. Designed in CorelDRAW and Figma.',
    tech: ['CorelDRAW', 'Figma', 'Adobe Illustrator', 'Typography', 'Print Design'],
    links: [{ label: 'Behance', href: '#' }, { label: 'View PDF', href: '#' }],
  },
  'auto-posters': {
    emoji: '🏎️',
    category: 'Design · Poster Art',
    title: 'Automotive Design Collection',
    desc: 'A premium series of cinematic automotive posters featuring exotic vehicles, dramatic lighting compositions, and high-impact typography. Designed for print (300 DPI) and digital. Each poster tells a unique story through visual design.',
    tech: ['CorelDRAW', 'Photoshop', 'Typography', 'Colour Theory', 'Print Ready'],
    links: [{ label: 'Behance', href: '#' }, { label: 'Instagram', href: '#' }],
  },
  'portfolio-design': {
    emoji: '🖥️',
    category: 'UI/UX · Creative Dev',
    title: 'Creative Portfolio UI',
    desc: 'The futuristic dark UI design system you\'re currently experiencing — custom CSS design tokens, Three.js 3D hero scene, GSAP scroll animations, glassmorphism components, and a fully interactive AI chatbot. Built from scratch without any CSS framework.',
    tech: ['Figma', 'Three.js', 'GSAP', 'CSS3', 'JavaScript', 'HTML5'],
    links: [{ label: 'You\'re Here', href: '#' }, { label: 'Figma', href: '#' }],
  },
};

/* ═══════════════════════════════════════════
   AI CHAT RESPONSES
   ═══════════════════════════════════════════ */
const AI_RESPONSES = {
  skills: 'Suriya specialises in **Python & Django** for full-stack development, **MySQL & MongoDB** for databases, **HTML/CSS/JavaScript** with Three.js and GSAP for the frontend, and **CorelDRAW/Figma** for graphic design and branding. He also integrates AI APIs and builds intelligent web applications.',
  projects: 'Suriya has built 6 featured projects: 🚗 **Dream Cars** (automotive booking), 🎓 **Student Management System**, 🤖 **AI Portfolio Assistant**, 💎 **Brand Identity System**, 🏎️ **Automotive Poster Collection**, and 🖥️ **This Portfolio** itself! Scroll up to explore them.',
  hire: 'You can reach Suriya via the **Contact section** below, or email him directly. He\'s available for freelance projects, collaborations, and full-time opportunities. Response time is within 24 hours! 🚀',
  tech: 'Tech stack: **Python, Django, Django REST Framework** · **MySQL, MongoDB** · **HTML5, CSS3, JavaScript** · **Three.js, GSAP** · **CorelDRAW, Figma, Photoshop** · **Git, Linux**.',
  experience: 'Suriya has 3+ years of coding experience, working as a freelance AI Creative Developer since 2025, with prior work in full-stack Python projects and graphic design for clients in the automotive, tech, and creative industries.',
  contact: 'You can reach Suriya at **suriyakrishna@email.com** or use the contact form in the Contact section. He\'s based in India 🇮🇳 and responds within 24 hours.',
  services: 'Services include: 💻 **Full Stack Development**, 🤖 **AI Integration**, 🎨 **UI/UX Design**, 💎 **Brand Identity**, 🎬 **Creative Poster Design**, and 🚀 **Web Performance & SEO**.',
  default: 'That\'s a great question! For detailed info, feel free to browse the portfolio sections above, or drop a message in the Contact form. Suriya will get back to you within 24 hours! 🙌',
};

function getAIResponse(input) {
  const q = input.toLowerCase();
  if (q.includes('skill') || q.includes('know') || q.includes('expert')) return AI_RESPONSES.skills;
  if (q.includes('project') || q.includes('work') || q.includes('portfolio') || q.includes('show')) return AI_RESPONSES.projects;
  if (q.includes('hire') || q.includes('available') || q.includes('freelan') || q.includes('job')) return AI_RESPONSES.hire;
  if (q.includes('tech') || q.includes('stack') || q.includes('language') || q.includes('framework') || q.includes('tool')) return AI_RESPONSES.tech;
  if (q.includes('experience') || q.includes('year') || q.includes('career')) return AI_RESPONSES.experience;
  if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('message')) return AI_RESPONSES.contact;
  if (q.includes('service') || q.includes('offer') || q.includes('provide') || q.includes('do')) return AI_RESPONSES.services;
  if (q.includes('hello') || q.includes('hi') || q.includes('hey')) return '👋 Hello! I\'m Suriya\'s AI assistant. Ask me about his skills, projects, services, or how to contact him!';
  if (q.includes('design') || q.includes('graphic')) return 'Suriya excels at **graphic design & branding** — logo systems, automotive posters, UI/UX in Figma, and creating futuristic visual experiences like this portfolio! 🎨';
  if (q.includes('python') || q.includes('django')) return 'Python & Django are Suriya\'s primary development tools. He builds full-stack apps with Django REST APIs, MySQL databases, and clean production-ready code. 🐍';
  return AI_RESPONSES.default;
}

/* ═══════════════════════════════════════════
   DOM READY
   ═══════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCursor();
  initNavbar();
  initScrollReveal();
  initCounters();
  initProjectFilters();
  initAIChat();
  initScrollTop();
  initHeroParticles();
  initThreeJS();
});

/* ═══════════════════════════════════════════
   PRELOADER
   ═══════════════════════════════════════════ */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('loaded'), 1800);
  });
  // Failsafe
  setTimeout(() => preloader && preloader.classList.add('loaded'), 3500);
}

/* ═══════════════════════════════════════════
   CUSTOM CURSOR
   ═══════════════════════════════════════════ */
function initCursor() {
  const dot = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;

  let mouseX = 0, mouseY = 0;
  let ringX = 0, ringY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    dot.style.transform = `translate(${mouseX - 4}px, ${mouseY - 4}px)`;
  });

  function animateRing() {
    ringX += (mouseX - ringX - 18) * 0.12;
    ringY += (mouseY - ringY - 18) * 0.12;
    ring.style.transform = `translate(${ringX}px, ${ringY}px)`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  const hoverEls = document.querySelectorAll('a, button, .project-card, .skill-card, .service-card');
  hoverEls.forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('hovering'));
    el.addEventListener('mouseleave', () => ring.classList.remove('hovering'));
  });
}

/* ═══════════════════════════════════════════
   NAVBAR
   ═══════════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const links = document.querySelectorAll('.nav-link');

  // Scroll behaviour
  window.addEventListener('scroll', () => {
    if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveNavLink();
  });

  // Mobile toggle
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });
    // Close on link click
    links.forEach((link) => {
      link.addEventListener('click', () => {
        toggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });
  }
}

function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY = window.scrollY + 120;
  sections.forEach((section) => {
    const link = document.querySelector(`.nav-link[href="#${section.id}"]`);
    if (!link) return;
    const top = section.offsetTop;
    const height = section.offsetHeight;
    link.classList.toggle('active', scrollY >= top && scrollY < top + height);
  });
}

/* ═══════════════════════════════════════════
   SCROLL REVEAL
   ═══════════════════════════════════════════ */
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );
  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
}

/* ═══════════════════════════════════════════
   STATS COUNTER
   ═══════════════════════════════════════════ */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!counters.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.getAttribute('data-target'), 10);
      let current = 0;
      const step = Math.ceil(target / 60);
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target + (target === 100 ? '' : '+');
          clearInterval(timer);
        } else {
          el.textContent = current;
        }
      }, 25);
      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach((el) => observer.observe(el));
}

/* ═══════════════════════════════════════════
   PROJECT FILTERS
   ═══════════════════════════════════════════ */
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');
      cards.forEach((card) => {
        const categories = card.getAttribute('data-category') || '';
        const show = filter === 'all' || categories.includes(filter);
        card.style.opacity = show ? '1' : '0';
        card.style.transform = show ? 'scale(1)' : 'scale(0.9)';
        card.style.transition = 'all 0.4s ease';
        setTimeout(() => { card.classList.toggle('hidden', !show); }, show ? 0 : 400);
        if (show) card.classList.remove('hidden');
      });
    });
  });
}

/* ═══════════════════════════════════════════
   PROJECT MODAL
   ═══════════════════════════════════════════ */
function openModal(id) {
  const data = PROJECTS[id];
  if (!data) return;

  document.getElementById('modalThumb').textContent = data.emoji;
  document.getElementById('modalCategory').textContent = data.category;
  document.getElementById('modalTitle').textContent = data.title;
  document.getElementById('modalDesc').textContent = data.desc;

  const techEl = document.getElementById('modalTech');
  techEl.innerHTML = data.tech
    .map((t) => `<span style="font-family:var(--font-mono);font-size:.72rem;padding:5px 12px;border-radius:12px;background:var(--bg-elevated);border:1px solid var(--border-light);color:var(--text-secondary);">${t}</span>`)
    .join('');

  const linksEl = document.getElementById('modalLinks');
  linksEl.innerHTML = data.links
    .map((l, i) => `<a href="${l.href}" class="project-btn ${i === 0 ? 'primary' : ''}">${l.label}</a>`)
    .join('');

  document.getElementById('projectModalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('projectModalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

function closeModalOnBg(e) {
  if (e.target === document.getElementById('projectModalOverlay')) closeModal();
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

/* ═══════════════════════════════════════════
   AI CHAT
   ═══════════════════════════════════════════ */
function initAIChat() {
  const btn = document.getElementById('aiChatBtn');
  const win = document.getElementById('aiChatWindow');
  const closeBtn = document.getElementById('aiChatClose');
  const input = document.getElementById('aiChatInput');

  if (!btn || !win) return;

  btn.addEventListener('click', () => win.classList.toggle('open'));
  if (closeBtn) closeBtn.addEventListener('click', () => win.classList.remove('open'));

  if (input) {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendChatMessage();
    });
  }
}

function sendChatMessage() {
  const input = document.getElementById('aiChatInput');
  const msgs = document.getElementById('aiMessages');
  if (!input || !msgs) return;

  const text = input.value.trim();
  if (!text) return;

  // User message
  const userMsg = document.createElement('div');
  userMsg.className = 'ai-msg user';
  userMsg.textContent = text;
  msgs.appendChild(userMsg);

  input.value = '';
  msgs.scrollTop = msgs.scrollHeight;

  // Typing indicator
  const typing = document.createElement('div');
  typing.className = 'ai-msg bot';
  typing.innerHTML = '<span style="opacity:.5;">Thinking ✦</span>';
  msgs.appendChild(typing);
  msgs.scrollTop = msgs.scrollHeight;

  // AI response
  setTimeout(() => {
    typing.innerHTML = getAIResponse(text);
    msgs.scrollTop = msgs.scrollHeight;
  }, 900);

  // Hide quick replies after first message
  const qr = document.getElementById('aiQuickReplies');
  if (qr) qr.style.display = 'none';
}

function quickReply(text) {
  const input = document.getElementById('aiChatInput');
  if (input) {
    input.value = text;
    sendChatMessage();
  }
}

/* ═══════════════════════════════════════════
   CONTACT FORM
   ═══════════════════════════════════════════ */
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  btn.textContent = '✓ Message Sent!';
  btn.style.background = '#4CAF50';
  setTimeout(() => {
    btn.textContent = '✈ Send Message';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
}

/* ═══════════════════════════════════════════
   SCROLL TO TOP
   ═══════════════════════════════════════════ */
function initScrollTop() {
  const btn = document.getElementById('scrollTopBtn');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  });
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ═══════════════════════════════════════════
   HERO PARTICLES
   ═══════════════════════════════════════════ */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  for (let i = 0; i < 35; i++) {
    const p = document.createElement('div');
    p.className = 'hero-particle';
    p.style.left = `${Math.random() * 100}%`;
    p.style.setProperty('--duration', `${6 + Math.random() * 9}s`);
    p.style.setProperty('--delay', `${Math.random() * 10}s`);
    const size = 1 + Math.random() * 2;
    p.style.width = `${size}px`;
    p.style.height = `${size}px`;
    if (Math.random() > 0.65) p.style.background = '#54D9FF';
    container.appendChild(p);
  }
}

/* ═══════════════════════════════════════════
   THREE.JS — 3D HERO SCENE
   ═══════════════════════════════════════════ */
function initThreeJS() {
  if (typeof THREE === 'undefined') return;

  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0, 5);

  // Icosahedron wireframe
  const geo = new THREE.IcosahedronGeometry(1.6, 1);
  const edgesGeo = new THREE.EdgesGeometry(geo);
  const mat = new THREE.LineBasicMaterial({ color: 0xC6FF3D, transparent: true, opacity: 0.5 });
  const wireframe = new THREE.LineSegments(edgesGeo, mat);
  scene.add(wireframe);

  // Outer ring
  const ringGeo = new THREE.TorusGeometry(2.4, 0.008, 2, 80);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x54D9FF, transparent: true, opacity: 0.25 });
  const ring1 = new THREE.Mesh(ringGeo, ringMat);
  ring1.rotation.x = Math.PI / 3;
  scene.add(ring1);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(3.0, 0.005, 2, 80),
    new THREE.MeshBasicMaterial({ color: 0xC6FF3D, transparent: true, opacity: 0.15 })
  );
  ring2.rotation.x = Math.PI / 5;
  ring2.rotation.z = Math.PI / 4;
  scene.add(ring2);

  // Floating dots
  const dotGeo = new THREE.BufferGeometry();
  const positions = [];
  for (let i = 0; i < 120; i++) {
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const r = 2.8 + Math.random() * 1.5;
    positions.push(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi)
    );
  }
  dotGeo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const dotMat = new THREE.PointsMaterial({ color: 0xC6FF3D, size: 0.04, transparent: true, opacity: 0.6 });
  scene.add(new THREE.Points(dotGeo, dotMat));

  // Mouse parallax
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Animate
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    wireframe.rotation.x = t * 0.18 + mouseY * 0.15;
    wireframe.rotation.y = t * 0.22 + mouseX * 0.15;

    ring1.rotation.y = t * 0.1;
    ring1.rotation.z += 0.003;
    ring2.rotation.x += 0.004;
    ring2.rotation.y = t * 0.08;

    // Pulse opacity
    mat.opacity = 0.35 + 0.15 * Math.sin(t * 1.5);

    renderer.render(scene, camera);
  }
  animate();
}

