window.createWritingMap = function (escapeHTML) {
  const pieces = window.WRITING_PIECES;
  const fields = [...new Set(pieces.map(piece => piece.field))];
  const fieldLabel = field => field === 'Coursework and reportage' ? 'Coursework' : field;
  function fieldIcon(field) {
    const slug = fieldLabel(field).toLowerCase().replaceAll(' ', '-');
    return `<img class="field-icon" alt="" draggable="false" src="portfolio/assets/icons/legend-${slug}.webp">`;
  }

  const byId = new Map(pieces.map(piece => [piece.id, piece]));
  const first = byId.get('001');
  const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

  const dated = pieces.filter(piece => piece.publication_date)
    .sort((a, b) => a.publication_date.localeCompare(b.publication_date));
  const undated = pieces.filter(piece => !piece.publication_date);
  const relational = pieces.map(({ id, similarity_coordinates: { x, y } }) => ({
    id, left: x * 100 + '%', top: y * 100 + '%',
  }));
  const chronological = [
    ...dated.map(({ id }, i) => ({
      id, left: dated.length === 1 ? '50%' : i * 100 / (dated.length - 1) + '%', top: '36%',
    })),
    ...undated.map(({ id }, i) => ({
      id, left: `calc(50% + ${(i - (undated.length - 1) / 2) * 40}px)`, top: '92%',
    })),
  ];
  const viewControl = `<label class="writing-view">View
    <select aria-label="Writing view">
      <option value="relational">Relational</option>
      <option value="chronological">Chronological</option>
    </select>
  </label>`;

  function description(piece) {
    const title = escapeHTML(piece.title);
    const heading = piece.article_url
      ? `<a target="_blank" rel="noopener" href="${escapeHTML(piece.article_url)}">${title} ↗</a>`
      : title;
    const when = piece.publication_date ? ' · ' + date.format(new Date(piece.publication_date)) : '';
    return `<div class="piece-info"><strong>${heading}</strong>
      <small>${escapeHTML(piece.outlet + when)}</small>${escapeHTML(piece.summary)}</div>`;
  }

  function mobile(mode) {
    if (mode === 'opening') return description(first);
    if (mode === 'letters') return '<button class="bevel" data-browse>Browse writing by field</button>';
    const entry = piece => `<div class="timeline-entry">${fieldIcon(piece.field)}${description(piece)}</div>`;
    return `${viewControl}<div class="field-list">${fields.map(field => {
      const group = pieces.filter(piece => piece.field === field);
      return `<details><summary>${fieldIcon(field)}${escapeHTML(fieldLabel(field))}&nbsp;(${group.length})</summary>
        ${group.map(description).join('')}</details>`;
    }).join('')}</div>
    <div class="phone-timeline">
      ${dated.map(entry).join('')}
      ${undated.length ? '<strong>Undated</strong>' + undated.map(entry).join('') : ''}
    </div>`;
  }

  function dots(preview = false) {
    return relational.map(({ id, left, top }) => {
      const piece = byId.get(id);
      const icon = fieldIcon(piece.field);
      const position = `style="left:${left};top:${top}"`;
      if (preview) return `<i ${position}>${icon}</i>`;
      const attrs = `class="piece-dot" data-piece="${piece.id}" aria-label="${escapeHTML(piece.title)} · ${escapeHTML(fieldLabel(piece.field))}" ${position}`;
      return piece.article_url
        ? `<a ${attrs} target="_blank" rel="noopener" href="${escapeHTML(piece.article_url)}">${icon}</a>`
        : `<button ${attrs}>${icon}</button>`;
    }).join('');
  }

  // Measure before moving so a second change can interrupt a running animation.
  function rearrange(plot, dotsById, timeline) {
    const nodes = [...dotsById.values()];
    const animate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const before = animate && nodes.map(node => node.getBoundingClientRect());
    const layout = timeline ? chronological : relational;
    plot.classList.toggle('timeline', timeline);
    for (const { id, left, top } of layout) {
      const node = dotsById.get(id);
      node.getAnimations().forEach(animation => animation.cancel());
      node.style.left = left;
      node.style.top = top;
      // Keep Tab navigation in the same order as the icons.
      plot.append(node);
    }
    if (!animate) return;
    const after = nodes.map(node => node.getBoundingClientRect());
    nodes.forEach((node, i) => {
      const dx = before[i].left - after[i].left;
      const dy = before[i].top - after[i].top;
      const dart = i % 2 ? 1 : -1;
      node.animate([
        { translate: `${dx}px ${dy}px` },
        { translate: `${dx * .8 + dart * 9}px ${dy * .8 - 14}px`, offset: .18 },
        { translate: `${-dx * .035}px ${dart * 6}px`, offset: .74 },
        { translate: '0px 0px' },
      ], { duration: 430 + i % 4 * 45, delay: i * 37 % 110, fill: 'backwards', easing: 'ease-in-out' });
    });
  }

  function mount(surface, mode) {
    const current = surface.querySelector('.writing-map select');
    if (current && (mode === 'letters' || (mode === 'map' && current.value === 'chronological'))) return;
    surface.innerHTML = `<div class="writing-map">
      ${viewControl}
      <div class="field-key" role="group" aria-label="Highlight a field">
        ${fields.map((field, index) => `<button aria-pressed="false" data-field="${index}">${fieldIcon(field)}${escapeHTML(fieldLabel(field))}</button>`).join('')}
      </div>
      <div class="map-paper"><div class="plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>
        ${dated.length ? `<div class="time-axis" aria-hidden="true">
          <span>${dated[0].publication_date.slice(0, 4)}</span>
          <span>Earliest → Latest</span>
          <span>${dated.at(-1).publication_date.slice(0, 4)}</span>
        </div>` : ''}
        ${undated.length ? '<span class="undated-label">Undated</span>' : ''}
        ${dots()}
      </div></div>
      <div class="piece-readout" aria-live="polite"></div>
    </div>`;
    const root = surface.firstElementChild;
    const readout = root.querySelector('.piece-readout');
    const edges = root.querySelector('svg');
    const dotsById = new Map([...root.querySelectorAll('.piece-dot')].map(node => [node.dataset.piece, node]));
    const view = root.querySelector('select');
    let selected;
    view.addEventListener('change', () => {
      rearrange(root.querySelector('.plot'), dotsById, view.value === 'chronological');
      select(selected);
    });
    function select(piece) {
      if (selected) dotsById.get(selected.id).classList.remove('selected');
      selected = piece;
      if (piece) dotsById.get(piece.id).classList.add('selected');
      readout.innerHTML = piece ? description(piece) : 'Point to an icon or use Tab to read about a piece. Select a field to highlight it.';
      readout.scrollTop = 0;
      edges.innerHTML = piece && view.value === 'relational' ? piece.related_article_ids.map(id => {
        const from = piece.similarity_coordinates;
        const to = byId.get(id).similarity_coordinates;
        return `<line x1="${100 * from.x}" y1="${100 * from.y}" x2="${100 * to.x}" y2="${100 * to.y}"/>`;
      }).join('') : '';
    }
    dotsById.forEach((node, id) => {
      for (const action of ['pointerenter', 'focus', 'click']) {
        node.addEventListener(action, () => select(byId.get(id)));
      }
    });
    const buttons = root.querySelectorAll('[data-field]');
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      const active = button.getAttribute('aria-pressed') !== 'true';
      buttons.forEach(other => other.setAttribute('aria-pressed', String(active && other === button)));
      dotsById.forEach((node, id) => node.classList.toggle('muted', active && byId.get(id).field !== fields[i]));
      select(null);
    }));
    select(mode === 'opening' ? first : null);
  }
  return { mount, mobile, preview: () => '<div class="map-preview">' + dots(true) + '</div>' };
};
