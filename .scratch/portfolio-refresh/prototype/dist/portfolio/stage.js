window.createPortfolioStage = function (viewer, escapeHTML) {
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

  function clipHTML(clip) {
    const { quote, highlight } = clip;
    const start = quote.indexOf(highlight);
    const excerpt = start < 0 ? escapeHTML(quote) :
      `${escapeHTML(quote.slice(0, start))}<mark>${escapeHTML(highlight)}</mark>${escapeHTML(quote.slice(start + highlight.length))}`;
    const badges = [clip.publication, clip.date, clip.topic].map((label, index) =>
      `<li class="bevel" style="--tag-order: ${index}">${escapeHTML(label)}</li>`).join('');
    return `<article class="clipping">
      <header class="clipping-title"><a href="${escapeHTML(clip.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(clip.title)} <span aria-hidden="true">↗</span></a></header>
      <div class="clipping-body">
        <ul class="clipping-meta" aria-label="Publication details">${badges}</ul>
        <blockquote cite="${escapeHTML(clip.url)}">“${excerpt}”</blockquote>
        ${clip.credit ? `<p class="clipping-credit">${escapeHTML(clip.credit)}</p>` : ''}
      </div>
    </article>`;
  }

  function sourceLink(source, className = '') {
    if (!source) return '';
    return `<a class="${className}" href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.label)} ↗</a>`;
  }

  function photoHTML(photo) {
    const image = photo.src ? `<img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.alt)}">` : '';
    const link = sourceLink(photo.source || photo.credit, 'classic-link bevel');
    return `<div class="photo-frame">
      ${image}
      <div class="photo-unavailable"${image ? ' hidden' : ''}>
        <span>${escapeHTML(photo.placeholder || (image ? 'Photo unavailable' : 'Photo pending'))}</span>${link}
      </div>
    </div>`;
  }

  function verticalFrame(slide, gutter, media, y = .5) {
    const position = clamp(y, 0, 1);
    return `<figure class="vertical-callout" data-slide="${escapeHTML(slide || 'down')}" data-callout-y="${position}" style="--callout-y:${position * 100}%">
      <div class="vertical-gutter"><figcaption class="vertical-label bevel">${gutter}</figcaption></div>
      <div class="vertical-media">${media}</div>
      <span class="vertical-leader" aria-hidden="true"></span>
    </figure>`;
  }

  function verticalHTML({ photo, slide, callout }) {
    return verticalFrame(slide, escapeHTML(callout.text), photoHTML(photo), callout.y);
  }

  function positionLeader() {
    const figure = surface.querySelector('.vertical-callout');
    if (!figure) return;
    const box = figure.querySelector('.vertical-label');
    const photo = figure.querySelector('.photo-frame');
    const { left, top } = figure.getBoundingClientRect();
    const center = clamp(figure.clientHeight * Number(figure.dataset.calloutY),
      box.offsetHeight / 2 + 4, figure.clientHeight - box.offsetHeight / 2 - 4);
    figure.style.setProperty('--callout-y', `${center}px`);
    const label = box.getBoundingClientRect();
    const photoEdge = photo.getBoundingClientRect().left - left;
    figure.style.setProperty('--leader-end', `${photoEdge}px`);
    figure.style.setProperty('--leader-width', `${Math.max(0, photoEdge - (label.right - left))}px`);
    figure.style.setProperty('--leader-y', `${label.top - top + label.height / 2}px`);
  }

  function loadPhoto() {
    const image = surface.querySelector('.photo-frame img');
    if (!image) return;
    surface.classList.add('photo-loading');
    const settle = () => {
      if (!image.isConnected) return;
      if (!image.naturalWidth) {
        image.hidden = true;
        surface.querySelector('.photo-unavailable').hidden = false;
      }
      surface.classList.remove('photo-loading');
      positionLeader();
    };
    image.addEventListener('load', settle, { once: true });
    image.addEventListener('error', settle, { once: true });
    if (image.complete) settle();
  }

  function videoHTML({ video, slide }) {
    const gutter = `<span class="video-stat"><b>${escapeHTML(video.views ?? '—')}</b> Views</span>
      <span class="subtitle-label">Subtitles</span>
      <span class="subtitle-text">${escapeHTML(video.subtitlePlaceholder)}</span>`;
    const media = `<div class="photo-frame video-slot">
      <button type="button" class="play-explainer" aria-label="Play the explainer">
        <img alt="" src="${escapeHTML(video.poster)}">
        <span class="bevel"><span aria-hidden="true">▶</span> Play video</span>
      </button></div>`;
    return verticalFrame(slide, gutter, media);
  }

  function setSubtitle(text) {
    const line = surface.querySelector('.subtitle-text');
    if (line && line.textContent !== text) line.textContent = text;
  }

  function playVideo() {
    const { video } = step;
    const slot = surface.querySelector('.video-slot');
    const track = video.captions ? `<track kind="captions" srclang="en" label="English" src="${escapeHTML(video.captions)}">` : '';
    slot.innerHTML = `<video controls playsinline tabindex="0" aria-label="${escapeHTML(video.title)}"
      poster="${escapeHTML(video.poster)}" src="${escapeHTML(video.src)}">${track}</video>`;
    const player = slot.querySelector('video');
    if (player.textTracks.length) {
      const captions = player.textTracks[0];
      captions.mode = 'hidden';
      captions.addEventListener('cuechange', () => {
        if (player.isConnected) setSubtitle(Array.from(captions.activeCues || [], cue => cue.text).join(' ') || ' ');
      });
    }
    player.focus({ preventScroll: true });
    player.play().catch(() => {}); // Native controls remain available if autoplay is blocked.
  }

  function pauseVideo() {
    surface.querySelector('.video-slot video')?.pause();
  }

  function groupHTML({ group }) {
    return `<figure class="group-card bevel"><svg viewBox="0 0 34 34" aria-hidden="true">${window.PORTFOLIO_ICONS.telegram}</svg>
      <figcaption>${escapeHTML(group.title)}</figcaption>
      <strong>${escapeHTML(group.count)} <small>${escapeHTML(group.unit)}</small></strong>
      <p>${escapeHTML(group.source)}</p></figure>`;
  }

  function sentimentHTML({ chart }) {
    // Match the vertical range of the original chart; retain its 0–1 unit label.
    const x = day => 49 + (day - 1) * 432 / (chart.series[0].values.length - 1);
    const y = value => 181 - (value - .17) * 220;
    const grid = [.2, .4, .6, .8].map(tick =>
      `<path class="gridlines" d="M43 ${y(tick)}H488"/><text x="36" y="${y(tick) + 4}" text-anchor="end">${tick}</text>`).join('');
    const dates = [1, 4, chart.markerDay, 11, 14].map(day =>
      `<text x="${x(day)}" y="201" text-anchor="middle">${day}</text>`).join('');
    const paths = chart.series.map(({ color, values }) => {
      const points = values.map((value, index) => `${index ? 'L' : 'M'}${x(index + 1).toFixed(1)} ${y(value).toFixed(1)}`).join(' ');
      return `<path d="${points}" pathLength="1" class="series chart-layer-visible" style="stroke:${escapeHTML(color)}"/>`;
    }).join('');
    const legend = chart.series.map(({ label, color }) =>
      `<li style="--ink:${escapeHTML(color)}">${escapeHTML(label)}</li>`).join('');
    return `<figure class="sentiment-figure">
      <figcaption><b>${escapeHTML(chart.title)}</b><span>${escapeHTML(chart.period)}</span></figcaption>
      <ul class="sentiment-key" aria-label="Chart legend">${legend}</ul>
      <svg viewBox="0 0 500 228" role="img" aria-label="${escapeHTML(chart.description)}">
        <text x="43" y="18">Weighted sentiment (0–1)</text>
        ${grid}<path class="axes" d="M43 32V183H488"/>
        <path class="protest-marker" d="M${x(chart.markerDay)} 33V183"/>
        ${dates}${paths}<text x="265" y="222" text-anchor="middle">Day in September 2025</text>
      </svg></figure>`;
  }

  function feedbackHTML({ loop }) {
    return `<figure class="feedback-loop">
      <ol>${loop.stages.map(({ label, detail }, index) =>
        `<li style="--loop-index:${index}"><span>${escapeHTML(label)}</span><p>${escapeHTML(detail)}</p></li>`).join('')}</ol>
      <div class="loop-return" style="--loop-index:${loop.stages.length}"><span aria-hidden="true">↶</span> ${escapeHTML(loop.feedback)}</div>
      <button class="bevel loop-replay" type="button">Replay loop</button>
    </figure>`;
  }

  function indexHTML({ chapters }) {
    const tiles = chapters.map(({ id, title, theme, preview, clip }) => {
      const art = assets[preview];
      let sample;
      if (clip) {
        sample = `<div class="index-paper"><span>${escapeHTML(clip.publication)}</span>
          <b>${escapeHTML(clip.title)}</b><small>${escapeHTML(clip.date)}</small></div>`;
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

  const renderMode = {
    index: indexHTML,
    'system-features': () => document.querySelector('#mp-feature-cards').innerHTML,
    photo: ({ photo }) => photoHTML(photo),
    'vertical-callout': verticalHTML,
    video: videoHTML,
    group: groupHTML,
    sentiment: sentimentHTML,
    'feedback-loop': feedbackHTML,
  };

  function updateChart() {
    surface.querySelector('#chart-description').textContent = step.chartDescription;
    surface.querySelectorAll('[data-chart-layer]').forEach(layer => {
      const key = layer.dataset.chartLayer;
      layer.classList.toggle('chart-layer-visible', step.chartLayers.includes(key));
      layer.classList.toggle('chart-layer-highlight', entity?.chartLayer === key);
    });
  }

  function annotate(nextEntity) {
    entity = nextEntity;
    tooltip.textContent = entity?.note || '';
    tooltip.hidden = !entity?.note;
    if (camera) moveCamera();
    if (assetId === 'chart') updateChart();
    surface.classList.toggle('entity-highlight', Boolean(entity));
  }

  function show(nextStep, intro) {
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
    const mode = step.mode || assetId;
    const media = step.photo || step.video || step.loop || step.group || step.chart;
    title.textContent = step.title || step.clip?.title || media?.title || asset.title;
    title.title = title.textContent;
    const credit = media?.credit;
    caption.innerHTML = credit ? sourceLink(credit) : escapeHTML(step.caption || asset?.caption || media?.title || '');
    if (media?.license) caption.innerHTML += ' · ' + sourceLink(media.license);
    if (mode === 'video' && step.video.url) {
      caption.innerHTML = sourceLink({ label: 'Original video on TikTok', url: step.video.url });
    }
    caption.hidden = !caption.textContent || mode === 'index' || (mode === 'photo' && !credit);
    surface.dataset.asset = mode;
    if (step.mode) {
      camera = null;
      surface.innerHTML = renderMode[mode](step);
      positionLeader();
      if (step.photo) loadPhoto();
    } else if (step.clip) {
      camera = null;
      surface.innerHTML = clipHTML(step.clip);
      surface.scrollTop = 0;
    } else if (asset.size) {
      if (changed) mountArt(asset);
      else moveCamera();
    } else {
      camera = null;
      if (changed) surface.innerHTML = asset.markup;
      updateChart();
    }
  }

  surface.addEventListener('click', event => {
    if (event.target.closest('.play-explainer')) playVideo();
    const replay = event.target.closest('.loop-replay');
    if (replay) surface.getAnimations({ subtree: true }).forEach(animation => {
      animation.currentTime = 0;
      animation.play();
    });
  });
  const resize = new ResizeObserver(() => {
    moveCamera();
    positionLeader();
  });
  resize.observe(surface);
  return { show, annotate, pauseVideo, highlightChapter, destroy() { resize.disconnect(); pauseVideo(); } };
};
