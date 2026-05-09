/* ─── VSCode Portfolio — app.js ─── */

let PORTFOLIO_DATA = null;
let DATA = null;
let currentPage = 'home'; 
let currentLang = 'en';
let terminalVisible = true;
let sidebarVisible = true;
let activeSidebar = 'explorer';
let lineCount = 60;
// track which tabs are currently visible (all open at startup)
const openTabs = new Set(['home', 'projects', 'tech', 'articles', 'contact']);

const STRINGS = {
  en: {
    hello: "// Hello, World!",
    expBadge: "yrs exp",
    openToWork: "🟢 Open to Work",
    employed: "✅ Employed",
    projectsBuilt: "Projects Built",
    articlesPub: "Articles Published",
    yearsExp: "Years Experience",
    projectsTitle: "Projects",
    projectsSub: count => `// ${count} projects — hover to explore`,
    techTitle: "Technical Skills",
    techSub: "// Skill proficiency levels — data from portfolio.json",
    articlesTitle: "Articles",
    articlesSub: "// Technical writing & deep dives",
    minRead: "min read",
    email: "Email",
    availFreelance: "Available for freelance",
    formName: "name",
    formEmail: "email",
    formSubject: "subject",
    formMsg: "message",
    sendMsg: "Send Message →",
    msgSent: "✓ Message Sent!",
    fillFields: "Please fill in all required fields.",
    liveDemo: "🔗 Live Demo",
    publicCV: "Public CV downloaded successfully",
    langSwitch: "Language switched to",
    searchPlaceholder: "Search portfolio…",
    typeToSearch: "Type to search…",
    noResults: "No results",
    githubTitle: "GitHub",
    "menu-file": "File",
    "menu-new-message": "New Message",
    "menu-download-cv": "Download CV",
    "menu-preferences": "Preferences",
    "menu-lang-tr": "Language: TR",
    "menu-lang-eng": "Language: ENG",
    "menu-edit": "Edit",
    "menu-change-theme": "🎨 Change Theme",
    "menu-selection": "Selection",
    "menu-select-projects": "🗳️ Select All Projects",
    "menu-highlight-skills": "⚡ Highlight Skills",
    "menu-view": "View",
    "menu-toggle-sidebar": "🗂️ Toggle Side Bar",
    "menu-toggle-terminal": "⌨️ Toggle Terminal",
    "menu-toggle-minimap": "🗺️ Toggle Minimap",
    "menu-toggle-actbar": "📌 Toggle Activity Bar",
    "menu-go": "Go",
    "menu-go-to-file": "🔍 Go to File…",
    "menu-run": "Run",
    "menu-run-portfolio": "▶ Run Portfolio",
    "menu-terminal": "Terminal",
    "menu-new-terminal": "➕ New Terminal",
    "menu-split-terminal": "⧄ Split Terminal",
    "menu-close-split": "✖ Close Split",
    "menu-help": "Help",
    "menu-about-me": "👤 About Me",
    "sidebar-explorer": "EXPLORER",
    "sidebar-portfolio": "PORTFOLIO",
    "sidebar-node-modules": "NODE_MODULES",
    "sidebar-config-files": "CONFIG FILES",
    "sidebar-search": "SEARCH",
    "sidebar-git": "SOURCE CONTROL",
    "git-last-commit": "Last commit:",
    "git-feat": "feat: update portfolio data",
    "git-author": "Author:",
    "git-hash": "Hash:",
    "git-changes": "CHANGES",
    "sidebar-extensions": "EXTENSIONS",
    "term-terminal": "TERMINAL",
    "term-output": "OUTPUT",
    "term-problems": "PROBLEMS",
    "term-debug": "DEBUG CONSOLE",
    "sb-terminal": "Terminal"
  },
  tr: {
    hello: "// Merhaba, Dünya!",
    expBadge: "yıl deneyim",
    openToWork: "🟢 İşe Açık",
    employed: "✅ Çalışıyor",
    projectsBuilt: "Geliştirilen Proje",
    articlesPub: "Yayınlanan Makale",
    yearsExp: "Yıl Deneyim",
    projectsTitle: "Projeler",
    projectsSub: count => `// ${count} proje — keşfetmek için üzerine gelin`,
    techTitle: "Teknik Yetenekler",
    techSub: "// Yetenek seviyeleri — veriler portfolio.json'dan",
    articlesTitle: "Makaleler",
    articlesSub: "// Teknik yazılar & derinlemeli analizler",
    minRead: "dk okuma",
    email: "E-posta",
    availFreelance: "Freelance için uygun",
    formName: "isim",
    formEmail: "e-posta",
    formSubject: "konu",
    formMsg: "mesaj",
    sendMsg: "Mesaj Gönder →",
    msgSent: "✓ Mesaj Gönderildi!",
    fillFields: "Lütfen tüm zorunlu alanları doldurun.",
    liveDemo: "🔗 Canlı Demo",
    publicCV: "Açık CV başarıyla indirildi",
    langSwitch: "Dil değiştirildi:",
    searchPlaceholder: "Portfolyoda ara…",
    typeToSearch: "Aramak için yazın…",
    noResults: "Sonuç bulunamadı",
    githubTitle: "GitHub",
    "menu-file": "Dosya",
    "menu-new-message": "Yeni Mesaj",
    "menu-download-cv": "CV İndir",
    "menu-preferences": "Tercihler",
    "menu-lang-tr": "Dil: TR",
    "menu-lang-eng": "Dil: ENG",
    "menu-edit": "Düzenle",
    "menu-change-theme": "🎨 Temayı Değiştir",
    "menu-selection": "Seçim",
    "menu-select-projects": "🗳️ Tüm Projeleri Seç",
    "menu-highlight-skills": "⚡ Becerileri Vurgula",
    "menu-view": "Görünüm",
    "menu-toggle-sidebar": "🗂️ Yan Çubuğu Göster/Gizle",
    "menu-toggle-terminal": "⌨️ Terminali Göster/Gizle",
    "menu-toggle-minimap": "🗺️ Küçükhartayı Göster/Gizle",
    "menu-toggle-actbar": "📌 Etkinlik Çubuğunu Göster/Gizle",
    "menu-go": "Git",
    "menu-go-to-file": "🔍 Dosyaya Git…",
    "menu-run": "Çalıştır",
    "menu-run-portfolio": "▶ Portfolyoyu Çalıştır",
    "menu-terminal": "Terminal",
    "menu-new-terminal": "➕ Yeni Terminal",
    "menu-split-terminal": "⧄ Terminali Böl",
    "menu-close-split": "✖ Bölümü Kapat",
    "menu-help": "Yardım",
    "menu-about-me": "👤 Hakkımda",
    "sidebar-explorer": "GEZGİN",
    "sidebar-portfolio": "PORTFOLYO",
    "sidebar-node-modules": "NODE_MODULES",
    "sidebar-config-files": "YAPILANDIRMA DOSYALARI",
    "sidebar-search": "ARAMA",
    "sidebar-git": "KAYNAK DENETİMİ",
    "git-last-commit": "Son işleme:",
    "git-feat": "özellik: portfolyo verisi güncellendi",
    "git-author": "Yazar:",
    "git-hash": "Karma:",
    "git-changes": "DEĞİŞİKLİKLER",
    "sidebar-extensions": "EKLENTİLER",
    "term-terminal": "TERMİNAL",
    "term-output": "ÇIKTI",
    "term-problems": "SORUNLAR",
    "term-debug": "HATA AYIKLAMA KONSOLU",
    "sb-terminal": "Terminal"
  }
};

const BREADCRUMBS = {
  home: ['src', 'pages', 'Home.tsx', 'export default HomeSection'],
  projects: ['src', 'pages', 'Projects.tsx', 'export default ProjectsSection'],
  tech: ['src', 'pages', 'Tech.json', 'skills: SkillCategory[]'],
  articles: ['src', 'pages', 'Articles.md', '## Latest Articles'],
  contact: ['src', 'pages', 'Contact.tsx', 'export default ContactSection'],
};

const TERMINAL_LINES = [
  { t: 300, html: '<span class="t-green">✓</span> <span class="t-white">Portfolio dev server ready</span>' },
  { t: 700, html: '<span class="t-blue">→</span> Local: <span class="t-yellow">http://localhost:5173</span>' },
  { t: 1200, html: '<span class="t-green">✓</span> TypeScript compiled in <span class="t-yellow">342ms</span>' },
  { t: 1800, html: '<span class="t-blue">→</span> Loaded <span class="t-white">portfolio.json</span> <span class="t-green">(7 projects, 5 skill groups, 1 articles)</span>' },
  { t: 2400, html: '<span class="t-green">✓</span> All assets optimised' },
];

