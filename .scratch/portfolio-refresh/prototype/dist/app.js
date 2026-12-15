/* Desktop windows, navigation and Markdown content. */
(async function () {
  const params = new URLSearchParams(location.search);
  const variants = { A: 'Personal desktop', B: 'Research directory', C: 'Open notebook' };
  const localPreview = ['localhost', '127.0.0.1'].includes(location.hostname) || location.protocol === 'file:';
  const variant = localPreview && Object.hasOwn(variants, params.get('variant')) ? params.get('variant') : 'B';
  let data = window.PORTFOLIO_CONTENT;
  if (localPreview && location.protocol.startsWith('http')) {
    try {
      const response = await fetch('/api/content', { cache: 'no-store' });
      if (response.ok) data = await response.json();
    } catch (_) { /* A saved static preview can run without the content server. */ }
  }
  const about = data.about;
  const entries = data.entries;
  const featured = entries.filter(entry => entry.featured);
  const mobile = matchMedia('(max-width: 700px)');
  const windows = new Map();
  const desktopTitle = document.title;
  const description = document.createElement('meta');
  description.name = 'description';
  document.head.append(description);
  let active = null;
  let layer = 10;
  const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shortcutURL = value => /^(https?:\/\/|assets\/)/i.test(String(value || '')) ? value : '';
  const contactShortcut = { id: 'contact', title: 'Contact', icon: 'mail' };
  const portfolioShortcut = { id: 'portfolio', title: 'Portfolio', icon: 'folder' };
  const shortcuts = [
    { id: 'linkedin', title: 'LinkedIn', icon: 'linkedin', url: shortcutURL(about.linkedin_url), message: 'My LinkedIn profile will be linked here.' },
    { id: 'cv', title: 'CV', icon: 'cv', url: shortcutURL(about.cv_url), message: 'An updated CV is in review. You can find me on LinkedIn or book a conversation through Contact.' },
    { id: 'meeting', title: 'Book a Meeting', icon: 'calendar', url: shortcutURL(about.meeting_url), message: 'My meeting calendar will be linked here.' },
  ];
  const email = about.email;
  shortcuts.push({
    id: 'email', title: 'Email', icon: 'email',
    url: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '') ? `mailto:${email}` : '',
    message: 'You can reach me through LinkedIn or book a meeting.',
  });
  const elsewhere = [
    { title: 'Substack', icon: 'substack', url: shortcutURL(about.substack_url) },
    { title: 'Twitter', icon: 'twitter', url: shortcutURL(about.twitter_url) },
  ].filter(link => link.url);
  document.body.dataset.variant = variant;
  if (params.has('embed')) document.body.classList.add('embedded');

  const drawings = {
    journey: window.JourneyArt?.mapDrawing,
    folder: '<path d="M2 9h12l3 4h13v17H2z" fill="#222"/><path d="M3 10h10l3 4h13v14H3z" fill="#cf9d27"/><path d="M4 16h27l-4 13H1z" fill="#ffe786" stroke="#222"/><path d="M5 17h24l-1 2H4z" fill="#fff6bb"/>',
    person: '<path d="M3 4h26v22H3zM12 26h9v3h5v2H7v-2h5z" fill="#252525"/><path d="M4 5h24v19H4z" fill="#c0c0c0"/><path d="M6 7h20v14H6z" fill="#000080"/><path d="M13 8h7v7h-7z" fill="#ffcf99"/><path d="M10 16h13v5H10z" fill="#52b4bc"/><path d="M12 8h9v3h-9z" fill="#322e2e"/><path d="M4 5h24v2H4z" fill="#fff"/>',
    research: '<circle cx="16" cy="15" r="12" fill="#e6f9ed" stroke="#17203e" stroke-width="2"/><ellipse cx="16" cy="15" rx="5" ry="12" fill="none" stroke="#568cb4"/><path d="M4 15h24M6 9h20M6 21h20" stroke="#568cb4"/><path d="M9 6h6v3h-3v4H7v-3h2zM18 16h8v5h-4v4h-4z" fill="#409673"/><path d="M24 23l7 7" stroke="#1f1f1f" stroke-width="5"/><path d="M25 23l6 6" stroke="#b5b5b5" stroke-width="2"/>',
    film: '<path d="M3 3h27v27H3z" fill="#292439"/><path d="M8 5h17v23H8z" fill="#a394cc"/><path d="M9 15h15v2H9z" fill="#292439"/><path d="M4 5h3v4H4zM4 12h3v4H4zM4 19h3v4H4zM26 5h3v4h-3zM26 12h3v4h-3zM26 19h3v4h-3z" fill="#fbf5da"/><path d="M12 7l8 4-8 3zM12 18l8 4-8 3z" fill="#f7f1d5"/>',
    instagram: '<path d="M5 2h18v3h5v5h3v14h-3v5h-5v3H5v-3H2v-5H0V10h2V5h3z" fill="#39264a"/><path d="M5 5h7v4H5zM2 10h5v5H2zM22 5h4v5h-4zM26 10h3v8h-3z" fill="#f26b5b"/><path d="M12 5h6v4h-6zM7 9h4v4H7zM23 18h6v5h-6z" fill="#f6c34b"/><path d="M7 23h15v4H7zM2 18h5v5H2z" fill="#a94d91"/><path d="M10 11h11v3h3v10h-3v3H10v-3H7V14h3z" fill="#fff7e8"/><path d="M12 14h7v3h3v5h-3v3h-7v-3h-3v-5h3z" fill="#39264a"/><path d="M13 17h5v2h2v3h-2v2h-5v-2h-2v-3h2z" fill="#fff7e8"/><path d="M21 12h3v3h-3z" fill="#39264a"/>',
    campaign: '<path d="M4 12h10L28 4v23l-14-8H4z" fill="#eee" stroke="#262626" stroke-width="2"/><path d="M14 12l12-6v19l-12-7z" fill="#c95248"/><path d="M8 20h7v10H9z" fill="#334f84" stroke="#222"/><path d="M2 13h5v6H2z" fill="#669cbe"/><path d="M28 5v21" stroke="#ffaaa0"/>',
    writing: '<path d="M6 2h16l5 5v24H6z" fill="#fffff5" stroke="#222"/><path d="M22 2v6h5M10 11h12M10 15h12M10 19h9M10 23h8" stroke="#777"/><path d="M22 13l6 3-8 15-5 1 1-5z" fill="#e7c04f" stroke="#333"/><path d="M16 27l4 4-5 1z" fill="#333"/>',
    mail: '<path d="M2 8h29v20H2z" fill="#ffffe8" stroke="#222"/><path d="M3 9l13 10L30 9M3 27l10-10M30 27L20 17" fill="none" stroke="#777"/><path d="M25 5h6v7h-6z" fill="#ba5d64" stroke="#222"/>',
    email: '<path d="M2 7h29v21H2z" fill="#fff5d3" stroke="#222"/><path d="M3 8l13 10L30 8M3 27l10-10M30 27L20 17" fill="none" stroke="#5a6f84"/><path d="M24 1h10v10H24z" fill="#1d5491" stroke="#222"/><path d="M26 3h6v6h-6V3m2 2h2v2h-2z" fill="#fff" fill-rule="evenodd"/>',
    linkedin: '<path d="M3 3h28v28H3z" fill="#075a8c" stroke="#222"/><path d="M4 4h26v2H6v24H4z" fill="#78b7d6"/><path d="M7 8h5v5H7zM7 15h5v12H7zM15 15h4v2l3-2h3l3 3v9h-5v-8h-4v8h-4z" fill="#fff"/>',
    calendar: '<path d="M3 6h28v25H3z" fill="#ffffee" stroke="#222"/><path d="M4 7h26v7H4z" fill="#bd4f4b"/><path d="M5 8h24v2H5z" fill="#f49d8d"/><path d="M9 3h3v7H9zM22 3h3v7h-3z" fill="#c0c0c0" stroke="#333"/><path d="M7 17h4v3H7zM14 17h4v3h-4zM21 17h4v3h-4zM7 23h4v3H7zM14 23h4v3h-4z" fill="#587e9b"/><path d="M21 23h5v5h-5z" fill="#bd4f4b"/><path d="M4 30h26" stroke="#92928a"/>',
    cv: '<path d="M6 2h16l6 6v23H6z" fill="#fffff5" stroke="#222"/><path d="M22 2v6h6" fill="#c0c0c0" stroke="#777"/><path d="M10 11h4v4h-4zM9 16h6v3H9z" fill="#366b9a"/><path d="M18 12h6M18 16h6M10 23h14M10 26h14" stroke="#777"/><path d="M7 3h13M7 3v27" stroke="#fff"/>',
    substack: '<path fill="#ff6819" stroke="#8c3300" d="M5 3h24v4H5zM5 10h24v3H5zM5 16h24v15l-12-6-12 6z"/>',
    twitter: '<path fill="#1da1f2" shape-rendering="geometricPrecision" d="M32 7a13 13 0 0 1-3.6 1 6.3 6.3 0 0 0 2.8-3.5 13 13 0 0 1-4 1.5A6.3 6.3 0 0 0 16.4 12 18 18 0 0 1 3.5 5.5a6.3 6.3 0 0 0 2 8.4A6 6 0 0 1 2.7 13a6.3 6.3 0 0 0 5 6.3 6 6 0 0 1-2.8.1 6.3 6.3 0 0 0 5.9 4.4A12.7 12.7 0 0 1 1.5 26.4 17.9 17.9 0 0 0 29 10.2 13 13 0 0 0 32 7Z"/>',
    start: '<path d="M2 5l12-2v12H2z" fill="#dd5046"/><path d="M17 3l12 2v10H17z" fill="#459965"/><path d="M2 18h12v12L2 28z" fill="#3e79cb"/><path d="M17 18h12v10l-12 2z" fill="#e9c659"/><path d="M1 4l13-2M16 2l14 2M1 17h13M16 17h14" stroke="#222"/>',
  };
  const icon = (name = 'folder', small = false) => `<svg class="pixel-icon ${small ? 'small-icon' : ''}" viewBox="0 0 34 34" aria-hidden="true" shape-rendering="crispEdges">${drawings[name] || drawings.folder}</svg>`;
  const shortcutLink = (link, className) => {
    const label = `${icon(link.icon)}<span>${e(link.title)}</span>`;
    if (!link.url) return `<button class="${className}" data-open="${e(link.id)}">${label}</button>`;
    const external = link.url.startsWith('mailto:') ? '' : ' target="_blank" rel="noopener noreferrer"';
    return `<a class="${className}" data-shortcut href="${e(link.url)}"${external}>${label}</a>`;
  };
  const portrait = (caption = true) => `<figure class="portrait-frame"><img class="portrait" src="assets/nobel-portrait.jpg" alt="Portrait of Nobel Rimal">${caption ? '<figcaption>nobel.jpg</figcaption>' : ''}</figure>`;
  const row = entry => `<button class="work-row" data-open="${e(entry.id)}">${icon(entry.icon)}<span class="row-copy"><strong>${e(entry.short_title || entry.title)}</strong><small>${e(entry.type)} · ${e(entry.role)}</small></span><span class="arrow" aria-hidden="true">↗</span></button>`;
  const featuredHeading = '<div class="section-heading"><h2>Selected work</h2><button class="text-button" data-open="work">Open all work ↗</button></div>';

  const skillsIndex = () => `<section class="skills-index" aria-label="Skills and examples"><h2>Explore by skill</h2>${(data.skills || []).map(skill => `<details><summary>${e(skill.title)}</summary><div class="prose">${skill.html}</div></details>`).join('')}</section>`;
  const profileDetails = () => {
    const skills = [
      ['Languages', about.languages],
      ['Research methods', about.research_methods],
      ['Data, code, and archives', about.data_code_archives],
      ['Design and media', about.design_media],
      ['Interests', about.interests],
    ];
    return `<div class="about-copy">${about.html}</div>
      <details class="profile-skills">
        <summary>Skills &amp; Interests</summary>
        <dl>${skills.map(([label, value]) =>
          `<div><dt>${label}:</dt> <dd>${e(value)}</dd></div>`).join('')}</dl>
      </details>`;
  };

  function workDirectory() {
    const groups = [...new Set(entries.map(entry => entry.category || 'Other work'))];
    return groups.map(group => `<section class="work-group"><h2>${e(group)}</h2>${entries.filter(entry => (entry.category || 'Other work') === group).map(entry => `<button class="work-row" data-open="${e(entry.id)}">${icon(entry.icon)}<span class="row-copy"><strong>${e(entry.title)}</strong><small>${e(entry.summary)}</small></span><span class="arrow" aria-hidden="true">↗</span></button>`).join('')}</section>`).join('');
  }

  function VariantA() {
    return `<div class="personal-intro"><div>${portrait()}<div class="profile-location">${e(about.location)}</div></div><div><div class="eyebrow">Research / internet culture / communication</div><h1 class="profile-name">${e(about.name)}</h1><p class="profile-headline">${e(about.headline)}</p><p class="profile-summary">${e(about.summary)}</p>${profileDetails()}</div></div><section class="selected-section">${featuredHeading}${featured.map(entry => row(entry)).join('')}${skillsIndex()}</section><div class="profile-footer"><span>Research notes & published writing</span><button class="text-button" data-open="writing">Read something ↗</button></div>`;
  }

  function VariantB() {
    return `<div class="explorer-layout">
        <nav class="explorer-tree" aria-label="About Me links">
          <div class="tree-root">${icon('person', true)} Nobel's computer</div>
          <button class="tree-item current" data-open="about" aria-current="page">${icon('person')} About Me</button>
          ${shortcutLink(portfolioShortcut, 'tree-item')}
          <h2 class="tree-label">Contact</h2>
          ${shortcuts.map(link => shortcutLink(link, 'tree-item')).join('')}
          ${elsewhere.length ? '<h2 class="tree-label">Elsewhere</h2>' : ''}
          ${elsewhere.map(link => shortcutLink(link, 'tree-item')).join('')}
        </nav>
        <section class="directory-main">
          <div class="directory-heading">
            <div>
              <h1>${e(about.name)}</h1>
              <p class="directory-byline">he/they<br>researcher, designer and journalist</p>
            </div>
            <img class="portrait" src="assets/nobel-portrait.jpg" alt="Nobel Rimal">
          </div>
          <p>${e(about.summary)}</p>
          ${profileDetails()}
          <div class="portfolio-cta">
            <button class="classic-button" data-open="portfolio">Explore my portfolio ${icon('folder', true)}</button>
          </div>
        </section>
      </div>`;
  }

  function VariantC() {
    return `<div class="notebook-layout"><article class="notebook-paper"><div class="notebook-date">readme.txt / ${e(about.location)}</div><h1>Hi, I'm Nobel.</h1><p class="lead">${e(about.headline)}</p><p>${e(about.summary)}</p>${profileDetails()}${skillsIndex()}<p class="notebook-signature">Nobel</p><button class="text-button" data-open="writing">A little more reading ↗</button></article><aside class="notebook-margin">${portrait()}<div class="eyebrow">A few things I've worked on</div>${featured.map(entry => `<button class="margin-link" data-open="${e(entry.id)}">${icon(entry.icon)}<span>${e(entry.short_title || entry.title)}</span></button>`).join('')}<button class="margin-link" data-open="work">${icon('folder')}<span>All work</span></button></aside></div>`;
  }

  function getWindowContent(id) {
    if (id === 'journey') return {
      title: `Journey — ${data.journey.title}`,
      icon: 'journey',
      body: window.JourneyReader.render(data.journey),
      status: data.journey.title,
    };
    if (id === 'about') return { title: 'About Me', icon: 'person', body: ({ A: VariantA, B: VariantB, C: VariantC })[variant](), about: true, status: 'A few things about Nobel Rimal' };
    if (id === 'portfolio') return {
      title: 'Portfolio', icon: 'folder', body: window.PortfolioReader.render(), status: 'Portfolio',
    };
    if (id === 'work') return { title: 'Work archive', icon: 'folder', body: `<section class="work-directory"><div class="eyebrow">Research, projects & experience</div><h1>Work archive</h1><p>Open an entry for my part in the work and what came out of it.</p>${workDirectory()}</section>`, status: `${entries.length} work entries` };
    if (id === 'writing' || id === 'contact') {
      const page = data.pages[id];
      const routes = id === 'contact' ? `<div class="contact-routes">${shortcuts.filter(item => item.url).map(item => shortcutLink(item, 'contact-link')).join('')}</div><p><button class="text-button" data-open="cv">CV</button></p>` : '';
      return { title: page.title, icon: id === 'writing' ? 'writing' : 'mail', body: `<article class="document"><h1>${e(page.title)}</h1><p class="document-summary">${e(page.summary)}</p><div class="prose">${page.html}</div>${routes}</article>`, status: page.title };
    }
    const shortcut = shortcuts.find(item => item.id === id);
    if (shortcut) return { title: shortcut.title, icon: shortcut.icon, body: `<section class="document"><div class="eyebrow">${e(about.name)}</div><h1>${e(shortcut.title)}</h1><p class="empty-note">${e(shortcut.message)}</p></section>`, status: 'Coming soon' };
    const entry = entries.find(item => item.id === id);
    if (!entry) return null;
    const isNepstalgia = entry.id === 'nepstalgia';
    const entryHTML = isNepstalgia
      ? entry.html.replace(/<a href="https:\/\/www\.instagram\.com\/nepstalgia\/?"[^>]*>[^<]*<\/a>/, `<a class="instagram-button" href="https://www.instagram.com/nepstalgia/" target="_blank" rel="noopener noreferrer">${icon('instagram')}<span>Visit Nepstalgia on Instagram</span><span class="instagram-arrow" aria-hidden="true">↗</span></a>`)
      : entry.html;
    return { title: entry.title, icon: entry.icon, body: `<article class="document">${isNepstalgia ? '' : `<div class="eyebrow">${e(entry.type)}</div>`}<h1>${e(entry.title)}</h1><p class="document-summary">${e(entry.summary)}</p>${isNepstalgia ? '' : `<div class="document-role">My role: ${e(entry.role)}</div>`}<div class="prose">${entryHTML}</div></article>`, status: isNepstalgia ? 'Nepstalgia' : `${entry.type} · ${entry.role}` };
  }

  function renderDesktop() {
    const links = [
      { id: 'about', title: 'About Me', icon: 'person' },
      { id: 'journey', title: 'Journey', icon: 'journey' },
      portfolioShortcut,
      shortcuts.find(item => item.id === 'cv'),
      contactShortcut,
      shortcuts.find(item => item.id === 'linkedin'),
    ];
    document.querySelector('#desktop').innerHTML = `<nav class="desktop-icons" aria-label="Desktop icons">${links.map(link => shortcutLink(link, 'desktop-icon')).join('')}</nav><div class="wallpaper-mark" aria-hidden="true">nobel<br>rimal</div>`;
    const startLinks = [
      ...links, ...shortcuts.filter(item => !links.includes(item)),
      { id: 'writing', title: 'Writing & talks', icon: 'writing' },
      { id: 'work', title: 'Work archive', icon: 'folder' },
      ...entries.map(entry => ({ id: entry.id, title: entry.short_title || entry.title, icon: entry.icon })),
    ];
    document.querySelector('#start-menu').innerHTML = startLinks.map(link => shortcutLink(link, 'start-item')).join('');
  }

  // One address for each desktop window, chapter and portfolio step.
  const pages = new Map();
  const routes = new Map();

  function register(id, hash, label, parent, chapter = '') {
    const address = { id, hash, label, parent, chapter };
    routes.set(hash, address);
    if (!chapter) pages.set(id, address);
    return address;
  }

  const home = register('about', '', 'About Me');
  const desktop = register(null, '#desktop', 'Desktop');
  const journey = register('journey', '#journey', 'Journey');
  const portfolio = register('portfolio', '#portfolio', 'Portfolio');
  const archive = register('work', '#work', 'Work archive');
  register('writing', '#writing', data.pages.writing.title);
  register('contact', '#contact', data.pages.contact.title);
  for (const shortcut of shortcuts) {
    register(shortcut.id, '#' + shortcut.id, shortcut.title);
  }
  for (const entry of entries) {
    register(entry.id, '#work/' + encodeURIComponent(entry.id), entry.short_title || entry.title, archive);
  }
  for (const chapter of data.journey.chapters) {
    register('journey', '#journey/' + chapter.id, chapter.label, journey, chapter.id);
  }
  const { projects, archive: archivedProjects } = window.PORTFOLIO_COPY;
  for (const project of [...projects, ...archivedProjects]) {
    let opening;
    const title = project.title;
    window.PORTFOLIO_STEPS[project.id].forEach((step, index) => {
      const beat = window.portfolioBeatId(project.id, step, index);
      const label = index === 0 ? title : (index + 1) + '. ' + step.heading;
      const address = register('portfolio', '#portfolio/' + beat, label, opening || portfolio, beat);
      if (!index) {
        opening = address;
        routes.set('#portfolio/' + project.id, address);
      }
    });
  }

  for (const [project, rows] of Object.entries(window.PORTFOLIO_LEGACY_ROWS)) {
    rows.forEach((row, i) => {
      const step = window.PORTFOLIO_STEPS[project][row - 1];
      const id = window.portfolioBeatId(project, step, row - 1);
      routes.set('#portfolio/' + project + '-' + (i + 1), routes.get('#portfolio/' + id));
    });
  }

  // Accept bookmarks made before top-level windows had their own URLs.
  routes.set('#about', home);
  routes.set('#portfolio/memepatra-features', routes.get('#portfolio/memepatra-3'));
  for (const page of pages.values()) {
    if (page.id) routes.set('#work/' + encodeURIComponent(page.id), page);
  }

  function resolveAddress(hash) {
    if (routes.has(hash)) return routes.get(hash);
    if (hash.startsWith('#journey/')) return journey;
    if (hash.startsWith('#portfolio/')) return portfolio;
    return home;
  }

  const backButton = `<button class="site-back bevel" data-back>
    <svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges">
      <path d="M1 8l7-7v4h7v6H8v4z" fill="currentColor" stroke="#163720"/>
      <path d="M3 8l4-4v2h7" fill="none" stroke="#b6f6b3"/>
    </svg>Back</button>`;

  function addressBar() {
    return `<div class="explorer-address">
      ${backButton}
      <span class="address-label">Address</span>
      <nav class="address-path inset" aria-label="Address"></nav>
      <button class="copy-address bevel" data-copy-link aria-label="Copy link" title="Copy link">
        <svg viewBox="0 0 16 16" aria-hidden="true" shape-rendering="crispEdges">
          <path d="M1 1h8v11H1z" fill="white" stroke="#222"/>
          <path d="M3 4h4M3 6h4M3 8h3" stroke="#727272"/>
          <path d="M6 4h6l3 3v8H6z" fill="#ffffe8" stroke="#222"/>
          <path d="M12 4v3h3M8 9h5M8 11h5M8 13h4" fill="none" stroke="#124e9b"/>
        </svg><span>Copy link</span>
      </button>
    </div>`;
  }

  function renderPath(item) {
    const { address, element, spec } = item;
    const path = element.querySelector('.address-path');
    if (path.dataset.hash === address.hash) return;
    path.dataset.hash = address.hash;
    const parts = [];
    for (let part = address; part; part = part.parent) parts.unshift(part);
    const labels = ['C:\\Nobel', ...parts.map(part => part.label)];
    path.title = labels.join('\\');
    const root = `<a class="address-root" href="#" title="About Me">${labels[0]}</a>`;
    const crumbs = parts.map(part => part === address
      ? `<span aria-current="page">${e(part.label)}</span>`
      : `<a href="${e(part.hash)}">${e(part.label)}</a>`);
    path.innerHTML = icon(spec.icon, true) + [root, ...crumbs].join('<span class="path-separator" aria-hidden="true">\\</span>');
  }

  async function copyLink(button) {
    const address = windows.get(button.closest('.window').dataset.window).address;
    const url = new URL(location.href);
    url.hash = address.hash;
    try {
      await navigator.clipboard.writeText(url.href);
      const label = button.querySelector('span');
      label.textContent = 'Copied';
      button.classList.add('copied');
      document.querySelector('#announcer').textContent = 'Link copied';
      setTimeout(() => {
        label.textContent = 'Copy link';
        button.classList.remove('copied');
      }, 1500);
    } catch {
      window.prompt('Copy this link', url.href);
    }
  }

  function updateBackButtons() {
    // Only traverse browser history when this site created the preceding visit.
    const atStart = active === 'about' && !history.state?.siteBack;
    document.querySelectorAll('[data-back]').forEach(button => { button.disabled = atStart; });
  }

  function goBack() {
    document.querySelector('#start-menu').hidden = true;
    if (history.state?.siteBack) {
      rememberPosition();
      history.back();
      return;
    }
    // A shared link can be the first page of a visit.
    const parent = windows.get(active)?.address.parent || home;
    if (active && parent.id !== active) removeWindow(active);
    openWindow(parent.id, true, 'replace', parent);
  }

  function rememberPosition() {
    const item = windows.get(active);
    if (!item || item.address.hash !== location.hash) return;
    const pane = item.scroller;
    const position = { top: pane.scrollTop, width: pane.clientWidth, height: pane.clientHeight };
    history.replaceState({ ...history.state, position }, '');
  }

  function updateAddress(mode) {
    const item = windows.get(active);
    const address = item?.address || desktop;
    const chapter = active === 'journey' && data.journey.chapters.find(part => part.id === address.chapter);
    document.title = active === 'journey'
      ? [chapter?.title, data.journey.title, about.name].filter(Boolean).join(' — ')
      : active === 'about' ? desktopTitle : `${address.label} — ${about.name}`;
    description.content = active === 'journey'
      ? `Nobel Rimal’s internet autobiography. ${chapter?.title || data.journey.title}.`
      : about.summary;
    if (item) renderPath(item);
    if (mode === 'none') return;

    const url = new URL(location.href);
    url.hash = address.hash;
    const push = mode === 'push' && url.href !== location.href;
    const state = {
      siteBack: push || Boolean(history.state?.siteBack),
      openWindows: [...windows.keys()],
      minimised: [...windows.keys()].filter(id => windows.get(id).element.hidden),
    };
    // Keep the saved offset when revisiting the same entry with Back or Forward.
    if (url.href === location.href && history.state?.position) state.position = history.state.position;
    if (push) history.pushState(state, '', url);
    else history.replaceState(state, '', url);
    updateBackButtons();
  }

  function focusWindow(id, moveFocus = false, historyMode = 'push') {
    const item = windows.get(id);
    if (!item) return;
    if (historyMode === 'push' && active !== id) rememberPosition();
    item.element.hidden = false;
    active = id;
    item.element.style.zIndex = ++layer;
    windows.forEach((window, key) => window.element.classList.toggle('inactive', key !== active));
    if (moveFocus) item.element.focus({ preventScroll: true });
    updateAddress(historyMode);
    renderTaskbar();
  }

  function readerChanged(item, chapter, mode = 'replace') {
    if (item.element.hidden || !item.element.isConnected) return;
    const page = pages.get(item.address.id);
    const address = chapter ? routes.get(page.hash + '/' + chapter) : page;
    if (!address || address === item.address) return;
    const isActive = active === address.id;
    if (isActive && mode === 'push') rememberPosition();
    item.address = address;
    if (isActive) updateAddress(mode);
    else renderPath(item);
  }

  function openWindow(id, moveFocus = true, historyMode = 'push', address) {
    document.querySelector('#start-menu').hidden = true;
    if (windows.has(id)) {
      const item = windows.get(id);
      if (address) {
        if (historyMode === 'push' && active === id) rememberPosition();
        item.address = address;
      }
      focusWindow(id, moveFocus, historyMode);
      if (address) item.reader?.go(address.chapter, moveFocus);
      return;
    }
    const spec = getWindowContent(id);
    if (!spec) return;
    if (mobile.matches) {
      if (historyMode === 'push') rememberPosition();
      windows.forEach((_, key) => removeWindow(key));
    }
    const el = document.createElement('section');
    el.className = `window ${spec.about ? 'about-window' : 'content-window'}`;
    if (id === 'journey' || id === 'portfolio') el.classList.add(`${id}-window`);
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', spec.title);
    el.tabIndex = -1;
    el.dataset.window = id;
    el.innerHTML = `<header class="titlebar">${icon(spec.icon)}<span class="window-title">${e(spec.title)}</span><div class="window-controls"><button class="window-control bevel" data-action="minimise" aria-label="Minimise ${e(spec.title)}"><span class="minimise-mark" aria-hidden="true"></span></button><button class="window-control bevel" data-action="maximise" aria-label="Maximise ${e(spec.title)}">□</button><button class="window-control bevel" data-action="close" aria-label="Close ${e(spec.title)}">×</button></div></header><nav class="window-menubar" aria-label="Window navigation"><button class="menu-button" data-open="about">About Me</button><button class="menu-button" data-open="journey">Journey</button><button class="menu-button" data-open="portfolio">Portfolio</button><button class="menu-button" data-open="writing">Writing & talks</button><button class="menu-button" data-open="contact">Contact</button></nav>
      ${addressBar()}
      <div class="window-main inset">${spec.body}</div><footer class="statusbar"><span>${e(spec.status)}</span><span>${e(about.location)} · ${e(about.name)}</span></footer>`;
    document.querySelector('#windows').append(el);
    const scroller = el.querySelector('#editorial') || el.querySelector('.window-main');
    const item = { element: el, spec, scroller, address: address || pages.get(id) };
    windows.set(id, item);
    el.addEventListener('pointerdown', event => {
      if (active !== id && !event.target.closest('[data-back]')) focusWindow(id);
    });
    wireDrag(el);
    if (id === 'journey') {
      item.reader = window.JourneyReader.mount(el, data.journey, chapter => readerChanged(item, chapter));
    } else if (id === 'portfolio') {
      item.reader = window.PortfolioReader.mount(el, (beat, mode) => readerChanged(item, beat, mode));
    }
    focusWindow(id, moveFocus, historyMode);
    if (address) item.reader?.go(address.chapter, moveFocus);
    document.querySelector('#announcer').textContent = `${spec.title} opened`;
  }

  function removeWindow(id) {
    const item = windows.get(id);
    item.reader?.destroy();
    item.element.remove();
    windows.delete(id);
    if (active === id) active = null;
  }

  function closeWindow(id) {
    const item = windows.get(id);
    if (!item) return;
    rememberPosition();
    removeWindow(id);
    const remaining = [...windows.entries()].filter(([, value]) => !value.element.hidden);
    if (remaining.length) {
      remaining.sort((a, b) => Number(b[1].element.style.zIndex) - Number(a[1].element.style.zIndex));
      focusWindow(remaining[0][0], true);
    } else {
      active = null;
      updateAddress('push');
      renderTaskbar();
      const target = [...document.querySelectorAll('.desktop-icon')].find(button => button.dataset.open === id);
      (target || document.querySelector('.desktop-icon[data-open="portfolio"]'))?.focus();
    }
    document.querySelector('#announcer').textContent = `${item.spec.title} closed`;
  }

  function minimiseWindow(id) {
    const item = windows.get(id);
    if (!item) return;
    rememberPosition();
    item.reader?.pause?.();
    item.element.hidden = true;
    active = null;
    const remaining = [...windows.entries()].filter(([, value]) => !value.element.hidden);
    remaining.sort((a, b) => Number(b[1].element.style.zIndex) - Number(a[1].element.style.zIndex));
    if (remaining.length) focusWindow(remaining[0][0], true);
    else {
      updateAddress('push');
      renderTaskbar();
      document.querySelector(`[data-task="${CSS.escape(id)}"]`)?.focus();
    }
  }

  function renderTaskbar() {
    const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kathmandu' }).format(new Date());
    document.querySelector('#taskbar').innerHTML = `<button class="start-button bevel" id="start-toggle" aria-expanded="${!document.querySelector('#start-menu').hidden}">${icon('start')}Start</button><span class="task-divider"></span>${active === null ? backButton : ''}<div class="tasks">${[...windows.entries()].map(([id, item]) => `<button class="task-button bevel ${id === active ? 'active' : ''}" data-task="${e(id)}" aria-label="Restore ${e(item.spec.title)}">${icon(item.spec.icon)}<span>${e(item.spec.title)}</span></button>`).join('')}</div><div class="task-clock" title="Kathmandu time">${time} NPT</div>`;
    const state = document.querySelector('.state-label');
    if (state) state.textContent = active ? `${windows.get(active).spec.title} open` : 'Desktop';
  }

  function wireDrag(el) {
    const titlebar = el.querySelector('.titlebar');
    titlebar.addEventListener('dblclick', event => {
      if (!mobile.matches && !event.target.closest('button')) el.classList.toggle('maximised');
    });
    titlebar.addEventListener('pointerdown', event => {
      if (event.target.closest('button') || mobile.matches || el.classList.contains('maximised')) return;
      event.preventDefault();
      const rect = el.getBoundingClientRect();
      const offsetX = event.clientX - rect.left;
      const offsetY = event.clientY - rect.top;
      titlebar.setPointerCapture(event.pointerId);
      function move(next) {
        const maxX = Math.max(0, innerWidth - el.offsetWidth);
        const maxY = Math.max(0, innerHeight - el.offsetHeight - 40);
        el.style.left = `${Math.max(0, Math.min(maxX, next.clientX - offsetX))}px`;
        el.style.top = `${Math.max(0, Math.min(maxY, next.clientY - offsetY))}px`;
      }
      function stop() {
        titlebar.removeEventListener('pointermove', move);
        titlebar.removeEventListener('pointerup', stop);
        titlebar.removeEventListener('pointercancel', stop);
      }
      titlebar.addEventListener('pointermove', move);
      titlebar.addEventListener('pointerup', stop);
      titlebar.addEventListener('pointercancel', stop);
    });
  }

  function switchVariant(direction) {
    const keys = Object.keys(variants);
    const next = keys[(keys.indexOf(variant) + direction + keys.length) % keys.length];
    const url = new URL(location.href);
    url.searchParams.set('variant', next);
    url.hash = '';
    location.href = url.href;
  }

  function renderSwitcher() {
    if (!localPreview) return;
    document.querySelector('#prototype-controls').innerHTML = `<span class="preview-badge">DESIGN<br>PREVIEW</span><button class="switch-button" data-switch="-1" aria-label="Previous design">←</button><span class="variant-label"><strong>${variant} · ${variants[variant]}</strong><small>Draft copy · ${entries.length} Markdown entries</small></span><button class="switch-button" data-switch="1" aria-label="Next design">→</button><button class="phone-button" id="phone-toggle">${params.has('phone') ? 'Desktop' : 'Phone'}</button><span class="state-label">About Me open</span>`;
    if (params.has('phone') && !params.has('embed')) {
      const frame = document.createElement('div');
      frame.className = 'phone-shell';
      const url = new URL(location.href);
      url.searchParams.delete('phone');
      url.searchParams.set('embed', '1');
      frame.innerHTML = `<iframe src="${e(url.href)}" title="Phone viewport preview"></iframe>`;
      document.body.append(frame);
    }
  }

  document.addEventListener('click', event => {
    if (event.defaultPrevented) return;
    const internalLink = event.target.closest('a[href^="#"]');
    if (internalLink && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      const address = routes.get(internalLink.hash);
      if (!address) return;
      event.preventDefault();
      openWindow(address.id, true, 'push', address);
      return;
    }
    if (event.target.closest('a[data-shortcut]')) {
      document.querySelector('#start-menu').hidden = true;
      renderTaskbar();
      return;
    }
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-back')) return goBack();
    if (button.hasAttribute('data-copy-link')) return copyLink(button);
    if (button.dataset.open) openWindow(button.dataset.open);
    if (button.dataset.task) {
      if (active === button.dataset.task) minimiseWindow(button.dataset.task);
      else focusWindow(button.dataset.task, true);
    }
    if (button.dataset.action) {
      const el = button.closest('.window');
      const id = el.dataset.window;
      if (button.dataset.action === 'close') closeWindow(id);
      if (button.dataset.action === 'minimise') minimiseWindow(id);
      if (button.dataset.action === 'maximise') el.classList.toggle('maximised');
    }
    if (button.id === 'start-toggle') {
      const menu = document.querySelector('#start-menu');
      menu.hidden = !menu.hidden;
      renderTaskbar();
    }
    if (button.dataset.switch) switchVariant(Number(button.dataset.switch));
    if (button.id === 'phone-toggle') {
      const url = new URL(location.href);
      if (params.has('phone')) url.searchParams.delete('phone');
      else url.searchParams.set('phone', '1');
      location.href = url.href;
    }
  });

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.target.closest('input, textarea, select, [contenteditable]')) return;
    if (localPreview && !['journey', 'portfolio'].includes(active) && !params.has('embed') && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      switchVariant(event.key === 'ArrowLeft' ? -1 : 1);
    }
    if (event.key === 'Escape') {
      document.querySelector('#start-menu').hidden = true;
      if (active) closeWindow(active);
    }
  });

  function followAddress(moveFocus = true) {
    const address = resolveAddress(location.hash);
    const { openWindows, minimised = [], position } = history.state || {};
    // Undo opening a window when the visitor retraces their steps on desktop.
    if (openWindows) {
      windows.forEach((item, id) => {
        if (!openWindows.includes(id)) removeWindow(id);
        else item.element.hidden = minimised.includes(id);
      });
    }
    if (address === desktop) {
      windows.forEach((item, id) => { if (!item.element.hidden) removeWindow(id); });
      active = null;
      updateAddress('replace');
      renderTaskbar();
      if (moveFocus) document.querySelector('.desktop-icon')?.focus();
      return;
    }
    openWindow(address.id, moveFocus, 'replace', address);
    const pane = windows.get(address.id).scroller;
    if (position && pane.clientWidth === position.width && pane.clientHeight === position.height) {
      pane.scrollTop = position.top;
    }
  }

  window.addEventListener('popstate', () => followAddress());
  window.addEventListener('hashchange', () => {
    // Most browsers also fire popstate for fragment links.
    if ((windows.get(active)?.address || desktop).hash !== location.hash) followAddress();
  });

  mobile.addEventListener('change', () => {
    if (mobile.matches) {
      windows.forEach((_, id) => { if (id !== active) removeWindow(id); });
      renderTaskbar();
    }
  });
  renderDesktop();
  renderSwitcher();
  if (!mobile.matches && location.hash && location.hash !== desktop.hash) openWindow('about', false, 'none');
  followAddress(false);
  setInterval(renderTaskbar, 60000);
})();
