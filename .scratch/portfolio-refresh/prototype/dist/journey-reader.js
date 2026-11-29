/* The desktop owns routes and windows. The reader owns the scroll position. */
window.JourneyReader = (() => {
  const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);

  function shortPeriod(period) {
    const years = String(period).match(/\d{4}s?/g) || [];
    if (years.length === 2) return years[0] + '–' + years[1].slice(-2);
    if (/beyond/i.test(period)) return years[0] + '+';
    return years[0] || period;
  }

  function render(journey) {
    const contents = [{ id: '', label: 'Opening', title: journey.title, period: '' }, ...journey.chapters];
    const links = contents.map(({ id, label, period }) => `
      <a class="journey-stop" href="#journey${id ? '/' + escape(id) : ''}" data-stop="${escape(id)}">
        <span class="journey-stop-label">${escape(label)}</span><small>${escape(shortPeriod(period))}</small>
      </a>`).join('');
    const options = contents.map(({ id, label, period }) =>
      `<option value="${escape(id)}">${escape([period, label].filter(Boolean).join(' · '))}</option>`).join('');
    const chapters = journey.chapters.map(chapter => `
      <section class="journey-chapter" data-chapter="${escape(chapter.id)}" aria-labelledby="journey-heading-${escape(chapter.id)}">
        <h2 tabindex="-1" id="journey-heading-${escape(chapter.id)}">
          <span class="journey-heading-text"><small>${escape(chapter.period)}</small>${escape(chapter.title)}</span>
        </h2>
        <div class="journey-prose">${chapter.html}</div>
      </section>`).join('');
    const title = escape(journey.title).replace('as a Story', '<em>as a Story</em>');
    const period = [journey.chapters[0].period, journey.chapters.at(-1).period].join(' — ');
    return `<div class="journey-layout">
      <aside class="journey-rail" aria-label="Journey log">
        <div class="journey-index-head"><span>Journey log</span></div>
        <nav class="journey-stops" aria-label="Chapters">${links}</nav>
        <label class="journey-mobile-index"><span>Chapter</span><select aria-label="Choose a Journey chapter">${options}</select></label>
        <figure class="journey-map" hidden><figcaption>World map</figcaption><div aria-hidden="true"></div></figure>
      </aside>
      <article class="journey-paper" aria-labelledby="journey-title">
        <header class="journey-cover">
          <div class="journey-byline"><span>Nobel Rimal</span><span>${escape(period)}</span></div>
          <div class="journey-cover-head"><h1 tabindex="-1" id="journey-title">${title}</h1></div>
          <div class="journey-intro">${journey.html}</div>
        </header>
        ${chapters}
      </article>
    </div>`;
  }

  const publicationIcons = {
    ronb: 'newspaper', 'exit-11': 'book', meditation: 'meditation',
    memelord: 'network', 'meme-movements': 'network', 'ai-election': 'plate',
    cij: 'mic', 'tough-talk': 'tv', 'spot-ai': 'guide', campaign: 'campaign',
    aura: 'album', disaster: 'workshop',
  };

  function illustrate(paper, sections, art) {
    function scene(id, className) {
      const figure = document.createElement('figure');
      figure.className = className;
      figure.setAttribute('aria-hidden', 'true');
      figure.innerHTML = art.scene(id);
      return figure;
    }
    function addIcon(heading, id) {
      const mark = document.createElement('span');
      mark.className = 'journey-heading-icon';
      mark.setAttribute('aria-hidden', 'true');
      mark.innerHTML = art.icon(id);
      heading.prepend(mark);
    }
    paper.querySelector('.journey-cover-head').append(scene('origins', 'journey-cover-art'));
    for (const section of sections) {
      const id = section.dataset.chapter;
      addIcon(section.querySelector('h2'), id);
      for (const heading of section.querySelectorAll('h3')) {
        const source = heading.nextElementSibling?.dataset.publication;
        addIcon(heading, publicationIcons[source] || id);
      }
      if (['multiplayer', 'nepstalgia', 'attention', 'future'].includes(id)) {
        section.querySelector('h2').after(scene(id, 'journey-plate'));
      }
    }
    const album = paper.querySelector('[data-journey-beat="album"]');
    if (art.album && album) {
      const viewer = document.createElement('figure');
      viewer.className = 'journey-album';
      viewer.setAttribute('aria-hidden', 'true');
      viewer.innerHTML = art.album();
      album.after(viewer);
    }
  }

  function mount(el, journey, onChapterChange) {
    const scroller = el.querySelector('.window-main');
    const paper = scroller.querySelector('.journey-paper');
    const rail = scroller.querySelector('.journey-rail');
    const mobileControl = rail.querySelector('.journey-mobile-index');
    const select = mobileControl.querySelector('select');
    const stops = Array.from(rail.querySelectorAll('[data-stop]'));
    const sections = Array.from(paper.querySelectorAll('[data-chapter]'));
    const map = rail.querySelector('.journey-map');
    const art = window.JourneyArt;
    if (art) {
      illustrate(paper, sections, art);
      map.hidden = false;
    }
    const beats = Array.from(paper.querySelectorAll('[data-journey-beat]'));
    const status = el.querySelector('.statusbar');
    const bar = document.createElement('progress');
    bar.max = 100;
    bar.setAttribute('aria-label', 'Reading progress');
    const percent = document.createElement('small');
    status.lastElementChild.replaceChildren(bar, percent);
    const labels = new Map(journey.chapters.map(chapter => [chapter.id, chapter.title]));
    let current = null;
    let lastPercent = -1;
    let sectionTops = [];
    let beatTops = [];
    let stickyHeight = 0;
    let frame = 0;

    function scrollY(node) {
      return node.getBoundingClientRect().top - scroller.getBoundingClientRect().top - scroller.clientTop + scroller.scrollTop;
    }

    function update() {
      frame = 0;
      if (!scroller.clientHeight) return;
      const y = scroller.scrollTop;
      const available = scroller.scrollHeight - scroller.clientHeight;
      const progress = available > 0 ? Math.round(Math.max(0, Math.min(1, y / available)) * 100) : 100;
      if (progress !== lastPercent) {
        bar.value = progress;
        percent.textContent = progress + '%';
        lastPercent = progress;
      }
      const line = y + stickyHeight + 32;
      let id = '';
      for (const [index, top] of sectionTops.entries()) {
        if (top > line) break;
        id = sections[index].dataset.chapter;
      }
      if (available > 0 && y >= available - 1) id = sections.at(-1).dataset.chapter;
      const scene = id || 'origins';
      const beat = beatTops.findLast(cue => cue.id === id && cue.y <= line)?.beat || '';
      if (art && (scene !== map.dataset.scene || beat !== map.dataset.beat)) {
        map.dataset.scene = scene;
        map.dataset.beat = beat;
        map.lastElementChild.innerHTML = art.world(scene, beat);
        if (scene === 'multiplayer') {
          paper.querySelector('[data-chapter="multiplayer"] .journey-plate').innerHTML = art.scene(scene, beat);
        }
      }
      if (id === current) return;
      const previous = current;
      current = id;
      for (const stop of stops) {
        if (stop.dataset.stop === id) stop.setAttribute('aria-current', 'location');
        else stop.removeAttribute('aria-current');
      }
      select.value = id;
      status.firstElementChild.textContent = labels.get(id) || journey.title;
      if (previous !== null) onChapterChange(id);
    }

    function measure() {
      if (!scroller.clientHeight) return;
      rail.style.setProperty('--journey-port-height', scroller.clientHeight + 'px');
      stickyHeight = mobileControl.offsetHeight ? rail.getBoundingClientRect().height : 0;
      sectionTops = sections.map(section => scrollY(section.querySelector('h2')));
      beatTops = beats.map(node => ({
        id: node.closest('[data-chapter]').dataset.chapter,
        beat: node.dataset.journeyBeat,
        y: scrollY(node),
      }));
      update();
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function choose() {
      stops.find(link => link.dataset.stop === select.value)?.click();
    }

    function go(id, focus = false) {
      const index = sections.findIndex(section => section.dataset.chapter === id);
      const target = index < 0 ? paper.querySelector('h1') : sections[index].querySelector('h2');
      measure();
      scroller.scrollTop = index < 0 ? 0 : sectionTops[index] - stickyHeight - 14;
      update();
      if (focus) target.focus({ preventScroll: true });
    }

    const visible = art && 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) entry.target.dataset.inView = 'true';
        else delete entry.target.dataset.inView;
      }
    }, { root: scroller }) : null;
    if (visible) {
      paper.querySelectorAll('.journey-cover-art, .journey-plate, .journey-album, h2, h3')
        .forEach(node => visible.observe(node));
    }
    const observer = new ResizeObserver(measure);
    observer.observe(scroller);
    observer.observe(paper);
    select.addEventListener('change', choose);
    scroller.addEventListener('scroll', schedule, { passive: true });
    measure();

    return {
      go,
      destroy() {
        observer.disconnect();
        visible?.disconnect();
        cancelAnimationFrame(frame);
        select.removeEventListener('change', choose);
        scroller.removeEventListener('scroll', schedule);
      },
    };
  }

  return { render, mount };
})();