// ─── INIT ──────────────────────────────────────────────────
async function init() {
  try {
    const res = await fetch('./data/portfolio.json');
    PORTFOLIO_DATA = await res.json();
    if (!PORTFOLIO_DATA.en) {
      PORTFOLIO_DATA = { en: PORTFOLIO_DATA, tr: PORTFOLIO_DATA };
    }
    DATA = PORTFOLIO_DATA[currentLang];
  } catch (e) {
    console.warn('Could not fetch portfolio.json, using fallback data');
    PORTFOLIO_DATA = getFallback();
    DATA = PORTFOLIO_DATA[currentLang];
  }
  setLanguage(currentLang);
  animateTerminal();
  updateLineNumbers(60);
  animateSkillBars();
}

function setLanguage(lang) {
  if (!PORTFOLIO_DATA || !PORTFOLIO_DATA[lang]) return;
  currentLang = lang;
  DATA = PORTFOLIO_DATA[lang];
  const str = STRINGS[lang];

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (str[key]) {
      el.textContent = str[key];
    }
  });

  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.placeholder = str.searchPlaceholder;

  const searchResults = document.getElementById('search-results');
  if (searchResults && (searchResults.innerHTML.includes('Type to search') || searchResults.innerHTML.includes('Aramak için'))) {
    searchResults.innerHTML = `<span style="color:var(--fg3)">${str.typeToSearch}</span>`;
  }

  renderAll();
  if (currentPage === 'tech') {
    setTimeout(animateSkillBars, 100);
  }
}

function renderAll() {
  renderHome();
  renderProjects();
  renderTech();
  renderArticles();
  renderContact();
}

// ─── NAVIGATION ────────────────────────────────────────────
function openTab(page) {
  if (currentPage === page && openTabs.has(page)) return;
  currentPage = page;

  // Re-open tab if it was previously closed
  if (!openTabs.has(page)) {
    openTabs.add(page);
    const tabEl = document.getElementById('tab-' + page);
    if (tabEl) tabEl.style.display = '';
  }

  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.page === page));
  document.querySelectorAll('.page').forEach(p => p.classList.toggle('active', p.id === 'page-' + page));
  document.querySelectorAll('.file-item[data-page]').forEach(f => f.classList.toggle('active', f.dataset.page === page));


  const bc = BREADCRUMBS[page];
  document.getElementById('bc-file').textContent = bc[2];
  document.getElementById('bc-symbol').textContent = bc[3];

  const titleMap = { home: 'Home.tsx', projects: 'Projects.tsx', tech: 'Tech.json', articles: 'Articles.md', contact: 'Contact.tsx' };
  document.getElementById('title-text').textContent = titleMap[page] + ' — Visual Studio Code';

  const lnMap = { home: 72, projects: 95, tech: 88, articles: 65, contact: 54 };
  updateLineNumbers(lnMap[page] || 60);
  updateMinimap();
  if (page === 'tech') setTimeout(animateSkillBars, 100);
  // Refresh interactive minimap after navigation
  requestAnimationFrame(() => {
    drawMinimapContent();
    buildMinimapSections();
    updateMinimapViewport();
  });
}

function closeTab(page) {
  const allPages = ['home', 'projects', 'tech', 'articles', 'contact'];
  openTabs.delete(page);

  // hide the tab element
  const tabEl = document.getElementById('tab-' + page);
  if (tabEl) tabEl.style.display = 'none';

  // if this was the active tab, switch to the nearest open one
  if (currentPage === page) {
    const remaining = allPages.filter(p => openTabs.has(p));
    if (remaining.length) {
      // prefer adjacent: look left then right
      const idx = allPages.indexOf(page);
      const next = allPages.slice(0, idx).reverse().find(p => openTabs.has(p))
        || allPages.slice(idx + 1).find(p => openTabs.has(p));
      openTab(next || remaining[0]);
    } else {
      // no tabs left — show empty editor state
      currentPage = '';
      document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    }
  }
}

function toggleSidebar(panel) {
  if (activeSidebar === panel && sidebarVisible) {
    document.getElementById('sidebar').style.display = 'none';
    sidebarVisible = false;
    document.querySelectorAll('.activity-btn').forEach(b => b.classList.remove('active'));
  } else {
    document.getElementById('sidebar').style.display = 'flex';
    sidebarVisible = true;
    activeSidebar = panel;
    document.querySelectorAll('.sidebar-panel').forEach(p => p.classList.remove('active'));
    const el = document.getElementById('panel-' + panel);
    if (el) el.classList.add('active');
    document.querySelectorAll('.activity-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('act-' + panel)?.classList.add('active');
  }
}

function toggleSection(titleEl) {
  titleEl.classList.toggle('open');
  const body = titleEl.nextElementSibling;
  body.style.display = titleEl.classList.contains('open') ? 'block' : 'none';
}

// ─── SEARCH ────────────────────────────────────────────────
function handleSearch(val) {
  const res = document.getElementById('search-results');
  const str = STRINGS[currentLang];
  if (!val.trim()) { res.innerHTML = `<span style="color:var(--fg3)">${str.typeToSearch}</span>`; return; }
  const q = val.toLowerCase();
  const hits = [];
  if (DATA) {
    DATA.projects.forEach(p => {
      if (p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
        hits.push({ file: 'Projects.tsx', match: p.title, page: 'projects' });
    });
    DATA.articles.forEach(a => {
      if (a.title.toLowerCase().includes(q))
        hits.push({ file: 'Articles.md', match: a.title, page: 'articles' });
    });
    Object.keys(DATA.skills).forEach(cat => {
      if (cat.toLowerCase().includes(q))
        hits.push({ file: 'Tech.json', match: cat, page: 'tech' });
    });
  }
  if (!hits.length) { res.innerHTML = `<span style="color:var(--fg3)">${str.noResults}</span>`; return; }
  res.innerHTML = hits.slice(0, 8).map(h =>
    `<div class="search-result-item" onclick="openTab('${h.page}')">
      <div class="sr-file">${h.file}</div>
      <div class="sr-match">${h.match}</div>
    </div>`
  ).join('');
}

// ─── LINE NUMBERS ──────────────────────────────────────────
function updateLineNumbers(n) {
  lineCount = n;
  document.getElementById('line-numbers').innerHTML =
    Array.from({ length: n }, (_, i) => `<div>${i + 1}</div>`).join('');
}

// ─── MINIMAP ───────────────────────────────────────────────
function updateMinimap() {
  const canvas = document.getElementById('minimap-canvas');
  const ctx = canvas.getContext('2d');
  canvas.height = 600;
  ctx.clearRect(0, 0, 80, 600);
  const colors = ['#264f78', '#1a3d2e', '#3d2a0a', '#2a1a3d', '#1a2d3d'];
  const rows = 80;
  for (let i = 0; i < rows; i++) {
    const w = 30 + Math.random() * 45;
    const x = 4;
    const y = i * 7;
    ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
    ctx.globalAlpha = 0.4 + Math.random() * 0.4;
    ctx.fillRect(x, y, w, 3);
  }
  // viewport indicator
  ctx.globalAlpha = 0.15;
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, 80, 80);
}

// ─── TERMINAL ──────────────────────────────────────────────
function animateTerminal() {
  const container = document.getElementById('terminal-lines');
  TERMINAL_LINES.forEach(({ t, html }) => {
    setTimeout(() => {
      const line = document.createElement('div');
      line.className = 'term-line';
      line.innerHTML = html;
      container.appendChild(line);
    }, t);
  });
}

function toggleTerminal() {
  terminalVisible = !terminalVisible;
  document.getElementById('terminal-panel').classList.toggle('collapsed', !terminalVisible);
}

function clearTerminal() {
  document.getElementById('terminal-lines').innerHTML = '';
}

// ─── STATUS BAR LINE TRACKER ───────────────────────────────
document.addEventListener('mousemove', (e) => {
  const editorEl = document.getElementById('editor-content');
  if (!editorEl) return;
  const rect = editorEl.getBoundingClientRect();
  if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
    const lineH = 22.4;
    const line = Math.max(1, Math.min(lineCount, Math.floor((e.clientY - rect.top) / lineH) + 1));
    const col = Math.max(1, Math.floor((e.clientX - rect.left) / 8) + 1);
    document.getElementById('sb-line').textContent = `Ln ${line}, Col ${col}`;
  }
});

// ─── SKILL BAR ANIMATION ───────────────────────────────────
function animateSkillBars() {
  document.querySelectorAll('.skill-bar-fill').forEach(el => {
    const target = el.dataset.pct || '0';
    el.style.width = '0%';
    setTimeout(() => { el.style.width = target + '%'; }, 50);
  });
}

