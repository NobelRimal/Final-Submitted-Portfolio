/* THROWAWAY: three compositions, one Markdown collection, no saved UI state. */
(async function () {
  const params = new URLSearchParams(location.search);
  const variants = { A: 'Personal desktop', B: 'Research directory', C: 'Open notebook' };
  const variant = Object.hasOwn(variants, params.get('variant')) ? params.get('variant') : 'B';
  let data = window.PORTFOLIO_CONTENT;
  if (location.protocol.startsWith('http')) {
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
  let active = null;
  let layer = 10;
  const e = value => String(value ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shortcutURL = value => /^(https?:\/\/|assets\/)/i.test(String(value || '')) ? value : '';
  const shortcuts = [
    { id: 'linkedin', title: 'LinkedIn', icon: 'linkedin', url: shortcutURL(about.linkedin_url), message: 'My LinkedIn profile will be linked here.' },
    { id: 'meeting', title: 'Book a meeting', icon: 'calendar', url: shortcutURL(about.meeting_url), message: 'My meeting calendar will be linked here.' },
    { id: 'cv', title: 'CV', icon: 'cv', url: shortcutURL(about.cv_url), message: 'My CV will be available here.' },
  ];
  document.body.dataset.variant = variant;
  if (params.has('embed')) document.body.classList.add('embedded');

  const drawings = {
    folder: '<path d="M2 9h12l3 4h13v17H2z" fill="#222"/><path d="M3 10h10l3 4h13v14H3z" fill="#cf9d27"/><path d="M4 16h27l-4 13H1z" fill="#ffe786" stroke="#222"/><path d="M5 17h24l-1 2H4z" fill="#fff6bb"/>',
    person: '<path d="M3 4h26v22H3zM12 26h9v3h5v2H7v-2h5z" fill="#252525"/><path d="M4 5h24v19H4z" fill="#c0c0c0"/><path d="M6 7h20v14H6z" fill="#000080"/><path d="M13 8h7v7h-7z" fill="#ffcf99"/><path d="M10 16h13v5H10z" fill="#52b4bc"/><path d="M12 8h9v3h-9z" fill="#322e2e"/><path d="M4 5h24v2H4z" fill="#fff"/>',
    research: '<circle cx="16" cy="15" r="12" fill="#e6f9ed" stroke="#17203e" stroke-width="2"/><ellipse cx="16" cy="15" rx="5" ry="12" fill="none" stroke="#568cb4"/><path d="M4 15h24M6 9h20M6 21h20" stroke="#568cb4"/><path d="M9 6h6v3h-3v4H7v-3h2zM18 16h8v5h-4v4h-4z" fill="#409673"/><path d="M24 23l7 7" stroke="#1f1f1f" stroke-width="5"/><path d="M25 23l6 6" stroke="#b5b5b5" stroke-width="2"/>',
    film: '<path d="M3 3h27v27H3z" fill="#292439"/><path d="M8 5h17v23H8z" fill="#a394cc"/><path d="M9 15h15v2H9z" fill="#292439"/><path d="M4 5h3v4H4zM4 12h3v4H4zM4 19h3v4H4zM26 5h3v4h-3zM26 12h3v4h-3zM26 19h3v4h-3z" fill="#fbf5da"/><path d="M12 7l8 4-8 3zM12 18l8 4-8 3z" fill="#f7f1d5"/>',
    campaign: '<path d="M4 12h10L28 4v23l-14-8H4z" fill="#eee" stroke="#262626" stroke-width="2"/><path d="M14 12l12-6v19l-12-7z" fill="#c95248"/><path d="M8 20h7v10H9z" fill="#334f84" stroke="#222"/><path d="M2 13h5v6H2z" fill="#669cbe"/><path d="M28 5v21" stroke="#ffaaa0"/>',
    writing: '<path d="M6 2h16l5 5v24H6z" fill="#fffff5" stroke="#222"/><path d="M22 2v6h5M10 11h12M10 15h12M10 19h9M10 23h8" stroke="#777"/><path d="M22 13l6 3-8 15-5 1 1-5z" fill="#e7c04f" stroke="#333"/><path d="M16 27l4 4-5 1z" fill="#333"/>',
    mail: '<path d="M2 8h29v20H2z" fill="#ffffe8" stroke="#222"/><path d="M3 9l13 10L30 9M3 27l10-10M30 27L20 17" fill="none" stroke="#777"/><path d="M25 5h6v7h-6z" fill="#ba5d64" stroke="#222"/>',
    linkedin: '<path d="M3 3h28v28H3z" fill="#075a8c" stroke="#222"/><path d="M4 4h26v2H6v24H4z" fill="#78b7d6"/><path d="M7 8h5v5H7zM7 15h5v12H7zM15 15h4v2l3-2h3l3 3v9h-5v-8h-4v8h-4z" fill="#fff"/>',
    calendar: '<path d="M3 6h28v25H3z" fill="#ffffee" stroke="#222"/><path d="M4 7h26v7H4z" fill="#bd4f4b"/><path d="M5 8h24v2H5z" fill="#f49d8d"/><path d="M9 3h3v7H9zM22 3h3v7h-3z" fill="#c0c0c0" stroke="#333"/><path d="M7 17h4v3H7zM14 17h4v3h-4zM21 17h4v3h-4zM7 23h4v3H7zM14 23h4v3h-4z" fill="#587e9b"/><path d="M21 23h5v5h-5z" fill="#bd4f4b"/><path d="M4 30h26" stroke="#92928a"/>',
    cv: '<path d="M6 2h16l6 6v23H6z" fill="#fffff5" stroke="#222"/><path d="M22 2v6h6" fill="#c0c0c0" stroke="#777"/><path d="M10 11h4v4h-4zM9 16h6v3H9z" fill="#366b9a"/><path d="M18 12h6M18 16h6M10 23h14M10 26h14" stroke="#777"/><path d="M7 3h13M7 3v27" stroke="#fff"/>',
    start: '<path d="M2 5l12-2v12H2z" fill="#dd5046"/><path d="M17 3l12 2v10H17z" fill="#459965"/><path d="M2 18h12v12L2 28z" fill="#3e79cb"/><path d="M17 18h12v10l-12 2z" fill="#e9c659"/><path d="M1 4l13-2M16 2l14 2M1 17h13M16 17h14" stroke="#222"/>',
  };
  const icon = (name = 'folder', small = false) => `<svg class="pixel-icon ${small ? 'small-icon' : ''}" viewBox="0 0 34 34" aria-hidden="true" shape-rendering="crispEdges">${drawings[name] || drawings.folder}</svg>`;
  const shortcutLink = (link, className) => {
    const label = `${icon(link.icon)}<span>${e(link.title)}</span>`;
    return link.url
      ? `<a class="${className}" data-shortcut href="${e(link.url)}" target="_blank" rel="noopener noreferrer" aria-label="${e(link.title)} (opens in a new tab)">${label}</a>`
      : `<button class="${className}" data-open="${e(link.id)}">${label}</button>`;
  };
  const portrait = (caption = true) => `<figure class="portrait-frame"><img class="portrait" src="assets/nobel-portrait.jpg" alt="Portrait of Nobel Rimal">${caption ? '<figcaption>nobel.jpg</figcaption>' : ''}</figure>`;
  const row = (entry, extra = '') => `<button class="work-row ${extra}" data-open="${e(entry.id)}">${icon(entry.icon)}<span class="row-copy"><strong>${e(entry.short_title || entry.title)}</strong><small>${e(entry.type)} · ${e(entry.role)}</small></span><span class="arrow" aria-hidden="true">↗</span></button>`;
  const featuredHeading = '<div class="section-heading"><h2>Selected work</h2><button class="text-button" data-open="work">Open all work ↗</button></div>';

  function VariantA() {
    return `<div class="personal-intro"><div>${portrait()}<div class="profile-location">${e(about.location)} · online, mostly</div></div><div><div class="eyebrow">Research / internet culture / communication</div><h1 class="profile-name">${e(about.name)}</h1><p class="profile-headline">${e(about.headline)}</p><p class="profile-summary">${e(about.summary)}</p></div></div><section class="selected-section">${featuredHeading}${featured.map(entry => row(entry)).join('')}</section><div class="profile-footer"><span>Research notes & published writing</span><button class="text-button" data-open="writing">Read something ↗</button></div>`;
  }

  function VariantB() {
    const lead = featured[0];
    return `<div class="explorer-address"><span>Address</span><span class="inset">C:\\Nobel\\About Me</span></div><div class="explorer-layout"><nav class="explorer-tree" aria-label="Portfolio directory"><div class="tree-root">${icon('person', true)} Nobel's computer</div><button class="tree-item current" data-open="about">${icon('person')} About Me</button><button class="tree-item" data-open="work">${icon('folder')} Work</button><div class="tree-label">Inside the folders</div>${entries.map(entry => `<button class="tree-item" data-open="${e(entry.id)}">${icon(entry.icon)} ${e(entry.short_title || entry.title)}</button>`).join('')}<div class="tree-label">Elsewhere</div><button class="tree-item" data-open="writing">${icon('writing')} Writing</button><button class="tree-item" data-open="contact">${icon('mail')} Contact</button></nav><section class="directory-main"><div class="directory-heading"><div><div class="eyebrow">About the person at this computer</div><h1>${e(about.name)}</h1></div><img class="portrait" src="assets/nobel-portrait.jpg" alt="Nobel Rimal"></div><p>${e(about.summary)}</p>${lead ? `<div class="directory-lead"><div class="eyebrow">Start here / ${e(lead.type)}</div><h2>${e(lead.title)}</h2><p>${e(lead.summary)}</p><button class="classic-button" data-open="${e(lead.id)}">Open the case study ${icon(lead.icon, true)}</button></div>` : ''}<div class="section-heading"><h2>Also on this desktop</h2></div>${featured.slice(1).map(entry => row(entry, 'directory-link')).join('')}</section></div>`;
  }

  function VariantC() {
    return `<div class="notebook-layout"><article class="notebook-paper"><div class="notebook-date">readme.txt / ${e(about.location)}</div><h1>Hi, I'm Nobel.</h1><p class="lead">${e(about.headline)}</p><div class="notebook-prose">${about.html}</div><p class="notebook-signature">Nobel</p><button class="text-button" data-open="writing">A little more reading ↗</button></article><aside class="notebook-margin">${portrait()}<div class="eyebrow">A few things I've worked on</div>${featured.map(entry => `<button class="margin-link" data-open="${e(entry.id)}">${icon(entry.icon)}<span>${e(entry.short_title || entry.title)}</span></button>`).join('')}<button class="margin-link" data-open="work">${icon('folder')}<span>All work</span></button></aside></div>`;
  }

  function getWindowContent(id) {
    if (id === 'about') return { title: 'About Me', icon: 'person', body: ({ A: VariantA, B: VariantB, C: VariantC })[variant](), about: true, status: 'A few things about Nobel Rimal' };
    if (id === 'work') return { title: 'Work', icon: 'folder', body: `<section class="work-directory"><div class="eyebrow">Research, projects & experience</div><h1>A few things I've worked on.</h1><p>Open an entry to see the work, my role, and the material behind it.</p>${entries.map(entry => `<button class="work-row" data-open="${e(entry.id)}">${icon(entry.icon)}<span class="row-copy"><strong>${e(entry.title)}</strong><small>${e(entry.summary)}</small></span><span class="arrow" aria-hidden="true">↗</span></button>`).join('')}</section>`, status: `${entries.length} work entries` };
    if (id === 'writing') return { title: 'Writing', icon: 'writing', body: '<article class="document"><div class="eyebrow">Selected writing</div><h1>Aura Farming Against The State</h1><div class="prose"><p>My account of Nepal’s protest memes, MemePack HQ, and the movement between online culture and political life.</p><p><a href="https://www.memelord.blog/p/nepal-protest-memes" target="_blank" rel="noopener noreferrer">Read in Memelord Magazine ↗</a></p></div></article>', status: 'Published writing' };
    if (id === 'contact') return { title: 'Contact', icon: 'mail', body: '<section class="document"><div class="eyebrow">Get in touch</div><h1>Keep the conversation going.</h1><div class="empty-note">Contact details are still to be confirmed for this preview.</div></section>', status: 'Contact route to be confirmed' };
    const shortcut = shortcuts.find(item => item.id === id);
    if (shortcut) return { title: shortcut.title, icon: shortcut.icon, body: `<section class="document"><div class="eyebrow">${e(about.name)}</div><h1>${e(shortcut.title)}</h1><p class="empty-note">${e(shortcut.message)}</p></section>`, status: 'Coming soon' };
    const entry = entries.find(item => item.id === id);
    if (!entry) return null;
    return { title: entry.title, icon: entry.icon, body: `<article class="document"><div class="eyebrow">${e(entry.type)}</div><h1>${e(entry.title)}</h1><p class="document-summary">${e(entry.summary)}</p><div class="document-role">My role: ${e(entry.role)}</div><div class="prose">${entry.html}</div></article>`, status: `${entry.type} · ${entry.role}` };
  }

  function renderDesktop() {
    const links = [{ id: 'about', title: 'About Me', icon: 'person' }, { id: 'work', title: 'Work', icon: 'folder' }, ...entries.map(entry => ({ id: entry.id, title: entry.short_title || entry.title, icon: entry.icon })), { id: 'writing', title: 'Writing', icon: 'writing' }, { id: 'contact', title: 'Contact', icon: 'mail' }, ...shortcuts];
    document.querySelector('#desktop').innerHTML = `<nav class="desktop-icons" aria-label="Desktop icons">${links.map(link => shortcutLink(link, 'desktop-icon')).join('')}</nav><div class="wallpaper-mark" aria-hidden="true">nobel<br>rimal</div>`;
    document.querySelector('#start-menu').innerHTML = links.map(link => shortcutLink(link, 'start-item')).join('');
  }

  function updateAddress(id) {
    const url = new URL(location.href);
    url.hash = id && !['about'].includes(id) ? `work/${encodeURIComponent(id)}` : '';
    history.replaceState(null, '', url);
  }

  function focusWindow(id, moveFocus = false) {
    const item = windows.get(id);
    if (!item) return;
    item.element.hidden = false;
    active = id;
    item.element.style.zIndex = ++layer;
    windows.forEach((window, key) => window.element.classList.toggle('inactive', key !== active));
    if (moveFocus) item.element.focus({ preventScroll: true });
    updateAddress(id);
    renderTaskbar();
  }

  function openWindow(id, moveFocus = true) {
    const spec = getWindowContent(id);
    if (!spec) return;
    document.querySelector('#start-menu').hidden = true;
    if (windows.has(id)) return focusWindow(id, moveFocus);
    if (mobile.matches) {
      windows.forEach(item => item.element.remove());
      windows.clear();
    }
    const el = document.createElement('section');
    el.className = `window ${spec.about ? 'about-window' : 'content-window'}`;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-label', spec.title);
    el.tabIndex = -1;
    el.dataset.window = id;
    el.innerHTML = `<header class="titlebar">${icon(spec.icon)}<span class="window-title">${e(spec.title)}</span><div class="window-controls"><button class="window-control bevel" data-action="minimise" aria-label="Minimise ${e(spec.title)}"><span class="minimise-mark" aria-hidden="true"></span></button><button class="window-control bevel" data-action="maximise" aria-label="Maximise ${e(spec.title)}">□</button><button class="window-control bevel" data-action="close" aria-label="Close ${e(spec.title)}">×</button></div></header><nav class="window-menubar" aria-label="Window navigation"><button class="menu-button" data-open="about">About Me</button><button class="menu-button" data-open="work">Work</button><button class="menu-button" data-open="writing">Writing</button><button class="menu-button" data-open="contact">Contact</button></nav><div class="window-main inset">${spec.body}</div><footer class="statusbar"><span>${e(spec.status)}</span><span>${e(about.location)} · ${e(about.name)}</span></footer>`;
    document.querySelector('#windows').append(el);
    windows.set(id, { element: el, spec });
    el.addEventListener('pointerdown', () => { if (active !== id) focusWindow(id); });
    wireDrag(el);
    focusWindow(id, moveFocus);
    document.querySelector('#announcer').textContent = `${spec.title} opened`;
  }

  function closeWindow(id) {
    const item = windows.get(id);
    if (!item) return;
    item.element.remove();
    windows.delete(id);
    const remaining = [...windows.entries()].filter(([, value]) => !value.element.hidden);
    if (remaining.length) {
      remaining.sort((a, b) => Number(b[1].element.style.zIndex) - Number(a[1].element.style.zIndex));
      focusWindow(remaining[0][0], true);
    } else {
      active = null;
      updateAddress(null);
      renderTaskbar();
      const target = [...document.querySelectorAll('.desktop-icon')].find(button => button.dataset.open === id);
      target?.focus();
    }
    document.querySelector('#announcer').textContent = `${item.spec.title} closed`;
  }

  function minimiseWindow(id) {
    const item = windows.get(id);
    if (!item) return;
    item.element.hidden = true;
    active = null;
    const remaining = [...windows.entries()].filter(([, value]) => !value.element.hidden);
    if (remaining.length) focusWindow(remaining.at(-1)[0]);
    else { updateAddress(null); renderTaskbar(); }
  }

  function renderTaskbar() {
    const time = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kathmandu' }).format(new Date());
    document.querySelector('#taskbar').innerHTML = `<button class="start-button bevel" id="start-toggle" aria-expanded="${!document.querySelector('#start-menu').hidden}">${icon('start')}Start</button><span class="task-divider"></span><div class="tasks">${[...windows.entries()].map(([id, item]) => `<button class="task-button bevel ${id === active ? 'active' : ''}" data-task="${e(id)}" aria-label="Restore ${e(item.spec.title)}">${icon(item.spec.icon)}<span>${e(item.spec.title)}</span></button>`).join('')}</div><div class="task-clock" title="Kathmandu time">${time} NPT</div>`;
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
    if (event.target.closest('a[data-shortcut]')) {
      document.querySelector('#start-menu').hidden = true;
      renderTaskbar();
      return;
    }
    const button = event.target.closest('button');
    if (!button) return;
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
    if (event.target.closest('input, textarea, [contenteditable]')) return;
    if (!params.has('embed') && ['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      event.preventDefault();
      switchVariant(event.key === 'ArrowLeft' ? -1 : 1);
    }
    if (event.key === 'Escape') {
      document.querySelector('#start-menu').hidden = true;
      if (active) closeWindow(active);
    }
  });

  mobile.addEventListener('change', () => {
    if (mobile.matches && active) {
      windows.forEach((item, id) => { if (id !== active) { item.element.remove(); windows.delete(id); } });
      renderTaskbar();
    }
  });
  renderDesktop();
  renderSwitcher();
  const initialId = location.hash.startsWith('#work/') ? decodeURIComponent(location.hash.slice(6)) : 'about';
  openWindow('about', false);
  if (initialId !== 'about') openWindow(initialId, false);
  setInterval(renderTaskbar, 60000);
})();
