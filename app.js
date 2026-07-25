// ============================================
//   PORTFOLIO APP.JS
//   Features: i18n, Search, Gallery Filter,
//             Modal, Skill Bars, Form Validation,
//             Scroll Animations, Active Nav
// ============================================

// ─── i18n Data ────────────────────────────────
const translations = {
  th: {
    'nav.about'  : 'เกี่ยวกับฉัน',
    'nav.skills' : 'ทักษะ',
    'nav.projects': 'ผลงาน',
    'nav.contact': 'ติดต่อ',
    'hero.greeting': 'สวัสดี, ฉันชื่อ 👋',
    'hero.name'  : 'นักพัฒนาซอฟต์แวร์',
    'hero.desc'  : 'สร้างสรรค์ประสบการณ์ดิจิทัลที่สวยงาม มีประสิทธิภาพ และใช้งานง่าย ด้วยเทคโนโลยีสมัยใหม่',
    'hero.cta1'  : 'ดูผลงาน',
    'hero.cta2'  : 'ติดต่อฉัน',
    'hero.card1.title': 'โปรเจกต์',
    'hero.card2.title': 'ประสบการณ์',
    'about.label': 'เกี่ยวกับฉัน',
    'about.title': 'ใครคือฉัน?',
    'about.p1'   : 'ฉันเป็นนักพัฒนาซอฟต์แวร์ที่มีความหลงใหลในการสร้างสรรค์สิ่งใหม่ๆ ด้วยโค้ด มีประสบการณ์กว่า 5 ปีในการพัฒนา Web Application ทั้ง Frontend และ Backend',
    'about.p2'   : 'ชอบการเรียนรู้เทคโนโลยีใหม่ๆ และแก้ปัญหาที่ซับซ้อนด้วยวิธีที่เรียบง่าย มีประสิทธิภาพ และสวยงาม',
    'stat.projects': 'โปรเจกต์',
    'stat.years' : 'ปีประสบการณ์',
    'stat.clients': 'ลูกค้า',
    'skills.label': 'ทักษะ',
    'skills.title': 'สิ่งที่ทำได้',
    'skills.frontend': '🎨 Frontend',
    'skills.backend' : '⚙️ Backend',
    'skills.devops'  : '🚀 DevOps & Tools',
    'projects.label' : 'ผลงาน',
    'projects.title' : 'โปรเจกต์ที่ภูมิใจ',
    'filter.all'    : 'ทั้งหมด',
    'filter.web'    : 'เว็บ',
    'filter.mobile' : 'มือถือ',
    'filter.api'    : 'API',
    'contact.label' : 'ติดต่อ',
    'contact.title' : 'มาคุยกันเถอะ!',
    'contact.desc'  : 'มีโปรเจกต์ในใจหรือต้องการความช่วยเหลือ? ส่งข้อความมาได้เลย',
    'contact.email' : 'อีเมล',
    'contact.location': 'ที่อยู่',
    'contact.availability': 'พร้อมทำงาน',
    'contact.available': 'รับงาน Freelance',
    'form.name'    : 'ชื่อ',
    'form.email'   : 'อีเมล',
    'form.subject' : 'หัวข้อ',
    'form.message' : 'ข้อความ',
    'form.submit'  : 'ส่งข้อความ',
    'form.success' : 'ส่งข้อความสำเร็จ! จะตอบกลับเร็วๆ นี้',
    'footer.copy'  : '© 2025 Dev Portfolio · สร้างด้วย ❤️ และ ☕',
    // validation
    'err.name'    : 'กรุณากรอกชื่อ',
    'err.email'   : 'กรุณากรอกอีเมลที่ถูกต้อง',
    'err.subject' : 'กรุณากรอกหัวข้อ',
    'err.message' : 'กรุณากรอกข้อความ',
  },
  en: {
    'nav.about'  : 'About',
    'nav.skills' : 'Skills',
    'nav.projects': 'Projects',
    'nav.contact': 'Contact',
    'hero.greeting': "Hello, I'm 👋",
    'hero.name'  : 'Software Developer',
    'hero.desc'  : 'Crafting beautiful, performant, and accessible digital experiences with modern technologies.',
    'hero.cta1'  : 'View Projects',
    'hero.cta2'  : 'Contact Me',
    'hero.card1.title': 'Projects',
    'hero.card2.title': 'Experience',
    'about.label': 'About Me',
    'about.title': 'Who Am I?',
    'about.p1'   : 'I am a passionate software developer with a love for creating new things with code. 5+ years of experience building Web Applications — both Frontend and Backend.',
    'about.p2'   : 'I enjoy learning new technologies and solving complex problems in simple, efficient, and elegant ways.',
    'stat.projects': 'Projects',
    'stat.years' : 'Years Exp.',
    'stat.clients': 'Clients',
    'skills.label': 'Skills',
    'skills.title': 'What I Can Do',
    'skills.frontend': '🎨 Frontend',
    'skills.backend' : '⚙️ Backend',
    'skills.devops'  : '🚀 DevOps & Tools',
    'projects.label' : 'Projects',
    'projects.title' : 'Work I\'m Proud Of',
    'filter.all'    : 'All',
    'filter.web'    : 'Web',
    'filter.mobile' : 'Mobile',
    'filter.api'    : 'API',
    'contact.label' : 'Contact',
    'contact.title' : "Let's Talk!",
    'contact.desc'  : 'Have a project in mind or need help? Send me a message.',
    'contact.email' : 'Email',
    'contact.location': 'Location',
    'contact.availability': 'Availability',
    'contact.available': 'Open to Freelance',
    'form.name'    : 'Name',
    'form.email'   : 'Email',
    'form.subject' : 'Subject',
    'form.message' : 'Message',
    'form.submit'  : 'Send Message',
    'form.success' : 'Message sent! I\'ll reply soon.',
    'footer.copy'  : '© 2025 Dev Portfolio · Built with ❤️ and ☕',
    'err.name'    : 'Please enter your name',
    'err.email'   : 'Please enter a valid email',
    'err.subject' : 'Please enter a subject',
    'err.message' : 'Please enter a message',
  }
};