// ─── RENDER: HOME ──────────────────────────────────────────
function renderHome() {
  const m = DATA.meta;
  const str = STRINGS[currentLang];
  const socials = DATA.social.map(s => `<a href="${s.url}" target="_blank" class="social-link">
    ${svgIcon(s.icon)}<span>${s.platform}</span></a>`).join('');

  document.getElementById('page-home').innerHTML = `
    <div class="home-hero">
      <div class="hero-avatar"><img src="${m.avatar}" alt="${m.name}" /></div>
      <div>
        <div class="hero-greeting">${str.hello}</div>
        <h1 class="hero-name">${m.name}</h1>
        <div class="hero-role">${m.role}</div>
        <p class="hero-bio">${m.bio}</p>
        <div class="hero-badges">
          <span class="badge">📍 ${m.location}</span>
          <span class="badge yellow">⚡ ${m.yearsOfExperience} ${str.expBadge}</span>
          ${m.openToWork ? `<span class="badge green">${str.openToWork}</span>` : `<span class="badge green">${str.employed}</span>`}
        </div>
        <div class="social-links">${socials}</div>
      </div>
    </div>
    <div class="stats-row">
      <div class="stat-card"><div class="stat-num">${DATA.projects.length}</div><div class="stat-label">${str.projectsBuilt}</div></div>
      <div class="stat-card"><div class="stat-num">${DATA.articles.length}</div><div class="stat-label">${str.articlesPub}</div></div>
      <div class="stat-card"><div class="stat-num">${m.yearsOfExperience}+</div><div class="stat-label">${str.yearsExp}</div></div>
    </div>
    <div class="code-block">
      <div class="code-block-header">
        <span><span class="file-icon ts sm"></span> &nbsp;about.ts</span>
        <span>TypeScript</span>
      </div>
      <div class="code-block-body">
        <span class="kw">const</span> <span class="prop">developer</span> = {<br>
        &nbsp;&nbsp;<span class="prop">name</span>: <span class="str">"${m.name}"</span>,<br>
        &nbsp;&nbsp;<span class="prop">role</span>: <span class="str">"${m.role}"</span>,<br>
        &nbsp;&nbsp;<span class="prop">location</span>: <span class="str">"${m.location}"</span>,<br>
        &nbsp;&nbsp;<span class="prop">yearsOfExp</span>: <span class="num">${m.yearsOfExperience}</span>,<br>
        &nbsp;&nbsp;<span class="prop">tagline</span>: <span class="str">"${m.tagline}"</span>,<br>
        &nbsp;&nbsp;<span class="prop">passions</span>: [<span class="str">"Clean Code"</span>, <span class="str">"Open Source"</span>, <span class="str">"Performance"</span>],<br>
        };<br>
        <br>
        <span class="cm">// Currently @ Halic Uni</span><br>
        <span class="kw">export default</span> <span class="fn">developer</span>;
      </div>
    </div>`;
}

// ─── RENDER: PROJECTS ──────────────────────────────────────
function renderProjects() {
  const str = STRINGS[currentLang];
  const cards = DATA.projects.map(p => `
    <div class="project-card">
      <img class="project-img" src="${p.image}" alt="${p.title}" loading="lazy" />
      <div class="project-body">
        <div class="project-header">
          <div class="project-title">${p.title}</div>
          <span class="project-status ${p.status}">${p.status}</span>
        </div>
        <p class="project-desc">${p.description}</p>
        <div class="project-tags">${p.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="project-links">
          <a href="${p.github}" target="_blank" class="proj-link">${svgIcon('github')} ${str.githubTitle}</a>
          ${p.demo ? `<a href="${p.demo}" target="_blank" class="proj-link">${str.liveDemo}</a>` : ''}
        </div>
      </div>
    </div>`).join('');

  document.getElementById('page-projects').innerHTML = `
    <h2 class="page-title">${str.projectsTitle}</h2>
    <p class="page-subtitle">${str.projectsSub(DATA.projects.length)}</p>
    <div class="projects-grid">${cards}</div>`;
}

// ─── RENDER: TECH ──────────────────────────────────────────
function renderTech() {
  const str = STRINGS[currentLang];
  const categories = Object.entries(DATA.skills).map(([cat, skills]) => `
    <div class="skill-category">
      <div class="skill-cat-title">${cat}</div>
      ${Object.entries(skills).map(([name, pct]) => `
        <div class="skill-row">
          <div class="skill-info">
            <span class="skill-name">${name}</span>
            <span class="skill-pct">${pct}%</span>
          </div>
          <div class="skill-bar-bg">
            <div class="skill-bar-fill" data-pct="${pct}" style="width:0%"></div>
          </div>
        </div>`).join('')}
    </div>`).join('');

  document.getElementById('page-tech').innerHTML = `
    <h2 class="page-title">${str.techTitle}</h2>
    <p class="page-subtitle">${str.techSub}</p>
    <div class="tech-layout">${categories}</div>`;
}

