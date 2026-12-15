(() => {
  function render() {
    return `<div class="portfolio-reader show-index">${document.querySelector('#portfolio-template').innerHTML}</div>`;
  }

  function mount(windowElement, onBeat) {
    const app = windowElement.querySelector('.portfolio-reader');
    const reader = app.querySelector('#editorial');
    const track = app.querySelector('#scroll-track');
    const thumb = app.querySelector('#scroll-thumb');
    const viewer = app.querySelector('.viewer');
    const { about, projects, archive } = window.PORTFOLIO_COPY;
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

    const media = window.createPortfolioMedia(app, escapeHTML);
    const stage = window.createPortfolioStage(viewer, escapeHTML, media);
    const phone = matchMedia('(max-width: 700px)');
    const allProjects = [...projects, ...archive];
    const intros = window.PORTFOLIO_PROJECT_INTROS;
    const chapters = projects.map(({ id, title }) => ({
      ...intros[id], id, title,
    }));
    const contents = { ...steps.contents, chapters };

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

    const indexIcons = { zine: 'memepack-hq', memepatra: 'memepatra', writing: 'writing-exe' };
    const indexIcon = name => `<img src="portfolio/assets/icons/${name}.webp" alt="" class="index-icon">`;
    const contentsHTML = `<section class="beat contents-beat" id="contents" aria-labelledby="contents-heading">
      <div class="contents-copy">
        <div class="contents-intro">
          <h1 tabindex="-1">${indexIcon('my-craft')}My Craft</h1>
          <p>${escapeHTML(contents.text)}</p>
        </div>
        <nav aria-labelledby="contents-heading">
          <h2 id="contents-heading" tabindex="-1">${indexIcon('contents')}${escapeHTML(contents.heading)}</h2>
          <ol class="contents-list">${chapters.map(chapter => `<li>
            <a href="#portfolio/${chapter.id}-1" data-chapter="${chapter.id}">
              ${indexIcon(indexIcons[chapter.id])}<strong>${escapeHTML(chapter.title)}</strong>
              <span class="contents-hook">${contentsSummary(chapter.id)}</span>
            </a></li>`).join('')}</ol>
        </nav>
      </div>
    </section>`;

    function slot(mode) {
      return `<div class="mobile-media" data-visual="${mode}"></div>`;
    }

    function story(step) {
      const copy = `<p>${paragraphHTML(step)}</p>`;
      if (!step.media) return copy;
      if (step.media === 'walkthrough') {
        return `${copy}${slot('walkthrough')}
          <div class="zine-detail" data-cue="tools"><strong>Grab Your Tools</strong><p>${inline(step.tools)}</p></div>
          ${slot('tools')}
          <div class="zine-detail" data-cue="barrier"><strong>Break the Barrier</strong><p>${inline(step.barrier)}</p></div>
          ${slot('barrier')}
          <div class="zine-detail" data-cue="memes"><strong>Protest memes</strong><p>${inline(step.memes)}</p></div>${slot('memes')}
          <div class="zine-detail" data-cue="ambulance"><strong>At the protest</strong><p>${inline(step.protest)}</p></div>${slot('ambulance')}`;
      }
      const reflection = step.reflection ? `<p>${inline(step.reflection)}</p>` : '';
      const caption = step.caption ? `<p class="map-caption">${inline(step.caption)}</p>` : '';
      return copy + reflection + caption + slot(step.media);
    }

    reader.innerHTML = contentsHTML + allProjects.map(project => `
      <article class="project" id="${project.id}" data-label="${escapeHTML(project.title)}">
        ${steps[project.id].map((step, index, list) => {
          const heading = index === 0 ? 'h1' : 'h2';
          const id = window.portfolioBeatId(project.id, step, index);
          const link = step.link ? `<p class="step-source${step.link.button ? ' step-button' : ''}">${outbound(step.link.url, inline(step.link.label) + ' ↗')}</p>` : '';
          const subtitle = index === 0 ? `<p class="project-subtitle">${escapeHTML(intros[project.id].subtitle)}</p>` : '';
          return `<section class="beat" id="${id}" data-step="${index + 1}" data-total="${list.length}" aria-labelledby="${id}-heading">
            <div class="beat-copy">
              <${heading} id="${id}-heading" tabindex="-1">${escapeHTML(step.heading)}</${heading}>
              ${step.media ? '<button class="bevel to-visual">Go to visual</button>' : ''}
              ${subtitle}
              ${story(step)}
              ${link}
            </div>
          </section>`;
        }).join('')}
      </article>`).join('');

    const contentsSection = reader.querySelector('.contents-beat');
    const metadata = {
      zine: 'Issue 1 | Kathmandu · Sept 2025',
      memepatra: 'Hackathon pitch | MemePatra',
      writing: 'Writing.exe | Writing archive',
    };
    const covers = projects.map(project => {
      const cover = reader.querySelector('#' + project.id + ' .beat');
      cover.classList.add('story-cover');
      const title = cover.querySelector('h1');
      title.insertAdjacentHTML('afterbegin', icon('cv'));
      title.insertAdjacentHTML('afterend', `<div class="document-meta">${metadata[project.id]}</div><hr>`);
      const label = project.id === 'zine' ? 'Meme Pack HQ' : project.title;
      cover.querySelector('.mobile-media').insertAdjacentHTML('beforebegin',
        `<button class="bevel explore-story">Explore ${escapeHTML(label)}</button>`);
      return cover;
    });
    const frameElement = reader.parentElement;
    frameElement.insertAdjacentHTML('afterbegin', `
      <div class="story-header">
        <strong>${icon('cv')}Story Reader: <span></span></strong>
        <div class="story-tools">
          <button class="bevel" data-index>Contents</button>
          <button class="bevel" data-previous>&lt;&lt; Previous</button>
          <button class="bevel" data-next>Next &gt;&gt;</button>
          <button class="bevel" data-print>Print</button>
        </div>
      </div>`);
    frameElement.insertAdjacentHTML('beforeend', `
      <div class="story-pages">
        <button class="bevel" data-previous>&lt;&lt; Previous</button>
        <span></span>
        <button class="bevel" data-next>Next &gt;&gt;</button>
      </div>`);
    const articles = [...reader.querySelectorAll('.project')];
    const backToReader = document.createElement('button');
    backToReader.className = 'bevel reader-back';
    backToReader.textContent = 'Back to Story Reader';
    app.querySelector('.portfolio-status').append(backToReader);
    let sections = [];
    let beats = [];
    let archived = false;
    let visual;
    let projectIndex = -1;

    function selectView(section) {
      const article = section.closest('.project');
      const index = projects.findIndex(project => project.id === article?.id);
      const isCover = covers.includes(section);
      archived = article?.id === 'nepstalgia';
      projectIndex = index;
      app.classList.toggle('archived', archived);
      app.classList.toggle('show-index', !article);
      app.classList.toggle('show-cover', isCover);
      app.classList.toggle('show-story', index >= 0 && !isCover);
      for (const item of articles) item.hidden = item !== article;

      sections[activeIndex]?.classList.remove('active-beat');
      sections[activeIndex]?.removeAttribute('aria-current');
      activeIndex = -1;
      if (!article) {
        sections = [contentsSection];
        beats = [contents];
        return;
      }
      const pages = [...article.querySelectorAll('.beat')];
      const storySteps = steps[article.id];
      if (isCover) {
        sections = [section];
        beats = [storySteps[0]];
        frameElement.querySelector('.story-header span').textContent = article.dataset.label;
        frameElement.querySelector('.story-pages span').textContent = `Project ${index + 1} of ${projects.length}`;
        for (const button of frameElement.querySelectorAll('[data-previous]')) button.disabled = index === 0;
        for (const button of frameElement.querySelectorAll('[data-next]')) button.disabled = index === projects.length - 1;
      } else {
        sections = archived ? pages : pages.slice(1);
        beats = archived ? storySteps : storySteps.slice(1);
      }
    }

    function placeMedia() {
      for (const container of reader.querySelectorAll('.mobile-media')) {
        const mode = container.dataset.visual;
        container.innerHTML = phone.matches ? media.markup(mode) + media.caption(mode) : '';
      }
    }
    selectView(contentsSection);
    placeMedia();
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
      media.pauseVideo();
      visual = null;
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
      nextStep.setAttribute('aria-disabled', String(Boolean(project) && index === sections.length - 1));
      if (current === covers[projectIndex]) status.textContent = project.dataset.label;
      const intro = project ? intros[project.id] : contents;
      viewer.querySelector('.chrome-icon').innerHTML = icon(intro.icon);

      if (previous) onBeat(project ? current.id : '', 'replace');
      if (current !== contentsSection) hoveredChapter = undefined;
    }

    function syncReader() {
      frame = 0;
      if (app.hidden || !reader.clientHeight) return;
      syncScrollbar();
      const center = reader.getBoundingClientRect().top + reader.clientHeight / 2;
      const current = sections.findIndex(section => section.getBoundingClientRect().bottom > center);
      activate(current < 0 ? sections.length - 1 : current);
      const section = sections[activeIndex];
      const step = beats[activeIndex];
      if (phone.matches && !archived && step !== contents) {
        if (visual !== 'inline') viewer.querySelector('#asset-surface').replaceChildren();
        visual = 'inline';
        return;
      }
      let mode = step.media;
      if (step.media === 'walkthrough') {
        for (const cue of section.querySelectorAll('[data-cue]')) {
          if (cue.getBoundingClientRect().top <= center) mode = cue.dataset.cue;
        }
      }
      const key = mode || section.id;
      if (key !== visual) {
        visual = key;
        stage.show(step, intros[section.closest('.project')?.id] || contents, mode);
        if (step === contents) syncIndexHighlight();
      }
    }

    function jumpTo(section, changeAddress = false) {
      if (changeAddress) onBeat(section === contentsSection ? '' : section.id, 'push');
      selectView(section);
      const center = reader.getBoundingClientRect().top + reader.clientHeight / 2;
      const bounds = section.getBoundingClientRect();
      const top = section === sections[0] ? 0 : reader.scrollTop + bounds.top + Math.min(bounds.height, reader.clientHeight) / 2 - center;
      reader.scrollTop = top;
      syncReader();
    }

    function openSection(target) {
      if (!target) return;
      jumpTo(target, true);
      target.querySelector('h1, h2').focus({ preventScroll: true });
    }

    function moveStep(direction) {
      if (archived) openSection(sections[activeIndex + direction]);
      else if (app.classList.contains('show-story')) {
        const target = sections[activeIndex + direction];
        if (!target) return;
        target.scrollIntoView({ block: target.offsetHeight > reader.clientHeight ? 'start' : 'center' });
        target.querySelector('h2').focus({ preventScroll: true });
      } else openSection(covers[projectIndex + direction]);
    }

    frameElement.querySelector('[data-index]').addEventListener('click', () => openSection(contentsSection));
    for (const button of frameElement.querySelectorAll('[data-next], [data-previous]')) {
      button.addEventListener('click', () => moveStep(button.hasAttribute('data-next') ? 1 : -1));
    }
    backToReader.addEventListener('click', () => openSection(covers[projectIndex]));
    for (const cover of covers) {
      cover.querySelector('.explore-story').addEventListener('click', () => openSection(cover.nextElementSibling));
    }
    frameElement.querySelector('[data-print]').addEventListener('click', () => {
      const printout = document.createElement('article');
      printout.className = 'story-print';
      const project = covers[projectIndex].closest('article');
      const heading = document.createElement('h1');
      heading.textContent = project.dataset.label;
      printout.append(heading);
      for (const copy of project.querySelectorAll('.beat-copy')) {
        const page = copy.cloneNode(true);
        page.querySelectorAll('.to-visual, h1 svg, .explore-story').forEach(node => node.remove());
        for (const slot of page.querySelectorAll('.mobile-media')) {
          const mode = slot.dataset.visual;
          slot.innerHTML = media.markup(mode) + media.caption(mode);
          slot.querySelectorAll('.writing-view, .phone-timeline').forEach(node => node.remove());
          for (const details of slot.querySelectorAll('details')) details.open = true;
          for (const button of slot.querySelectorAll('button')) {
            const image = button.querySelector('img, svg');
            if (image) button.replaceWith(image);
            else button.remove();
          }
        }
        printout.append(page);
      }
      document.body.append(printout);
      window.addEventListener('afterprint', () => printout.remove(), { once: true });
      window.print();
    });

    previousStep.addEventListener('click', () => moveStep(-1));
    nextStep.addEventListener('click', () => moveStep(1));
    app.querySelector('#contents-button').addEventListener('click', () => {
      jumpTo(contentsSection, true);
      contentsSection.querySelector('#contents-heading').focus({ preventScroll: true });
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
      if (section && section !== sections[activeIndex] && !event.target.closest('h1, h2, .mobile-media')) {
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
      if (event.target.closest('.to-visual')) {
        viewer.querySelector('button:enabled, a, video, summary, select')?.focus();
        return;
      }
      if (event.target.closest('[data-browse]')) {
        const map = findBeat('writing-map');
        map.scrollIntoView({ block: 'center' });
        map.querySelector('select').focus({ preventScroll: true });
        return;
      }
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
      return [...reader.querySelectorAll('.beat')].find(section => section.id === id || section.id === id + '-1') || contentsSection;
    }

    function changeLayout() {
      const current = sections[activeIndex] || contentsSection;
      media.pauseVideo();
      placeMedia();
      visual = null;
      jumpTo(current);
    }
    phone.addEventListener('change', changeLayout);

    return {
      go(id) { jumpTo(findBeat(id)); },
      pause: media.pauseVideo,
      destroy() {
        resize.disconnect();
        observer?.disconnect();
        cancelAnimationFrame(frame);
        phone.removeEventListener('change', changeLayout);
        media.pauseVideo();
        stage.destroy();
      },
    };
  }

  window.PortfolioReader = { render, mount };
})();