// ─── Projects Data ────────────────────────────
const projectsData = [
  {
    id: 1, category: 'web',
    emoji: '🛒', bg: '#dbeafe',
    title: 'E-Commerce Platform',
    titleEn: 'E-Commerce Platform',
    cat: 'เว็บแอป', catEn: 'Web App',
    desc: 'ระบบร้านค้าออนไลน์เต็มรูปแบบ พร้อมระบบจัดการสินค้า ตะกร้า และชำระเงิน',
    descEn: 'Full-featured e-commerce with product management, cart, and payment integration.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: '#', demo: '#'
  },
  {
    id: 2, category: 'api',
    emoji: '🤖', bg: '#ede9fe',
    title: 'AI Chat API',
    titleEn: 'AI Chat API',
    cat: 'API / Backend', catEn: 'API / Backend',
    desc: 'REST API สำหรับ AI Chatbot ที่รองรับหลายภาษา และ real-time streaming',
    descEn: 'RESTful API for multilingual AI Chatbot with real-time streaming responses.',
    tags: ['Python', 'FastAPI', 'OpenAI', 'Redis'],
    github: '#', demo: '#'
  },
  {
    id: 3, category: 'mobile',
    emoji: '🏃', bg: '#dcfce7',
    title: 'Fitness Tracker App',
    titleEn: 'Fitness Tracker App',
    cat: 'มือถือ', catEn: 'Mobile',
    desc: 'แอปติดตามการออกกำลังกาย พร้อม Dashboard และ Chart แสดงความก้าวหน้า',
    descEn: 'Workout tracking app with personal dashboard and progress charts.',
    tags: ['React Native', 'TypeScript', 'SQLite'],
    github: '#', demo: '#'
  },
  {
    id: 4, category: 'web',
    emoji: '📊', bg: '#fff7ed',
    title: 'Analytics Dashboard',
    titleEn: 'Analytics Dashboard',
    cat: 'เว็บแอป', catEn: 'Web App',
    desc: 'Dashboard แสดงข้อมูลธุรกิจแบบ real-time พร้อมกราฟ Chart.js และ export CSV',
    descEn: 'Real-time business analytics dashboard with Chart.js and CSV export.',
    tags: ['Vue.js', 'Chart.js', 'PostgreSQL'],
    github: '#', demo: '#'
  },
  {
    id: 5, category: 'api',
    emoji: '🔐', bg: '#fee2e2',
    title: 'Auth Microservice',
    titleEn: 'Auth Microservice',
    cat: 'API / Backend', catEn: 'API / Backend',
    desc: 'Microservice สำหรับการยืนยันตัวตน รองรับ JWT, OAuth2 และ 2FA',
    descEn: 'Authentication microservice with JWT, OAuth2, and 2FA support.',
    tags: ['Go', 'Docker', 'PostgreSQL', 'Redis'],
    github: '#', demo: '#'
  },
  {
    id: 6, category: 'web',
    emoji: '📰', bg: '#f0fdf4',
    title: 'Developer Blog',
    titleEn: 'Developer Blog',
    cat: 'เว็บไซต์', catEn: 'Website',
    desc: 'บล็อกสำหรับนักพัฒนา รองรับ Markdown, SEO และโหลดเร็วด้วย SSG',
    descEn: 'Developer blog with Markdown support, SEO optimized, and SSG for speed.',
    tags: ['Next.js', 'MDX', 'Tailwind'],
    github: '#', demo: '#'
  }
];