// ─── RENDER: ARTICLES ─────────────────────────────────────
function renderArticles() {
  const str = STRINGS[currentLang];
  const items = DATA.articles.map(a => {
    const d = new Date(a.date);
    const dateStr = d.toLocaleDateString(currentLang === 'tr' ? 'tr-TR' : 'en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    return `
    <div class="article-card" onclick="window.open('${a.url}','_blank')">
      <div class="article-meta">
        <span class="article-date">📅 ${dateStr}</span>
        <span class="article-read">⏱ ${a.readTime} ${str.minRead}</span>
      </div>
      <div class="article-title">${a.title}</div>
      <p class="article-excerpt">${a.excerpt}</p>
      <div class="article-tags">${a.tags.map(t => `<span class="article-tag">${t}</span>`).join('')}</div>
    </div>`;
  }).join('');

  document.getElementById('page-articles').innerHTML = `
    <h2 class="page-title">${str.articlesTitle}</h2>
    <p class="page-subtitle">${str.articlesSub}</p>
    <div class="articles-list">${items}</div>`;
}

// ─── RENDER: CONTACT ───────────────────────────────────────
function renderContact() {
  const str = STRINGS[currentLang];
  const c = DATA.contact;
  const socials = DATA.social.map(s => `
    <a href="${s.url}" target="_blank" class="contact-detail">
      <span class="cd-icon">${svgIcon(s.icon)}</span>
      <div><div class="cd-label">${s.platform}</div><div class="cd-value">${s.url.replace('https://', '')}</div></div>
    </a>`).join('');

  document.getElementById('page-contact').innerHTML = `
    <div class="contact-layout">
      <div class="contact-info-section">
        <h2>${c.heading}</h2>
        <p>${c.subheading}</p>
        <div class="contact-detail">
          <span class="cd-icon">✉️</span>
          <div><div class="cd-label">${str.email}</div><div class="cd-value">${DATA.meta.email}</div></div>
        </div>
        ${socials}
        ${c.availableForFreelance ? `<div class="avail-badge"><span class="avail-dot"></span> ${str.availFreelance}</div>` : ''}
      </div>
      <div>
        <div class="contact-form">
          <div class="form-group">
            <label class="form-label" for="cf-name">${str.formName} <span>*</span></label>
            <input id="cf-name" class="form-input" type="text" placeholder="Jane Smith" />
          </div>
          <div class="form-group">
            <label class="form-label" for="cf-email">${str.formEmail} <span>*</span></label>
            <input id="cf-email" class="form-input" type="email" placeholder="jane@example.com" />
          </div>
          <div class="form-group">
            <label class="form-label" for="cf-subject">${str.formSubject}</label>
            <input id="cf-subject" class="form-input" type="text" placeholder="Project inquiry…" />
          </div>
          <div class="form-group">
            <label class="form-label" for="cf-msg">${str.formMsg} <span>*</span></label>
            <textarea id="cf-msg" class="form-textarea" placeholder="Tell me about your project…"></textarea>
          </div>
          <button class="form-submit" onclick="submitForm()">${str.sendMsg}</button>
        </div>
      </div>
    </div>`;
}

// ─── FORM SUBMIT ───────────────────────────────────────────
function submitForm() {
  const str = STRINGS[currentLang];
  const name = document.getElementById('cf-name').value;
  const email = document.getElementById('cf-email').value;
  const msg = document.getElementById('cf-msg').value;
  if (!name || !email || !msg) {
    alert(str.fillFields);
    return;
  }
  const btn = document.querySelector('.form-submit');
  btn.textContent = str.msgSent;
  btn.style.background = '#1a7e37';
  setTimeout(() => { btn.textContent = str.sendMsg; btn.style.background = ''; }, 3000);

  const line = document.createElement('div');
  line.className = 'term-line';
  line.innerHTML = `<span class="t-green">✓</span> Message from <span class="t-yellow">${name}</span> <span class="t-green">queued for delivery</span>`;
  document.getElementById('terminal-lines').appendChild(line);
  if (!terminalVisible) toggleTerminal();
}

// ─── HELPER: SVG ICONS ────────────────────────────────────
function svgIcon(name) {
  const icons = {
    github: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
    linkedin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>`,
    twitter: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    devto: `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7.42 10.05c-.18-.16-.46-.23-.84-.23H6l.02 2.44.04 2.45.56-.02c.41 0 .63-.07.83-.26.24-.24.26-.36.26-2.2 0-1.91-.02-1.96-.29-2.18zM0 4.94v14.12h24V4.94H0zM8.56 15.3c-.44.58-1.06.77-2.53.77H4.71V8.53h1.4c1.67 0 2.16.18 2.6.9.27.43.29.6.32 2.57.05 2.23-.02 2.73-.47 3.3zm5.09-5.47h-2.47v1.77h1.52v1.28l-.72.04-.75.03v1.77l1.22.03 1.2.04v1.28h-1.6c-1.53 0-1.6-.01-1.87-.3l-.3-.28v-3.16c0-3.02.01-3.18.25-3.48.23-.31.25-.31 1.88-.31h1.65v1.28zm4.68 5.45c-.17.43-.64.79-1 .79-.18 0-.45-.15-.67-.39-.32-.32-.45-.63-.82-2.08l-.9-3.39-.45-1.67h.76c.4 0 .75.02.75.05 0 .06 1.16 4.54 1.26 4.83.04.15.32-.7.73-2.3l.66-2.52.74-.04c.4-.02.73 0 .73.04 0 .14-1.67 6.38-1.8 6.68z"/></svg>`,
  };
  return icons[name] || '🔗';
}

// ─── FALLBACK DATA (if JSON fetch fails in file:// mode) ───
function getFallback() {
  const fData = {
    meta: { name: "Alex Mercer", role: "Full-Stack Developer & UI Architect", avatar: "https://api.dicebear.com/8.x/adventurer/svg?seed=AlexMercer&backgroundColor=1e1e2e", location: "Istanbul, Turkey", email: "alex.mercer@dev.io", bio: "I craft high-performance web applications and scalable APIs.", tagline: "Building tomorrow's interfaces, today.", yearsOfExperience: 6, openToWork: false },
    social: [{ platform: "GitHub", url: "https://github.com", icon: "github" }, { platform: "LinkedIn", url: "https://linkedin.com", icon: "linkedin" }, { platform: "Twitter", url: "https://twitter.com", icon: "twitter" }],
    projects: [
      { id: 1, title: "NovaDash", description: "Real-time analytics dashboard with WebSockets.", image: "https://picsum.photos/seed/novadash/600/340", tags: ["React", "Node.js", "WebSockets"], status: "production", github: "https://github.com", demo: "https://example.com", year: 2024 },
      { id: 2, title: "Syntax Studio", description: "Cloud-based collaborative code editor.", image: "https://picsum.photos/seed/syntaxstudio/600/340", tags: ["Next.js", "TypeScript", "Y.js"], status: "production", github: "https://github.com", demo: "https://example.com", year: 2024 },
      { id: 3, title: "LogiSmart", description: "Enterprise logistics management platform.", image: "https://picsum.photos/seed/logismart/600/340", tags: ["C#", ".NET 8", "React"], status: "production", github: "https://github.com", demo: null, year: 2023 },
      { id: 4, title: "PixelForge", description: "Browser-based image editor with WASM.", image: "https://picsum.photos/seed/pixelforge/600/340", tags: ["WebAssembly", "Rust", "Canvas API"], status: "open-source", github: "https://github.com", demo: "https://example.com", year: 2023 },
    ],
    skills: {
      "Languages": { TypeScript: 95, JavaScript: 98, Python: 80, Go: 72, "C#": 75 },
      "Frontend": { React: 95, "Next.js": 90, "Vue.js": 70, "CSS / SCSS": 92 },
      "Backend": { "Node.js": 92, Express: 90, NestJS: 82, GraphQL: 85 },
      "Infrastructure": { PostgreSQL: 88, Redis: 82, Docker: 88, Kubernetes: 70 },
    },
    articles: [
      { id: 1, title: "Why I Switched My Entire Backend to Go", excerpt: "After 5 years of Node.js, I migrated a production service to Go.", date: "2024-11-15", readTime: 12, tags: ["Go", "Backend"], url: "https://dev.to" },
      { id: 2, title: "Building a Real-Time Collaborative Editor with Y.js", excerpt: "A deep dive into CRDTs and operational transforms.", date: "2024-09-03", readTime: 18, tags: ["WebSockets", "CRDTs"], url: "https://dev.to" },
    ],
    contact: { heading: "Let's Build Something Great", subheading: "Whether it's a freelance project or a full-time opportunity — my inbox is always open.", email: "alex.mercer@dev.io", calendly: "https://calendly.com", availableForFreelance: true }
  };
  return { en: fData, tr: fData };
}

// ─── MENU TOGGLERS ─────────────────────────────────────────
function _toggleMenuDropdown(id, e) {
  e.stopPropagation();
  const dropdown = document.getElementById(id);
  const isVisible = dropdown.style.display === 'block';
  document.querySelectorAll('.menu-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');
  if (!isVisible) dropdown.style.display = 'block';
}
function toggleFileMenu(e) { _toggleMenuDropdown('file-menu-dropdown', e); }
function toggleEditMenu(e) { _toggleMenuDropdown('edit-menu-dropdown', e); }
function toggleSelectionMenu(e) { _toggleMenuDropdown('selection-menu-dropdown', e); }
function toggleViewMenu(e) { _toggleMenuDropdown('view-menu-dropdown', e); }
function toggleGoMenu(e) { _toggleMenuDropdown('go-menu-dropdown', e); }
function toggleRunMenu(e) { _toggleMenuDropdown('run-menu-dropdown', e); }
function toggleTerminalMenu(e) { _toggleMenuDropdown('terminal-menu-dropdown', e); }
function toggleHelpMenu(e) { _toggleMenuDropdown('help-menu-dropdown', e); }

function toggleSubmenu(e, id) {
  e.stopPropagation();
  const submenu = document.getElementById(id);
  const isVisible = submenu.style.display === 'block';
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');
  if (!isVisible) submenu.style.display = 'block';
}

// ─── RUN MENU ────────────────────────────────────────────────
let isBuildRunning = false;

function runMenuAction(action) {
  document.querySelectorAll('.menu-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');
  if (action === 'portfolio') runFakeBuild();
}

function runFakeBuild() {
  if (isBuildRunning) return;
  isBuildRunning = true;

  // Make sure terminal is visible
  if (!terminalVisible) toggleTerminal();

  const container = document.getElementById('terminal-lines');
  const steps = [
    { t: 0, html: '<span class="t-blue">$</span> <span class="t-white">npm run build</span>' },
    { t: 300, html: '<span class="t-green">▶</span> Starting build...' },
    { t: 700, html: '<span class="t-blue">ℹ</span> Resolving dependencies...' },
    { t: 1100, html: '<span class="t-white">  ✓</span> react@18.3.1' },
    { t: 1300, html: '<span class="t-white">  ✓</span> typescript@5.4.0' },
    { t: 1500, html: '<span class="t-white">  ✓</span> vite@5.2.0' },
    { t: 1900, html: '<span class="t-blue">ℹ</span> Compiling TypeScript…' },
    { t: 2400, html: '<span class="t-green">✓</span> TypeScript compiled in <span class="t-yellow">289ms</span>' },
    { t: 2800, html: '<span class="t-blue">ℹ</span> Bundling modules…' },
    { t: 3400, html: '<span class="t-blue">ℹ</span> Optimising assets…' },
    { t: 4000, html: '<span class="t-green">✓</span> <span class="t-white">dist/index.html</span>   <span class="t-yellow">2.4 kB</span>' },
    { t: 4100, html: '<span class="t-green">✓</span> <span class="t-white">dist/assets/app.js</span> <span class="t-yellow">48.1 kB</span>' },
    { t: 4200, html: '<span class="t-green">✓</span> <span class="t-white">dist/style.css</span>    <span class="t-yellow">12.3 kB</span>' },
    { t: 4600, html: '<br><span class="t-green" style="font-weight:700">✔ Build successful!</span> Ready in <span class="t-yellow">4.6s</span>' },
    { t: 5000, html: '<span class="t-blue">→</span> Local: <span class="t-yellow">http://localhost:5173</span>' },
  ];

  steps.forEach(({ t, html }) => {
    setTimeout(() => {
      const line = document.createElement('div');
      line.className = 'term-line';
      line.innerHTML = html;
      container.appendChild(line);
      container.parentElement.scrollTop = container.parentElement.scrollHeight;
    }, t);
  });

  setTimeout(() => { isBuildRunning = false; }, 5200);
}

// ─── HELP MENU ────────────────────────────────────────────────
function helpMenuAction(action) {
  document.querySelectorAll('.menu-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');
  if (action === 'about') {
    // Navigate to Home which is the About / intro section
    if (currentPage !== 'home') openTab('home');
    // Scroll to top of editor so the hero section is visible
    setTimeout(() => {
      const scrollArea = document.getElementById('editor-scroll-area');
      if (scrollArea) scrollArea.scrollTop = 0;
    }, 80);
  }
}

// ─── VIEW MENU ACTIONS ─────────────────────────────────────
let minimapVisible = true;
let actbarVisible = true;

function viewMenuAction(action) {
  document.querySelectorAll('.menu-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');

  if (action === 'sidebar') {
    toggleSidebar(activeSidebar); // reuse existing toggle
  } else if (action === 'terminal') {
    toggleTerminal();
  } else if (action === 'minimap') {
    minimapVisible = !minimapVisible;
    const mm = document.getElementById('minimap');
    if (mm) mm.style.display = minimapVisible ? '' : 'none';
    _termLog(`Minimap ${minimapVisible ? 'shown' : 'hidden'}`);
  } else if (action === 'actbar') {
    actbarVisible = !actbarVisible;
    const ab = document.getElementById('activity-bar');
    if (ab) ab.style.display = actbarVisible ? '' : 'none';
    _termLog(`Activity Bar ${actbarVisible ? 'shown' : 'hidden'}`);
  }
}

// ─── GO MENU ───────────────────────────────────────────────
function goMenuNav(page) {
  document.querySelectorAll('.menu-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');
  if (currentPage !== page) openTab(page);
}

// ─── GO TO FILE MODAL ──────────────────────────────────────
const GOTO_FILES = [
  { name: 'Home.tsx', page: 'home', icon: 'ts', path: 'src/pages' },
  { name: 'Projects.tsx', page: 'projects', icon: 'ts', path: 'src/pages' },
  { name: 'Tech.json', page: 'tech', icon: 'json', path: 'src/pages' },
  { name: 'Articles.md', page: 'articles', icon: 'md', path: 'src/pages' },
  { name: 'Contact.tsx', page: 'contact', icon: 'ts', path: 'src/pages' },
];
let gotoActiveIdx = 0;

function openGoToFile() {
  document.querySelectorAll('.menu-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');
  const overlay = document.getElementById('goto-overlay');
  overlay.style.display = 'flex';
  const input = document.getElementById('goto-input');
  input.value = '';
  renderGotoResults(GOTO_FILES);
  setTimeout(() => input.focus(), 50);
}

function closeGoToFile() {
  document.getElementById('goto-overlay').style.display = 'none';
}

function filterGoToFile(val) {
  const q = val.trim().toLowerCase();
  const filtered = q
    ? GOTO_FILES.filter(f => f.name.toLowerCase().includes(q) || f.page.includes(q))
    : GOTO_FILES;
  gotoActiveIdx = 0;
  renderGotoResults(filtered);
}

function renderGotoResults(files) {
  const container = document.getElementById('goto-results');
  if (!files.length) {
    container.innerHTML = `<div class="goto-empty">No matching files</div>`;
    return;
  }
  container.innerHTML = files.map((f, i) => `
    <div class="goto-item${i === gotoActiveIdx ? ' goto-active' : ''}" onclick="selectGotoFile('${f.page}')">
      <span class="file-icon ${f.icon} sm"></span>
      <span class="goto-filename">${f.name}</span>
      <span class="goto-path">${f.path}/${f.name}</span>
    </div>`).join('');
}

function selectGotoFile(page) {
  closeGoToFile();
  if (currentPage !== page) openTab(page);
}

function handleGotoKey(e) {
  const items = document.querySelectorAll('.goto-item');
  if (!items.length) return;
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    gotoActiveIdx = Math.min(gotoActiveIdx + 1, items.length - 1);
    items.forEach((el, i) => el.classList.toggle('goto-active', i === gotoActiveIdx));
    items[gotoActiveIdx].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    gotoActiveIdx = Math.max(gotoActiveIdx - 1, 0);
    items.forEach((el, i) => el.classList.toggle('goto-active', i === gotoActiveIdx));
    items[gotoActiveIdx].scrollIntoView({ block: 'nearest' });
  } else if (e.key === 'Enter') {
    const active = items[gotoActiveIdx];
    if (active) active.click();
  } else if (e.key === 'Escape') {
    closeGoToFile();
  }
}

// ─── KEYBOARD SHORTCUTS ────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.ctrlKey && e.key === 'p') { e.preventDefault(); openGoToFile(); }
  if (e.ctrlKey && e.key === 'b') { e.preventDefault(); viewMenuAction('sidebar'); }
  if (e.ctrlKey && e.key === '`' && !e.shiftKey) { e.preventDefault(); toggleTerminal(); }
  if (e.ctrlKey && e.shiftKey && e.key === '`') { e.preventDefault(); terminalMenuAction('new'); }
  if (e.key === 'F5') { e.preventDefault(); runFakeBuild(); }
  if (e.key === 'Escape') { closeGoToFile(); }
});

