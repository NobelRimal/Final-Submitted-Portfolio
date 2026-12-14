(() => {
  function render() {
    return `<div class="portfolio-reader">${document.querySelector('#portfolio-template').innerHTML}</div>`;
  }

  function mount(windowElement, onBeat) {
    const app = windowElement.querySelector('.portfolio-reader');
    const reader = app.querySelector('#editorial');
    const track = app.querySelector('#scroll-track');
    const thumb = app.querySelector('#scroll-thumb');
    const viewer = app.querySelector('.viewer');
    const { about, projects } = window.PORTFOLIO_COPY;
    const status = app.querySelector('#step-position');
    const previousStep = app.querySelector('#previous-step');
    const nextStep = app.querySelector('#next-step');
    const steps = window.PORTFOLIO_STEPS;
    let activeIndex = -1;
    let frame = 0;
    let pinned;
    let hovered;
    let focused;

    const escapeHTML = value => String(value).replace(/[&<>"']/g, symbol =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[symbol]);
    const icon = name => `<svg viewBox="0 0 34 34" aria-hidden="true" shape-rendering="crispEdges">${window.PORTFOLIO_ICONS[name]}</svg>`;
    const outbound = (url, label) => `<a href="${escapeHTML(url)}" target="_blank" rel="noopener">${label}</a>`;
    const badge = (url, label) => outbound(url,
      `<span class="badge bevel">${icon('cv')}${label}</span>`);
    const inline = value => escapeHTML(value)
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (_, label, url) => badge(url.replaceAll('&amp;', '&'), label))
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');

    const stage = window.createPortfolioStage(viewer, escapeHTML);
    const projectLabel = project => project.id === 'zine' ? 'Zine' : project.title;
    const intros = window.PORTFOLIO_PROJECT_INTROS;
    const chapters = projects.map(({ id, title }) => ({
      ...intros[id], id, workTitle: title, title: steps[id][0].heading, clip: steps[id][0].clip,
    }));
    const contents = { ...steps.contents, chapters };
    const beats = [contents, ...projects.flatMap(project => steps[project.id])];

    function paragraphHTML(step) {
      return step.text.split(/(\[\[[a-z-]+\]\])/).map(part => {
        const key = part.match(/^\[\[([a-z-]+)\]\]$/)?.[1];
        if (!key) return inline(part);
        const link = step.links?.[key];
        if (link) return outbound(link.url, escapeHTML(link.label));
        const entity = step.entities[key];
        return `<button type="button" class="badge bevel entity-pill" data-entity="${key}" aria-pressed="false" aria-describedby="asset-note">${icon(entity.icon)}${escapeHTML(entity.label)}</button>`;
      }).join('');
    }

    function contentsSummary(id) {
      return escapeHTML(about.summaries[id]).replace(/\bTelegram\b/g,
        word => `<span class="badge bevel contents-term">${icon('telegram')}${word}</span>`);
    }

    const contentsHTML = `<section class="beat contents-beat" id="contents" aria-labelledby="contents-heading">
      <div class="contents-copy">
        <header class="contents-profile">
          <img src="assets/nobel-portrait.jpg" width="384" height="480" alt="Portrait of Nobel Rimal">
          <h1 id="contents-heading" tabindex="-1">${escapeHTML(contents.heading)}</h1>
        </header>
        <p>${paragraphHTML(contents)}</p>
        <nav aria-labelledby="toc-heading">
          <h2 id="toc-heading">Contents</h2>
          <ol class="contents-list">${chapters.map(chapter => `<li>
            <a href="#portfolio/${chapter.id}-1" data-chapter="${chapter.id}">
              <strong>${escapeHTML(chapter.title)}</strong>
              ${chapter.workTitle !== chapter.title ? `<em>(${escapeHTML(chapter.workTitle)})</em>` : ''}
              <span class="contents-hook">${contentsSummary(chapter.id)}</span>
            </a></li>`).join('')}</ol>
        </nav>
      </div>
    </section>`;

    reader.innerHTML = contentsHTML + projects.map(project => `
      <article class="project" id="${project.id}" data-label="${escapeHTML(projectLabel(project))}">
        ${steps[project.id].map((step, index, list) => {
          const heading = index === 0 ? 'h1' : 'h2';
          const id = `${project.id}-${index + 1}`;
          const link = step.link ? `<p class="step-source${step.link.button ? ' step-button' : ''}">${outbound(step.link.url, escapeHTML(step.link.label) + ' ↗')}</p>` : '';
          const subtitle = index === 0 ? `<p class="project-subtitle">${escapeHTML(intros[project.id].subtitle)}</p>` : '';
          return `<section class="beat" id="${id}" data-step="${index + 1}" data-total="${list.length}" aria-labelledby="${id}-heading">
            <div class="beat-copy">
              <${heading} id="${id}-heading" tabindex="-1">${escapeHTML(step.heading)}</${heading}>
              ${subtitle}
              <p>${paragraphHTML(step)}</p>
              ${link}
            </div>
          </section>`;
        }).join('')}
      </article>`).join('');

    const sections = [...reader.querySelectorAll('.beat')];
    const contentsSection = sections[0];
    const toc = contentsSection.querySelector('.contents-list');
    let hoveredChapter;

    function syncIndexHighlight() {
      if (sections[activeIndex] !== contentsSection) return;
      const focusedChapter = document.activeElement?.closest('.contents-list [data-chapter]');
      stage.highlightChapter(hoveredChapter || focusedChapter?.dataset.chapter);
    }

    toc.addEventListener('pointerover', event => {
      if (event.pointerType === 'touch') return;
      hoveredChapter = event.target.closest('[data-chapter]')?.dataset.chapter;
      syncIndexHighlight();
    });
    toc.addEventListener('pointerleave', () => {
      hoveredChapter = undefined;
      syncIndexHighlight();
    });
    toc.addEventListener('focusin', () => {
      hoveredChapter = undefined;
      syncIndexHighlight();
    });
    toc.addEventListener('focusout', () => queueMicrotask(syncIndexHighlight));

    function updateEntity() {
      const control = hovered || focused || pinned;
      stage.annotate(control ? beats[activeIndex].entities[control.dataset.entity] : undefined);
    }

    function unpin() {
      pinned?.setAttribute('aria-pressed', 'false');
      pinned = undefined;
    }

    function activate(index) {
      if (index === activeIndex) return;
      const previous = sections[activeIndex];
      previous?.classList.remove('active-beat');
      previous?.removeAttribute('aria-current');
      unpin();
      hovered = focused = undefined;
      const current = sections[index];
      const project = current.closest('.project');
      activeIndex = index;
      current.classList.add('active-beat');
      current.setAttribute('aria-current', 'step');
      status.textContent = project ? `${project.dataset.label} · ${current.dataset.step} of ${current.dataset.total}` : 'Contents';
      previousStep.setAttribute('aria-disabled', String(index === 0));
      nextStep.setAttribute('aria-disabled', String(index === sections.length - 1));
      const intro = project ? intros[project.id] : contents;
      viewer.querySelector('.chrome-icon').innerHTML = icon(intro.icon);
      stage.show(beats[index], intro);
      if (current === contentsSection) syncIndexHighlight();
      else hoveredChapter = undefined;
    }

    function syncReader() {
      frame = 0;
      if (app.hidden || !reader.clientHeight) return;
      syncScrollbar();
      const center = reader.getBoundingClientRect().top + reader.clientHeight / 2;
      const current = sections.findIndex(section => section.getBoundingClientRect().bottom > center);
      activate(current < 0 ? sections.length - 1 : current);
    }

    function jumpTo(section, changeAddress = false) {
      const center = reader.getBoundingClientRect().top + reader.clientHeight / 2;
      const bounds = section.getBoundingClientRect();
      const top = section === contentsSection ? 0 : reader.scrollTop + bounds.top + bounds.height / 2 - center;
      reader.scrollTop = top;
      if (changeAddress) onBeat(section === contentsSection ? '' : section.id);
      syncReader();
    }

    function moveStep(direction) {
      const target = sections[activeIndex + direction];
      if (!target) return;
      jumpTo(target, true);
      if (document.activeElement.matches('.beat h1, .beat h2')) {
        target.querySelector('h1, h2').focus({ preventScroll: true });
      }
    }

    previousStep.addEventListener('click', () => moveStep(-1));
    nextStep.addEventListener('click', () => moveStep(1));
    app.querySelector('#contents-button').addEventListener('click', () => {
      jumpTo(contentsSection, true);
      contentsSection.querySelector('h1').focus({ preventScroll: true });
    });

    reader.addEventListener('keydown', event => {
      if (event.target !== reader && !event.target.matches('h1, h2')) return;
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      moveStep(event.key === 'ArrowLeft' ? -1 : 1);
    });

    reader.addEventListener('pointerover', event => {
      const control = event.target.closest('.entity-pill');
      if (!control || control.closest('.beat') !== sections[activeIndex]) return;
      hovered = control;
      updateEntity();
    });

    reader.addEventListener('pointerout', event => {
      if (!hovered || hovered.contains(event.relatedTarget)) return;
      if (!hovered.contains(event.target)) return;
      hovered = undefined;
      updateEntity();
    });

    reader.addEventListener('focusin', event => {
      const section = event.target.closest('.beat');
      if (section && section !== sections[activeIndex] && !event.target.matches('h1, h2')) {
        if (section === contentsSection) {
          event.target.scrollIntoView({ block: 'center', behavior: 'instant' });
          syncReader();
        } else jumpTo(section);
      }
      if (event.target.matches('.entity-pill')) {
        focused = event.target;
        updateEntity();
      }
    });

    reader.addEventListener('focusout', event => {
      if (event.target !== focused) return;
      focused = undefined;
      updateEntity();
    });

    reader.addEventListener('click', event => {
      const control = event.target.closest('.entity-pill');
      if (!control) return;
      const section = control.closest('.beat');
      if (section !== sections[activeIndex]) jumpTo(section);
      const previous = pinned;
      unpin();
      if (previous !== control) {
        pinned = control;
        pinned.setAttribute('aria-pressed', 'true');
      } else {
        hovered = focused = undefined;
      }
      updateEntity();
    });

    function syncScrollbar() {
      const fraction = reader.clientHeight / reader.scrollHeight;
      const height = track.clientHeight;
      const thumbHeight = Math.min(height, Math.max(32, fraction * height));
      const range = reader.scrollHeight - reader.clientHeight;
      const top = range ? reader.scrollTop / range * (height - thumbHeight) : 0;
      thumb.style.height = `${thumbHeight}px`;
      thumb.style.transform = `translateY(${top}px)`;
    }

    app.querySelector('.scroll-up').addEventListener('click', () => reader.scrollBy(0, -54));
    app.querySelector('.scroll-down').addEventListener('click', () => reader.scrollBy(0, 54));
    track.addEventListener('pointerdown', event => {
      if (event.button !== 0 || event.target === thumb) return;
      reader.scrollBy(0, Math.sign(event.clientY - thumb.getBoundingClientRect().top) * reader.clientHeight * .85);
    });
    let drag;
    thumb.addEventListener('pointerdown', event => {
      if (event.button !== 0) return;
      drag = { pointer: event.pointerId, top: reader.scrollTop, y: event.clientY };
      thumb.setPointerCapture(event.pointerId);
    });
    thumb.addEventListener('pointermove', event => {
      if (event.pointerId !== drag?.pointer) return;
      const travel = track.clientHeight - thumb.offsetHeight;
      if (travel <= 0) return;
      reader.scrollTop = drag.top + (event.clientY - drag.y) / travel * (reader.scrollHeight - reader.clientHeight);
    });
    thumb.addEventListener('lostpointercapture', () => { drag = undefined; });

    function queueSync() {
      if (!frame) frame = requestAnimationFrame(syncReader);
    }

    let observer;
    const resize = new ResizeObserver(() => {
      observer?.disconnect();
      const height = reader.clientHeight;
      if (!height) return;
      const upper = Math.floor((height - 4) / 2);
      const lower = height - upper - 4;
      observer = new IntersectionObserver(queueSync, {
        root: reader,
        rootMargin: `-${upper}px 0px -${lower}px 0px`,
      });
      sections.forEach(section => observer.observe(section));
      queueSync();
    });
    resize.observe(reader);
    reader.addEventListener('scroll', queueSync, { passive: true });

    app.addEventListener('click', event => {
      const link = event.target.closest('.contents-list a, a.index-tile');
      if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const target = findBeat(link.hash.slice('#portfolio/'.length));
      jumpTo(target, true);
      target.querySelector('h1, h2').focus({ preventScroll: true });
    });

    app.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || !(pinned || hovered || focused)) return;
      event.preventDefault();
      unpin();
      hovered = focused = undefined;
      updateEntity();
    });

    function findBeat(id) {
      return sections.find(section => section.id === id || section.id === id + '-1') || contentsSection;
    }

    return {
      go(id) { jumpTo(findBeat(id)); },
      pause: stage.pauseVideo,
      destroy() {
        resize.disconnect();
        observer?.disconnect();
        cancelAnimationFrame(frame);
        stage.destroy();
      },
    };
  }

  function matchBeat(id) {
    if (id === 'memepatra-features') return 'memepatra-3';
    return window.PORTFOLIO_COPY.projects.some(project => id === project.id ||
      window.PORTFOLIO_STEPS[project.id].some((_, index) => id === `${project.id}-${index + 1}`)) ? id : '';
  }

  window.PortfolioReader = { render, mount, matchBeat };
})();