// ─── State ────────────────────────────────────
let currentLang = 'th';
let currentFilter = 'all';

// ─── i18n ─────────────────────────────────────
function applyTranslations(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const t   = translations[lang];
    if (t && t[key]) el.textContent = t[key];
  });
  document.getElementById('langLabel').textContent = lang === 'th' ? 'EN' : 'TH';
  document.documentElement.lang = lang === 'th' ? 'th' : 'en';
  // re-render projects with new lang
  renderProjects(currentFilter, lang);
}

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'th' ? 'en' : 'th';
  applyTranslations(currentLang);
});

// ─── Search ───────────────────────────────────
const searchData = [
  { label: 'เกี่ยวกับฉัน / About', href: '#about', icon: '👤' },
  { label: 'ทักษะ / Skills', href: '#skills', icon: '💡' },
  { label: 'ผลงาน / Projects', href: '#projects', icon: '🚀' },
  { label: 'ติดต่อ / Contact', href: '#contact', icon: '📧' },
  { label: 'React / Next.js', href: '#skills', icon: '⚛️' },
  { label: 'E-Commerce', href: '#projects', icon: '🛒' },
  { label: 'AI Chat API', href: '#projects', icon: '🤖' },
  { label: 'Fitness Tracker', href: '#projects', icon: '🏃' },
  { label: 'Analytics Dashboard', href: '#projects', icon: '📊' },
];

const searchToggle = document.getElementById('searchToggle');
const searchBox    = document.getElementById('searchBox');
const searchInput  = document.getElementById('searchInput');
const searchResults= document.getElementById('searchResults');

searchToggle.addEventListener('click', e => {
  e.stopPropagation();
  searchBox.classList.toggle('open');
  if (searchBox.classList.contains('open')) searchInput.focus();
  else { searchInput.value = ''; searchResults.innerHTML = ''; }
});
document.addEventListener('click', e => {
  if (!searchBox.contains(e.target) && e.target !== searchToggle) {
    searchBox.classList.remove('open');
    searchInput.value = '';
    searchResults.innerHTML = '';
  }
});
searchInput.addEventListener('input', () => {
  const q = searchInput.value.toLowerCase().trim();
  searchResults.innerHTML = '';
  if (!q) return;
  const matches = searchData.filter(d => d.label.toLowerCase().includes(q)).slice(0, 5);
  matches.forEach(item => {
    const div = document.createElement('div');
    div.className = 'search-result-item';
    div.innerHTML = `<span>${item.icon}</span><span>${item.label}</span>`;
    div.addEventListener('click', () => {
      document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' });
      searchBox.classList.remove('open');
      searchInput.value = '';
      searchResults.innerHTML = '';
    });
    searchResults.appendChild(div);
  });
  if (!matches.length) {
    searchResults.innerHTML = '<div class="search-result-item">ไม่พบผลลัพธ์</div>';
  }
});

// ─── Hamburger ────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ─── Navbar Scroll ────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  updateActiveNav();
}, { passive: true });

function updateActiveNav() {
  const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
  const scrollY  = window.scrollY + 100;
  sections.forEach(id => {
    const el = document.getElementById(id);
    const link = document.querySelector(`.nav-link[href="#${id}"]`);
    if (!el || !link) return;
    if (scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight)
      link.classList.add('active');
    else
      link.classList.remove('active');
  });
}

// ─── Projects ─────────────────────────────────
function renderProjects(filter, lang) {
  const grid = document.getElementById('projectsGrid');
  grid.innerHTML = '';
  const filtered = filter === 'all'
    ? projectsData
    : projectsData.filter(p => p.category === filter);

  filtered.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.style.animationDelay = `${i * 0.08}s`;
    card.setAttribute('data-animate', '');
    card.innerHTML = `
      <div class="project-thumb" style="background:${p.bg}">${p.emoji}</div>
      <div class="project-body">
        <div class="project-category">${lang === 'th' ? p.cat : p.catEn}</div>
        <div class="project-title">${lang === 'th' ? p.title : p.titleEn}</div>
        <div class="project-desc">${lang === 'th' ? p.desc : p.descEn}</div>
        <div class="project-tags">${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>
      </div>
    `;
    card.addEventListener('click', () => openModal(p, lang));
    grid.appendChild(card);
  });
  // Re-trigger animations
  requestAnimationFrame(() => {
    grid.querySelectorAll('[data-animate]').forEach(el => {
      setTimeout(() => el.classList.add('animated'), 50);
    });
  });
}