// ─── HELPER ────────────────────────────────────────────────
function _termLog(msg) {
  const line = document.createElement('div');
  line.className = 'term-line';
  line.innerHTML = `<span class="t-blue">→</span> ${msg}`;
  document.getElementById('terminal-lines').appendChild(line);
  if (!terminalVisible) toggleTerminal();
}

// ─── SELECTION MENU ────────────────────────────────────────
function selectionMenuAction(action) {
  document.querySelectorAll('.menu-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');

  if (action === 'all-projects') {
    if (currentPage !== 'projects') openTab('projects');
    setTimeout(() => {
      const cards = document.querySelectorAll('.project-card');
      if (!cards.length) { _termLog('No project cards found.'); return; }
      cards.forEach((card, i) => {
        setTimeout(() => {
          card.classList.remove('selected-flash');
          void card.offsetWidth; // force reflow
          card.classList.add('selected-flash');
          setTimeout(() => card.classList.remove('selected-flash'), 1500);
        }, i * 120);
      });
      _termLog(`✔ Selected <span class="t-yellow">${cards.length}</span> project cards`);
    }, currentPage === 'projects' ? 50 : 300);

  } else if (action === 'highlight-skills') {
    if (currentPage !== 'tech') openTab('tech');
    setTimeout(() => {
      const cats = document.querySelectorAll('.skill-category');
      if (!cats.length) { _termLog('No skill categories found.'); return; }
      Array.from(cats).forEach((cat, i) => {
        setTimeout(() => {
          cat.classList.remove('highlight-glow');
          void cat.offsetWidth;
          cat.classList.add('highlight-glow');
          setTimeout(() => cat.classList.remove('highlight-glow'), 2000);
        }, i * 150);
      });
      _termLog(`⚡ All <span class="t-yellow">${cats.length}</span> skill categories highlighted`);
    }, currentPage === 'tech' ? 50 : 300);
  }
}

// ─── TERMINAL MENU ─────────────────────────────────────────
let splitLogInterval = null;
let splitLogCounter = 0;

const FAKE_LOGS = [
  `<span class="log-ts">[{ts}]</span> <span class="log-info">INFO </span>  Server listening on port <span class="log-info">3000</span>`,
  `<span class="log-ts">[{ts}]</span> <span class="log-info">INFO </span>  GET /api/projects → <span class="log-info">200</span> 12ms`,
  `<span class="log-ts">[{ts}]</span> <span class="log-info">INFO </span>  GET /api/skills → <span class="log-info">200</span> 8ms`,
  `<span class="log-ts">[{ts}]</span> <span class="log-warn">WARN </span>  Cache miss for key <span class="log-warn">portfolio:home</span>`,
  `<span class="log-ts">[{ts}]</span> <span class="log-info">INFO </span>  POST /api/contact → <span class="log-info">201</span> 34ms`,
  `<span class="log-ts">[{ts}]</span> <span class="log-info">INFO </span>  Database ping: <span class="log-info">2ms</span>`,
  `<span class="log-ts">[{ts}]</span> <span class="log-info">INFO </span>  GET /api/articles → <span class="log-info">200</span> 15ms`,
  `<span class="log-ts">[{ts}]</span> <span class="log-warn">WARN </span>  Rate limit: 95/100 req/min`,
  `<span class="log-ts">[{ts}]</span> <span class="log-info">INFO </span>  Memory usage: <span class="log-info">142 MB</span> / 512 MB`,
  `<span class="log-ts">[{ts}]</span> <span class="log-err" >ERROR</span>  Retry attempt 1 for external API`,
  `<span class="log-ts">[{ts}]</span> <span class="log-info">INFO </span>  Retry succeeded ✓`,
  `<span class="log-ts">[{ts}]</span> <span class="log-info">INFO </span>  Scheduled job: portfolio.sync ✓`,
];

const SPLIT_RESPONSES = {
  help: `<span class="split-input-response">Available: ls, pwd, echo, whoami, clear, status, exit</span>`,
  ls: `<span class="split-input-response">Home.tsx &nbsp; Projects.tsx &nbsp; Tech.json &nbsp; Articles.md &nbsp; Contact.tsx</span>`,
  pwd: `<span class="split-input-response">/home/alex/portfolio/src/pages</span>`,
  whoami: `<span class="split-input-response">alex — Full-Stack Developer</span>`,
  status: `<span class="split-input-response">Backend: ✔ online &nbsp;|&nbsp; DB: ✔ connected &nbsp;|&nbsp; Cache: ✔ warm</span>`,
  clear: null,
  exit: `<span class="split-input-response">Use the ✕ button to close the split terminal.</span>`,
};

