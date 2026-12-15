window.createPortfolioStage = function (viewer, escapeHTML, media) {
  const assets = window.PORTFOLIO_ASSETS;
  const surface = viewer.querySelector('#asset-surface');
  const stage = surface.parentElement;
  const ascii = stage.querySelector('.stage-ascii');
  const title = viewer.querySelector('#asset-title');
  const caption = viewer.querySelector('#asset-caption');
  const tooltip = viewer.querySelector('#asset-note');
  const { duration, stagger } = window.PORTFOLIO_TIMING;
  let assetId;
  let step;
  let entity;
  let camera;
  let mask;
  let outline;
  let tag;
  let motifs;

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const pan = (point, stage, world) => world <= stage ? (stage - world) / 2 :
    clamp(stage / 2 - point, stage - world, 0);

  function moveCamera() {
    if (!camera?.isConnected) return;

    const [artWidth, artHeight] = assets[assetId].size;
    const width = surface.clientWidth;
    const height = surface.clientHeight;
    if (!width || !height) return;

    const focus = entity?.focus || step.focus;
    const [x, y, boxWidth, boxHeight] = focus?.rect || [0, 0, 1, 1];
    const fit = Math.min((width - 12) / artWidth, (height - 12) / artHeight);
    const baseWidth = artWidth * fit;
    const baseHeight = artHeight * fit;
    const zoom = Math.min(focus?.zoom || 1,
      (width - 12) / (baseWidth * boxWidth), (height - 12) / (baseHeight * boxHeight));
    const worldWidth = baseWidth * zoom;
    const worldHeight = baseHeight * zoom;
    const left = pan((x + boxWidth / 2) * worldWidth, width, worldWidth);
    const top = pan((y + boxHeight / 2) * worldHeight, height, worldHeight);

    camera.style.width = `${baseWidth}px`;
    camera.style.height = `${baseHeight}px`;
    camera.style.transform = `translate(${left}px, ${top}px) scale(${zoom})`;
    mask.hidden = tag.hidden = !focus;
    if (!focus) return;

    const topInset = Math.max(0, top);
    const rightInset = Math.max(0, width - left - worldWidth);
    const bottomInset = Math.max(0, height - top - worldHeight);
    const leftInset = Math.max(0, left);
    mask.style.clipPath = `inset(${topInset}px ${rightInset}px ${bottomInset}px ${leftInset}px)`;

    const boxLeft = Math.max(0, left + x * worldWidth);
    const boxTop = Math.max(0, top + y * worldHeight);
    const boxRight = Math.min(width, left + (x + boxWidth) * worldWidth);
    const boxBottom = Math.min(height, top + (y + boxHeight) * worldHeight);
    outline.dataset.tone = tag.dataset.tone = focus.tone || 'lime';
    outline.style.transform = `translate(${boxLeft}px, ${boxTop}px)`;
    outline.style.width = `${boxRight - boxLeft}px`;
    outline.style.height = `${boxBottom - boxTop}px`;
    tag.textContent = focus.tag;
    const tagX = clamp(boxLeft, 4, Math.max(4, width - tag.offsetWidth - 4));
    const tagY = clamp(boxTop - tag.offsetHeight - 3, 3, height - tag.offsetHeight - 3);
    tag.style.transform = `translate(${tagX}px, ${tagY}px)`;
  }

  function mountArt(asset) {
    const artwork = asset.image ?
      `<img src="${escapeHTML(asset.image)}" alt="${escapeHTML(asset.alt)}">` : asset.markup;
    surface.innerHTML = `<div class="camera">${artwork}</div>
      <div class="callout-mask" aria-hidden="true" hidden><div class="callout-box"></div></div>
      <div class="callout-tag" hidden></div>`;
    camera = surface.querySelector('.camera');
    mask = surface.querySelector('.callout-mask');
    outline = surface.querySelector('.callout-box');
    tag = surface.querySelector('.callout-tag');
    const image = camera.querySelector('img');
    if (asset.fallback) {
      image.addEventListener('error', () => { image.src = asset.fallback; }, { once: true });
    }
    moveCamera();
    // Set the first transform before turning on transitions for same-art pans.
    const mountedCamera = camera;
    requestAnimationFrame(() => mountedCamera.classList.add('camera-ready'));
  }

  function indexHTML({ chapters }) {
    const tiles = chapters.map(({ id, title, theme, preview }) => {
      const art = assets[preview];
      let sample;
      if (preview === 'map') {
        sample = media.preview();
      } else if (preview === 'zine') {
        sample = media.cover();
      } else if (art.image) {
        sample = `<img src="${escapeHTML(art.fallback || art.image)}" alt="">`;
      } else {
        sample = art.markup;
      }
      return `<a class="index-tile bevel" href="#portfolio/${id}-1" data-tile="${id}" data-theme="${theme}">
        <div class="index-art" aria-hidden="true">${sample}</div>
        <span class="index-label">${escapeHTML(title)}</span>
      </a>`;
    });
    return `<nav class="index-grid" aria-label="Project previews">${tiles.join('')}</nav>`;
  }

  function highlightChapter(id) {
    surface.querySelectorAll('[data-tile]').forEach(tile => {
      tile.classList.toggle('index-highlight', tile.dataset.tile === id);
    });
  }

  function annotate(nextEntity) {
    entity = nextEntity;
    tooltip.textContent = entity?.note || '';
    tooltip.hidden = !entity?.note;
    if (camera) moveCamera();
    surface.classList.toggle('entity-highlight', Boolean(entity));
  }

  function show(nextStep, intro, mode = nextStep.media) {
    step = nextStep;
    entity = undefined;
    tooltip.hidden = true;
    surface.classList.remove('entity-highlight', 'photo-loading');
    viewer.dataset.theme = intro.theme;
    const background = { ...intro.stage, ...step.stage };
    stage.style.setProperty('--stage-paper', background.paper || '');
    stage.style.setProperty('--stage-ink', background.ink || '');
    if (background.motifs !== motifs) {
      motifs = background.motifs;
      ascii.replaceChildren(...(motifs || []).map(motif => {
        const art = document.createElement('pre');
        art.textContent = motif;
        return art;
      }));
      ascii.hidden = !motifs?.length;
    }
    viewer.style.setProperty('--motion-ms', `${step.duration ?? duration}ms`);
    viewer.style.setProperty('--stagger-ms', `${step.stagger ?? stagger}ms`);

    const asset = assets[step.asset];
    const changed = step.asset !== assetId;
    assetId = step.asset;
    surface.dataset.asset = mode || step.mode || assetId;
    caption.innerHTML = media.caption(mode);
    caption.hidden = !caption.textContent;
    if (step.mode === 'index') {
      camera = null;
      title.textContent = step.title;
      surface.innerHTML = indexHTML(step);
    } else if (mode) {
      camera = null;
      title.textContent = media.show(surface, mode);
    } else {
      title.textContent = asset.title;
      if (changed) mountArt(asset);
      else moveCamera();
    }
    title.title = title.textContent;
  }

  const resize = new ResizeObserver(moveCamera);
  resize.observe(surface);
  return { show, annotate, highlightChapter, destroy() { resize.disconnect(); } };
};
