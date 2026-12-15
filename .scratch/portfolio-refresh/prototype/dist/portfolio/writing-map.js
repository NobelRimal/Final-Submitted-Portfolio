window.createWritingMap = function (escapeHTML) {
  const pieces = window.WRITING_PIECES;
  const fields = [...new Set(pieces.map(piece => piece.field))];
  const fieldLabel = field => field === 'Coursework and reportage' ? 'Coursework' : field;
  function fieldIcon(field) {
    const slug = fieldLabel(field).toLowerCase().replaceAll(' ', '-');
    return `<img class="field-icon" alt="" draggable="false" src="portfolio/assets/icons/legend-${slug}.webp">`;
  }

  const first = pieces.find(piece => piece.id === '001');
  const date = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });

  const dated = pieces.filter(piece => piece.publication_date)
    .sort((a, b) => a.publication_date.localeCompare(b.publication_date));
  const undated = pieces.filter(piece => !piece.publication_date);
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
    return pieces.map(piece => {
      const { x, y } = piece.similarity_coordinates;
      const icon = fieldIcon(piece.field);
      const position = `style="left:${x * 100}%;top:${y * 100}%"`;
      if (preview) return `<i ${position}>${icon}</i>`;
      const attrs = `class="piece-dot" data-piece="${piece.id}" aria-label="${escapeHTML(piece.title)} · ${escapeHTML(fieldLabel(piece.field))}" ${position}`;
      return piece.article_url
        ? `<a ${attrs} target="_blank" rel="noopener" href="${escapeHTML(piece.article_url)}">${icon}</a>`
        : `<button ${attrs}>${icon}</button>`;
    }).join('');
  }

  // Measure before moving so a second change can interrupt a running animation.
  function rearrange(plot, nodes, chronological) {
    const animate = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const before = animate && nodes.map(node => node.getBoundingClientRect());
    const order = chronological ? [...dated, ...undated] : pieces;
    plot.classList.toggle('timeline', chronological);
    order.forEach((piece, i) => {
      const node = nodes[pieces.indexOf(piece)];
      node.getAnimations().forEach(animation => animation.cancel());
      const { x, y } = piece.similarity_coordinates;
      const offset = i - dated.length;
      node.style.left = !chronological ? x * 100 + '%'
        : offset < 0 ? i * 100 / (dated.length - 1) + '%'
        : `calc(50% + ${(offset - (undated.length - 1) / 2) * 40}px)`;
      node.style.top = !chronological ? y * 100 + '%' : offset < 0 ? '36%' : '92%';
      // Keep Tab navigation in the same order as the icons.
      plot.append(node);
    });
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
        <div class="time-axis" aria-hidden="true">
          <span>${dated[0].publication_date.slice(0, 4)}</span>
          <span>Earliest → Latest</span>
          <span>${dated.at(-1).publication_date.slice(0, 4)}</span>
        </div>
        ${undated.length ? '<span class="undated-label">Undated</span>' : ''}
        ${dots()}
      </div></div>
      <div class="piece-readout" aria-live="polite"></div>
    </div>`;
    const root = surface.firstElementChild;
    const readout = root.querySelector('.piece-readout');
    const edges = root.querySelector('svg');
    const nodes = [...root.querySelectorAll('.piece-dot')];
    const view = root.querySelector('select');
    let chronological = false;
    let selected;
    view.addEventListener('change', () => {
      chronological = view.value === 'chronological';
      rearrange(root.querySelector('.plot'), nodes, chronological);
      select(selected);
    });
    function select(piece) {
      selected = piece;
      for (const node of nodes) node.classList.toggle('selected', node.dataset.piece === piece?.id);
      readout.innerHTML = piece ? description(piece) : 'Point to an icon or use Tab to read about a piece. Select a field to highlight it.';
      readout.scrollTop = 0;
      edges.innerHTML = piece && !chronological ? piece.related_article_ids.map(id => {
        const from = piece.similarity_coordinates;
        const to = pieces.find(item => item.id === id).similarity_coordinates;
        return `<line x1="${100 * from.x}" y1="${100 * from.y}" x2="${100 * to.x}" y2="${100 * to.y}"/>`;
      }).join('') : '';
    }
    nodes.forEach((node, i) => {
      for (const action of ['pointerenter', 'focus', 'click']) {
        node.addEventListener(action, () => select(pieces[i]));
      }
    });
    const buttons = root.querySelectorAll('[data-field]');
    buttons.forEach((button, i) => button.addEventListener('click', () => {
      const active = button.getAttribute('aria-pressed') !== 'true';
      buttons.forEach(other => other.setAttribute('aria-pressed', String(active && other === button)));
      nodes.forEach((node, n) => node.classList.toggle('muted', active && pieces[n].field !== fields[i]));
      select(null);
    }));
    select(mode === 'opening' ? first : null);
  }
  return { mount, mobile, preview: () => '<div class="map-preview">' + dots(true) + '</div>' };
};