function terminalMenuAction(action) {
  document.querySelectorAll('.menu-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');

  if (action === 'new') {
    if (!terminalVisible) toggleTerminal();
    terminalMenuAction('close-split');
    document.getElementById('terminal-body').style.display = '';
    _termLog('➕ New terminal session started');

  } else if (action === 'split') {
    if (!terminalVisible) toggleTerminal();
    const panel = document.getElementById('terminal-panel');
    if (panel.classList.contains('split')) return;
    panel.classList.add('split');
    // Explicitly override the inline style so the split pane becomes visible
    document.getElementById('terminal-body').style.display = 'none';
    document.getElementById('terminal-split').style.display = 'flex';
    document.getElementById('btn-close-split').style.display = '';
    document.getElementById('split-log-lines').innerHTML = '';
    document.getElementById('split-input-lines').innerHTML = '';
    splitLogCounter = 0;
    _streamSplitLog();
    splitLogInterval = setInterval(_streamSplitLog, 1800);
    setTimeout(() => document.getElementById('split-cmd-input').focus(), 100);

  } else if (action === 'close-split') {
    const panel = document.getElementById('terminal-panel');
    panel.classList.remove('split');
    // Restore inline styles
    document.getElementById('terminal-body').style.display = '';
    document.getElementById('terminal-split').style.display = 'none';
    const btn = document.getElementById('btn-close-split');
    if (btn) btn.style.display = 'none';
    if (splitLogInterval) { clearInterval(splitLogInterval); splitLogInterval = null; }
  }
}

function _streamSplitLog() {
  const container = document.getElementById('split-log-lines');
  if (!container) return;
  const log = FAKE_LOGS[splitLogCounter % FAKE_LOGS.length];
  const ts = new Date().toTimeString().slice(0, 8);
  const line = document.createElement('div');
  line.className = 'split-log term-line';
  line.innerHTML = log.replace('{ts}', ts);
  container.appendChild(line);
  container.scrollTop = container.scrollHeight;
  splitLogCounter++;
}

function handleSplitCmd(e) {
  if (e.key !== 'Enter') return;
  const input = document.getElementById('split-cmd-input');
  const cmd = input.value.trim().toLowerCase();
  if (!cmd) return;
  const container = document.getElementById('split-input-lines');

  const echo = document.createElement('div');
  echo.className = 'split-input-echo term-line';
  echo.innerHTML = `<span class="prompt-user" style="font-size:12px">alex@portfolio</span><span class="prompt-dollar" style="font-size:12px; margin:0 4px">$</span>${cmd}`;
  container.appendChild(echo);

  const response = SPLIT_RESPONSES[cmd];
  if (response === null) {
    container.innerHTML = '';
  } else if (response !== undefined) {
    const res = document.createElement('div');
    res.className = 'term-line';
    res.innerHTML = response;
    container.appendChild(res);
  } else if (cmd.startsWith('echo ')) {
    const res = document.createElement('div');
    res.className = 'split-input-response term-line';
    res.textContent = cmd.slice(5);
    container.appendChild(res);
  } else {
    const res = document.createElement('div');
    res.className = 'term-line';
    res.innerHTML = `<span style="color:var(--red)">command not found: ${cmd} &nbsp;—&nbsp; type <span style="color:var(--cyan)">help</span></span>`;
    container.appendChild(res);
  }
  container.scrollTop = container.scrollHeight;
  input.value = '';
}

// ─── THEME SWITCHER ────────────────────────────────────────
let currentTheme = 'dark';

function setTheme(theme, e) {
  if (e) e.stopPropagation();
  document.querySelectorAll('.menu-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');

  currentTheme = theme;
  const root = document.documentElement;

  if (theme === 'dark') {
    root.removeAttribute('data-theme');
  } else {
    root.setAttribute('data-theme', theme);
  }

  // update active indicator on theme options
  document.querySelectorAll('.theme-opt').forEach(opt => {
    opt.style.color = '';
    opt.style.fontWeight = '';
  });
  const themeNames = ['dark', 'light', 'monokai', 'dracula', 'solarized'];
  const idx = themeNames.indexOf(theme);
  if (idx > -1) {
    const opts = document.querySelectorAll('.theme-opt');
    if (opts[idx]) {
      opts[idx].style.color = 'var(--cyan)';
      opts[idx].style.fontWeight = '700';
    }
  }

  const themeLabels = {
    dark: 'Dark (Default)', light: 'Light', monokai: 'Monokai',
    dracula: 'Dracula', solarized: 'Solarized Dark'
  };
  const line = document.createElement('div');
  line.className = 'term-line';
  line.innerHTML = `<span class="t-blue">→</span> Theme changed to <span class="t-yellow">${themeLabels[theme]}</span>`;
  document.getElementById('terminal-lines').appendChild(line);
  if (!terminalVisible) toggleTerminal();
}

function fileMenuAction(action, e) {
  if (e) e.stopPropagation();

  // hide menu
  document.querySelectorAll('.menu-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');

  if (action === 'new-message') {
    openTab('contact');
    setTimeout(() => {
      const msgInput = document.getElementById('cf-msg');
      if (msgInput) msgInput.focus();
    }, 100);
  } else if (action === 'download-cv') {
    downloadPublicCV();
  } else if (action === 'lang-tr' || action === 'lang-eng') {
    const lang = action === 'lang-tr' ? 'tr' : 'en';
    setLanguage(lang);
    const str = STRINGS[lang];
    const line = document.createElement('div');
    line.className = 'term-line';
    line.innerHTML = `<span class="t-blue">→</span> ${str.langSwitch} <span class="t-yellow">${lang.toUpperCase()}</span>`;
    document.getElementById('terminal-lines').appendChild(line);
    if (!terminalVisible) toggleTerminal();
  }
}

// Close menus when clicking outside
document.addEventListener('click', () => {
  document.querySelectorAll('.menu-dropdown').forEach(d => d.style.display = 'none');
  document.querySelectorAll('.menu-submenu').forEach(d => d.style.display = 'none');
});

function downloadPublicCV() {
  if (!DATA) return;
  let cvContent = `=== PUBLIC RESUME ===\n\n`;
  cvContent += `Name: ${DATA.meta.name}\n`;
  cvContent += `Role: ${DATA.meta.role}\n`;
  cvContent += `Bio: ${DATA.meta.bio}\n\n`;
  cvContent += `--- TECHNICAL SKILLS ---\n\n`;
  Object.entries(DATA.skills).forEach(([cat, skills]) => {
    cvContent += `[ ${cat.toUpperCase()} ]\n`;
    Object.entries(skills).forEach(([name, pct]) => {
      cvContent += `- ${name}: ${pct}%\n`;
    });
    cvContent += "\n";
  });

  const str = STRINGS[currentLang];
  const blob = new Blob([cvContent], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = currentLang === 'tr' ? 'Acik_CV.txt' : 'Public_Resume.txt';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  const line = document.createElement('div');
  line.className = 'term-line';
  line.innerHTML = `<span class="t-green">✓</span> ${str.publicCV}`;
  document.getElementById('terminal-lines').appendChild(line);
  if (!terminalVisible) toggleTerminal();
}

// ─── START ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  init();
  document.querySelector('.section-title')?.classList.add('open');
  initTerminalPanels();
  initMinimap();
  initTerminalResize();
});

// ═══════════════════════════════════════════════════════════
//  MINIMAP — Scroll indicator + click-to-navigate
// ═══════════════════════════════════════════════════════════

const MINIMAP_SECTIONS = [
  { id: 'page-home', label: 'Home', color: 'rgba(78,201,176,.7)' },
  { id: 'page-projects', label: 'Projects', color: 'rgba(0,122,204,.7)' },
  { id: 'page-tech', label: 'Tech', color: 'rgba(220,220,170,.7)' },
  { id: 'page-articles', label: 'Articles', color: 'rgba(197,134,192,.7)' },
  { id: 'page-contact', label: 'Contact', color: 'rgba(78,201,176,.7)' },
];

function initMinimap() {
  drawMinimapContent();
  buildMinimapSections();

  const scrollArea = document.getElementById('editor-scroll-area');
  if (scrollArea) {
    scrollArea.addEventListener('scroll', updateMinimapViewport, { passive: true });
    updateMinimapViewport();
  }
  // Also redraw when page changes
  document.addEventListener('pageChanged', () => {
    requestAnimationFrame(() => {
      drawMinimapContent();
      buildMinimapSections();
      updateMinimapViewport();
    });
  });
}

function drawMinimapContent() {
  const canvas = document.getElementById('minimap-canvas');
  if (!canvas) return;
  const mm = document.getElementById('minimap');
  const h = mm.clientHeight || 500;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const w = 80;
  ctx.clearRect(0, 0, w, h);

  // Draw blurred code-like lines in section colours
  const pages = ['home', 'projects', 'tech', 'articles', 'contact'];
  const segH = h / pages.length;
  const colors = ['#4ec9b0', '#007acc', '#dcdcaa', '#c586c0', '#4ec9b0'];

  pages.forEach((page, si) => {
    const baseY = si * segH;
    const col = colors[si];
    for (let row = 0; row < segH; row += 4) {
      const indent = 4 + Math.random() * 10;
      const width = 20 + Math.random() * 42;
      const alpha = 0.08 + Math.random() * 0.15;
      ctx.fillStyle = col.replace(')', `,${alpha})`).replace('rgb', 'rgba');
      // use hex shorthand instead
      ctx.globalAlpha = alpha;
      ctx.fillStyle = col;
      ctx.fillRect(indent, baseY + row, width, 2);
    }
  });
  ctx.globalAlpha = 1;

  // Section divider lines
  pages.forEach((_, si) => {
    if (si === 0) return;
    ctx.fillStyle = 'rgba(255,255,255,.06)';
    ctx.fillRect(0, si * segH, w, 1);
  });
}

