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
    return `<div class="field-list">${fields.map(field => {
      const group = pieces.filter(piece => piece.field === field);
      return `<details><summary>${fieldIcon(field)}${escapeHTML(fieldLabel(field))}&nbsp;(${group.length})</summary>
        ${group.map(description).join('')}</details>`;
    }).join('')}</div>`;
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

  function mount(surface, mode) {
    if (mode === 'letters' && surface.querySelector('.writing-map')) return;
    surface.innerHTML = `<div class="writing-map">
      <div class="field-key" role="group" aria-label="Highlight a field">
        ${fields.map((field, index) => `<button aria-pressed="false" data-field="${index}">${fieldIcon(field)}${escapeHTML(fieldLabel(field))}</button>`).join('')}
      </div>
      <div class="map-paper"><div class="plot">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg>${dots()}
      </div></div>
      <div class="piece-readout" aria-live="polite"></div>
    </div>`;
    const root = surface.firstElementChild;
    const readout = root.querySelector('.piece-readout');
    const edges = root.querySelector('svg');
    const nodes = [...root.querySelectorAll('.piece-dot')];
    function select(piece) {
      for (const node of nodes) node.classList.toggle('selected', node.dataset.piece === piece?.id);
      readout.innerHTML = piece ? description(piece) : 'Point to an icon or use Tab to read about a piece. Select a field to highlight it.';
      readout.scrollTop = 0;
      edges.innerHTML = piece ? piece.related_article_ids.map(id => {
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