// Filter tabs
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.getAttribute('data-filter');
    renderProjects(currentFilter, currentLang);
  });
});

// ─── Modal ────────────────────────────────────
const overlay    = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalContent = document.getElementById('modalContent');

function openModal(p, lang) {
  const githubLabel = lang === 'th' ? 'GitHub' : 'GitHub';
  const demoLabel   = lang === 'th' ? 'ดูเดโม' : 'Live Demo';
  modalContent.innerHTML = `
    <div class="modal-thumb" style="background:${p.bg}">${p.emoji}</div>
    <div class="modal-cat">${lang === 'th' ? p.cat : p.catEn}</div>
    <div class="modal-title">${lang === 'th' ? p.title : p.titleEn}</div>
    <div class="modal-desc">${lang === 'th' ? p.desc : p.descEn}</div>
    <div class="modal-tags">${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}</div>
    <div class="modal-links">
      <a href="${p.github}" class="btn btn-outline" target="_blank" rel="noopener">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.373 0 12c0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.335-1.755-1.335-1.755-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 21.795 24 17.298 24 12c0-6.627-5.373-12-12-12z"/></svg>
        ${githubLabel}
      </a>
      <a href="${p.demo}" class="btn btn-primary" target="_blank" rel="noopener">
        🔗 ${demoLabel}
      </a>
    </div>
  `;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
overlay.addEventListener('click', e => { if (e.target === overlay) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ─── Skills Intersection Observer ─────────────
const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.style.getPropertyValue('--pct');
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

document.querySelectorAll('.skill-category').forEach(cat => skillObserver.observe(cat));

// ─── Scroll Animations ────────────────────────
const animObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('animated'), i * 80);
      animObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function observeAnimated() {
  document.querySelectorAll('[data-animate]:not(.animated)').forEach(el => animObserver.observe(el));
}

// Tag static elements for animation
document.querySelectorAll('.skill-category, .contact-item, .stat, .about-text p').forEach(el => {
  el.setAttribute('data-animate', '');
});

// ─── Contact Form ─────────────────────────────
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');
const formSuccess = document.getElementById('formSuccess');

function validateField(id, errId, validator) {
  const el  = document.getElementById(id);
  const err = document.getElementById(errId);
  const valid = validator(el.value.trim());
  const t = translations[currentLang];
  if (!valid.ok) {
    el.closest('.form-group').classList.add('error');
    err.textContent = t[valid.errKey] || valid.errKey;
    return false;
  }
  el.closest('.form-group').classList.remove('error');
  err.textContent = '';
  return true;
}

const validators = {
  fname:    v => v ? { ok: true } : { ok: false, errKey: 'err.name' },
  femail:   v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? { ok: true } : { ok: false, errKey: 'err.email' },
  fsubject: v => v ? { ok: true } : { ok: false, errKey: 'err.subject' },
  fmessage: v => v.length >= 10 ? { ok: true } : { ok: false, errKey: 'err.message' },
};

// Live validation
Object.entries(validators).forEach(([id, fn]) => {
  const errId = { fname: 'nameErr', femail: 'emailErr', fsubject: 'subjectErr', fmessage: 'messageErr' }[id];
  document.getElementById(id)?.addEventListener('input', () => validateField(id, errId, fn));
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const valid = [
    validateField('fname',    'nameErr',    validators.fname),
    validateField('femail',   'emailErr',   validators.femail),
    validateField('fsubject', 'subjectErr', validators.fsubject),
    validateField('fmessage', 'messageErr', validators.fmessage),
  ].every(Boolean);

  if (!valid) return;

  submitBtn.disabled = true;
  submitBtn.innerHTML = '<span>กำลังส่ง...</span>';

  // Simulate send (replace with real API call)
  setTimeout(() => {
    form.reset();
    submitBtn.disabled = false;
    submitBtn.innerHTML = `<span data-i18n="form.submit">${translations[currentLang]['form.submit']}</span>`;
    formSuccess.classList.add('show');
    formSuccess.querySelector('[data-i18n]').textContent = translations[currentLang]['form.success'];
    setTimeout(() => formSuccess.classList.remove('show'), 4000);
  }, 1200);
});

// ─── Init ─────────────────────────────────────
(function init() {
  applyTranslations('th');
  renderProjects('all', 'th');
  observeAnimated();
  // Add animate attr to hero elements
  document.querySelectorAll('.hero-text > *').forEach((el, i) => {
    el.setAttribute('data-animate', '');
    el.style.transitionDelay = `${i * 0.1}s`;
  });
  setTimeout(observeAnimated, 100);
})();