function buildMinimapSections() {
  const container = document.getElementById('minimap-sections');
  if (!container) return;
  container.innerHTML = '';
  const mm = document.getElementById('minimap');
  const h = mm.clientHeight || 500;
  const n = MINIMAP_SECTIONS.length;
  const segH = h / n;

  MINIMAP_SECTIONS.forEach((sec, i) => {
    const mark = document.createElement('div');
    mark.className = 'minimap-mark';
    mark.style.top = `${i * segH}px`;
    mark.style.background = sec.color;
    container.appendChild(mark);

    const label = document.createElement('div');
    label.className = 'minimap-label';
    label.textContent = sec.label;
    label.style.top = `${i * segH + 4}px`;
    container.appendChild(label);
  });
}

function updateMinimapViewport() {
  const scrollArea = document.getElementById('editor-scroll-area');
  const mm = document.getElementById('minimap');
  const vp = document.getElementById('minimap-viewport');
  if (!scrollArea || !mm || !vp) return;

  const scrollTop = scrollArea.scrollTop;
  const scrollHeight = scrollArea.scrollHeight;
  const clientHeight = scrollArea.clientHeight;
  const mmH = mm.clientHeight;

  if (scrollHeight <= clientHeight) {
    vp.style.display = 'none';
    return;
  }
  vp.style.display = 'block';

  const ratio = mmH / scrollHeight;
  const vpTop = scrollTop * ratio;
  const vpH = Math.max(clientHeight * ratio, 20);

  vp.style.top = `${vpTop}px`;
  vp.style.height = `${vpH}px`;
}

function minimapClick(e) {
  const mm = document.getElementById('minimap');
  const scrollArea = document.getElementById('editor-scroll-area');
  if (!mm || !scrollArea) return;

  const rect = mm.getBoundingClientRect();
  const clickY = e.clientY - rect.top;
  const mmH = mm.clientHeight;
  const ratio = clickY / mmH; // 0..1

  // Which section does this correspond to?
  const n = MINIMAP_SECTIONS.length;
  const secIdx = Math.min(Math.floor(ratio * n), n - 1);
  const sec = MINIMAP_SECTIONS[secIdx];

  // If already on correct page, just scroll to top of section in editor
  if (currentPage !== sec.id.replace('page-', '')) {
    openTab(sec.id.replace('page-', ''));
    setTimeout(() => scrollArea.scrollTo({ top: 0, behavior: 'smooth' }), 80);
  } else {
    // Scroll proportionally within the page
    const pageRatio = (ratio * n) - secIdx; // 0..1 within section
    const targetScroll = pageRatio * (scrollArea.scrollHeight - scrollArea.clientHeight);
    scrollArea.scrollTo({ top: targetScroll, behavior: 'smooth' });
  }
}

// minimap updates are handled inside openTab() above

// ═══════════════════════════════════════════════════════════
//  TERMINAL RESIZE — drag top edge to resize panel height
// ═══════════════════════════════════════════════════════════
function initTerminalResize() {
  const handle = document.getElementById('terminal-resize-handle');
  const panel = document.getElementById('terminal-panel');
  if (!handle || !panel) return;

  let dragging = false;
  let startY = 0;
  let startH = 0;

  handle.addEventListener('mousedown', e => {
    dragging = true;
    startY = e.clientY;
    startH = panel.offsetHeight;
    panel.style.transition = 'none'; // disable animation during drag
    document.body.style.cursor = 'ns-resize';
    document.body.style.userSelect = 'none';
    e.preventDefault();
  });

  document.addEventListener('mousemove', e => {
    if (!dragging) return;
    const delta = startY - e.clientY; // drag up = bigger
    const newH = Math.max(80, Math.min(startH + delta, window.innerHeight * 0.7));
    panel.style.height = `${newH}px`;
  });

  document.addEventListener('mouseup', () => {
    if (!dragging) return;
    dragging = false;
    panel.style.transition = '';
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  });
}


// ─── TERMINAL TAB SWITCHER ─────────────────────────────────
function switchTermTab(tab) {
  const tabs = ['terminal', 'output', 'problems', 'debug'];
  const panels = document.querySelectorAll('.term-panel-body');
  // hide all panels
  panels.forEach(p => p.style.display = 'none');
  // deactivate all tabs
  document.querySelectorAll('.term-tab').forEach(t => t.classList.remove('active'));
  // show selected panel
  const panel = document.getElementById(`term-panel-${tab}`);
  if (panel) panel.style.display = 'flex';
  // activate tab button (match by index)
  const idx = tabs.indexOf(tab);
  const termTabs = document.querySelectorAll('.term-tab');
  if (termTabs[idx]) termTabs[idx].classList.add('active');
  // open terminal if closed
  if (!terminalVisible) toggleTerminal();
}

// ─── INTERACTIVE TERMINAL COMMANDS ─────────────────────────
const TERM_CMD_HISTORY = [];
let termHistIdx = -1;

const COFFEE_ART = `
  ( (
   ) )
 ........
 |      |]
 \\      /
  \`----'
  ☕ Refilled! Warning cleared.`;

function handleTermCmd(e) {
  const input = document.getElementById('terminal-cmd-input');
  if (!input) return;

  // history navigation
  if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (termHistIdx < TERM_CMD_HISTORY.length - 1) termHistIdx++;
    input.value = TERM_CMD_HISTORY[TERM_CMD_HISTORY.length - 1 - termHistIdx] || '';
    return;
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (termHistIdx > 0) { termHistIdx--; input.value = TERM_CMD_HISTORY[TERM_CMD_HISTORY.length - 1 - termHistIdx] || ''; }
    else { termHistIdx = -1; input.value = ''; }
    return;
  }
  if (e.key !== 'Enter') return;

  const raw = input.value.trim();
  if (!raw) return;
  TERM_CMD_HISTORY.push(raw);
  termHistIdx = -1;
  input.value = '';

  const cmd = raw.toLowerCase();
  const container = document.getElementById('terminal-lines');

  // echo the command
  const echo = document.createElement('div');
  echo.className = 'term-line';
  echo.innerHTML = `<span class="prompt-user">alex@portfolio</span><span class="prompt-sep">:</span><span class="prompt-dir">~/portfolio</span><span class="prompt-dollar">$</span> <span class="t-white">${raw}</span>`;
  container.appendChild(echo);

  // ── route commands ──
  if (cmd === 'help') {
    _termLines(container, [
      `<span class="t-yellow">Available commands:</span>`,
      `  <span class="t-blue">help</span>          — show this help`,
      `  <span class="t-blue">whoami</span>        — display developer info`,
      `  <span class="t-blue">ls</span>            — list portfolio files`,
      `  <span class="t-blue">ls projects</span>   — list all projects`,
      `  <span class="t-blue">dotnet run</span>    — run the .NET portfolio summary`,
      `  <span class="t-blue">dotnet --version</span> — show .NET version`,
      `  <span class="t-blue">git log</span>       — show recent commits`,
      `  <span class="t-blue">coffee --refill</span> — ☕ emergency refill`,
      `  <span class="t-blue">clear</span>         — clear terminal`,
    ]);

  } else if (cmd === 'whoami') {
    const m = DATA?.meta || {};
    _termLines(container, [
      `<span class="t-green">Developer:</span>   ${m.name || 'Oğuzhan'}`,
      `<span class="t-green">Role:</span>        ${m.role || 'Full-Stack / .NET Developer'}`,
      `<span class="t-green">Location:</span>    ${m.location || 'Istanbul, TR'}`,
      `<span class="t-green">Status:</span>      <span class="t-yellow">Open to Internships</span>`,
      `<span class="t-green">Focus:</span>       Backend · .NET · MS SQL Server · IoT`,
    ]);

  } else if (cmd === 'ls') {
    _termLines(container, [
      `<span class="t-blue">Home.tsx</span>     <span class="t-blue">Projects.tsx</span>     <span class="file-icon json sm" style="display:inline-flex;margin:0 4px"></span><span class="t-yellow">Tech.json</span>`,
      `<span class="file-icon md sm" style="display:inline-flex;margin:0 4px"></span><span class="t-blue">Articles.md</span>     <span class="t-blue">Contact.tsx</span>`,
    ]);

  } else if (cmd === 'ls projects') {
    const projects = DATA?.projects || [];
    if (!projects.length) { _termLines(container, [`<span class="t-yellow">No projects found.</span>`]); }
    else {
      _termLines(container, [
        `<span class="t-yellow">Projects (${projects.length}):</span>`,
        ...projects.map((p, i) =>
          `  <span class="t-blue">${i + 1}.</span> <span class="t-white">${p.title}</span> <span class="t-green">[${p.status || 'active'}]</span> — ${p.description || ''}`
        )
      ]);
    }

  } else if (cmd === 'dotnet run') {
    _termLines(container, [
      `<span class="t-blue">Building...</span> Portfolio.API.csproj`,
      `<span class="t-green">✓</span> Build succeeded (0 warnings)`,
      `<span class="t-white">info:</span> Now listening on <span class="t-yellow">https://localhost:7182</span>`,
      ``,
      `<span class="t-yellow">── Portfolio.API Summary ──</span>`,
    ]);
    const projects = DATA?.projects || [];
    projects.forEach((p, i) => {
      setTimeout(() => {
        const l = document.createElement('div');
        l.className = 'term-line';
        l.innerHTML = `  <span class="t-blue">GET</span> /api/projects/${p.id || i + 1} → <span class="t-green">200 OK</span> <span class="t-yellow">${12 + i * 3}ms</span> — <span class="t-white">${p.title}</span>`;
        container.appendChild(l);
        container.parentElement.scrollTop = container.parentElement.scrollHeight;
      }, 300 + i * 250);
    });

  } else if (cmd === 'dotnet --version') {
    _termLines(container, [`<span class="t-green">8.0.204</span>`]);

  } else if (cmd === 'git log') {
    _termLines(container, [
      `<span class="t-yellow">commit a3f2b91</span> <span class="t-blue">(HEAD → main)</span>`,
      `Author: Oğuzhan &lt;oguzhan@portfolio.dev&gt;`,
      `Date:   ${new Date().toDateString()}`,
      `    feat: add Split Terminal &amp; interactive commands`,
      ``,
      `<span class="t-yellow">commit 7c1d44e</span>`,
      `    feat: multilingual support (TR/EN)`,
      ``,
      `<span class="t-yellow">commit 2e09f58</span>`,
      `    feat: VS Code themed portfolio — initial commit`,
    ]);

  } else if (cmd === 'coffee --refill') {
    COFFEE_ART.split('\n').forEach((line, i) => {
      setTimeout(() => {
        const l = document.createElement('div');
        l.className = 'term-line';
        l.style.color = '#f5a623';
        l.textContent = line;
        container.appendChild(l);
        container.parentElement.scrollTop = container.parentElement.scrollHeight;
      }, i * 80);
    });
    // Remove the warning badge from Problems tab
    setTimeout(() => {
      const badge = document.querySelector('.problems-badge');
      if (badge) { badge.style.background = 'var(--green)'; badge.textContent = '0'; }
      const probLines = document.getElementById('problems-lines');
      if (probLines) {
        const warn = probLines.querySelector('.prob-icon-warn');
        if (warn) warn.closest('.prob-item').remove();
        // Add "resolved" line
        const res = document.createElement('div');
        res.className = 'prob-item';
        res.innerHTML = `<span class="prob-icon-ok">✔</span><div><div class="prob-msg">Coffee refilled. All warnings resolved.</div><div class="prob-src">portfolio/terminal.ts</div></div>`;
        probLines.appendChild(res);
      }
    }, COFFEE_ART.split('\n').length * 80 + 200);

  } else if (cmd === 'clear') {
    container.innerHTML = '';

  } else {
    const l = document.createElement('div');
    l.className = 'term-line';
    l.innerHTML = `<span style="color:var(--red)">bash: ${raw}: command not found</span> — try <span class="t-blue">help</span>`;
    container.appendChild(l);
  }

  container.parentElement.scrollTop = container.parentElement.scrollHeight;
}

function _termLines(container, lines) {
  lines.forEach(html => {
    const l = document.createElement('div');
    l.className = 'term-line';
    l.innerHTML = html;
    container.appendChild(l);
  });
  container.parentElement.scrollTop = container.parentElement.scrollHeight;
}

// ─── PANEL INITIALIZERS ────────────────────────────────────
function initTerminalPanels() {
  _initOutputPanel();
  _initProblemsPanel();
  _initDebugPanel();
}

function _initOutputPanel() {
  const el = document.getElementById('output-lines');
  if (!el || el.children.length) return;
  const now = new Date().toTimeString().slice(0, 8);
  const logs = [
    { tag: 'INFO ', msg: 'Portfolio v2.0 loaded successfully', ok: true },
    { tag: 'INFO ', msg: 'Connected to database: portfolio_db@localhost:5432', ok: true },
    { tag: 'INFO ', msg: 'Images optimized — 14 assets processed', ok: true },
    { tag: 'INFO ', msg: 'Service worker registered', ok: true },
    { tag: 'INFO ', msg: 'API health check: <span class="out-ok">GET /api/v1/projects — 200 OK</span> <span class="out-ms">(42ms)</span>', ok: true },
    { tag: 'INFO ', msg: 'API health check: <span class="out-ok">GET /api/v1/skills — 200 OK</span> <span class="out-ms">(18ms)</span>', ok: true },
    { tag: 'INFO ', msg: 'Cache warmed — 6 keys', ok: true },
    { tag: 'INFO ', msg: 'Font assets loaded (JetBrains Mono, Inter)', ok: true },
    { tag: 'INFO ', msg: 'Application ready ✔', ok: true },
  ];
  logs.forEach(({ tag, msg }) => {
    const d = document.createElement('div');
    d.className = 'out-line';
    d.innerHTML = `<span class="out-ts">[${now}]</span> <span class="out-tag">${tag}</span> ${msg}`;
    el.appendChild(d);
  });
}

function _initProblemsPanel() {
  const el = document.getElementById('problems-lines');
  if (!el || el.children.length) return;
  const problems = [
    { icon: 'warn', msg: 'Needs more coffee ☕', detail: 'Warning: Developer caffeine levels critically low.', src: 'portfolio/developer.ts:1' },
    { icon: 'warn', msg: 'Domain layer looking a bit thin.', detail: 'Did you skip the Business Logic today?', src: 'portfolio/domain/BusinessLogic.cs:42' },
  ];
  const header = document.createElement('div');
  header.style.cssText = 'padding:6px 0 10px; color:var(--fg3); font-size:11px;';
  header.innerHTML = `<span style="color:var(--red)">⊘ 0 Errors</span> &nbsp; <span style="color:var(--yellow)">⚠ ${problems.length} Warnings</span>`;
  el.appendChild(header);
  problems.forEach(({ icon, msg, detail, src }) => {
    const d = document.createElement('div');
    d.className = 'prob-item';
    d.innerHTML = `
      <span class="prob-icon-${icon}">${icon === 'warn' ? '⚠' : '✔'}</span>
      <div>
        <div class="prob-msg">${msg}</div>
        <div class="prob-src">${detail} &nbsp;·&nbsp; <em>${src}</em></div>
      </div>`;
    el.appendChild(d);
  });
}

function _initDebugPanel() {
  const el = document.getElementById('debug-lines');
  if (!el || el.children.length) return;
  const m = DATA?.meta || {};
  const vars = [
    { comment: '// System Information', isComment: true },
    { kw: 'const', name: 'developer', val: `"${m.name || 'Oğuzhan'}"` },
    { kw: 'const', name: 'role', val: `"${m.role || 'Full-Stack / .NET Developer'}"` },
    { kw: 'const', name: 'location', val: `"${m.location || 'Istanbul, TR'}"` },
    { kw: 'const', name: 'status', val: `"Open to Internships"` },
    { kw: 'const', name: 'openToWork', val: 'true' },
    { comment: '', isComment: true },
    { comment: '// Tech Stack', isComment: true },
    { kw: 'const', name: 'primaryStack', val: '["ASP.NET Core", "C#", "MS SQL Server", "Entity Framework"]' },
    { kw: 'const', name: 'frontendSkills', val: '["React", "TypeScript", "Vite"]' },
    { kw: 'const', name: 'tooling', val: '["Docker", "Git", "Azure", "Postman"]' },
    { comment: '', isComment: true },
    { comment: '// Portfolio', isComment: true },
    { kw: 'const', name: 'portfolioVersion', val: '"2.0.0"' },
    { kw: 'const', name: 'totalProjects', val: String((DATA?.projects || []).length || 4) },
    { kw: 'const', name: 'builtWith', val: '"Vanilla JS + Love + Coffee"' },
  ];
  vars.forEach(v => {
    const d = document.createElement('div');
    d.className = 'dbg-line';
    if (v.isComment) {
      d.innerHTML = `<span class="dbg-comment">${v.comment}</span>`;
    } else {
      d.innerHTML = `<span class="dbg-kw">${v.kw}</span> <span class="dbg-var">${v.name}</span> <span class="dbg-sep">=</span> <span class="dbg-str">${v.val}</span><span class="dbg-sep">;</span>`;
    }
    el.appendChild(d);
  });
}

