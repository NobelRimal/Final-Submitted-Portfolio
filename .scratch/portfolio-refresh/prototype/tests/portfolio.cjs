// Run with Playwright against the local preview or the exported index.html.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const base = process.argv[2] || 'http://127.0.0.1:8766/';

async function checkPortfolio(browser, width) {
  const phone = width <= 700;
  const page = await browser.newPage({
    viewport: { width, height: width === 320 ? 568 : 844 },
    reducedMotion: phone ? 'reduce' : 'no-preference',
  });
  const errors = [];
  page.setDefaultTimeout(5000);
  page.on('pageerror', error => errors.push(error.message));
  const find = selector => page.locator(selector);
  const next = () => find('.active-beat + .beat').evaluate(el => {
    const pane = el.closest('#editorial');
    el.scrollIntoView({ block: el.offsetHeight > pane.clientHeight ? 'start' : 'center' });
  });
  const explore = () => find('.story-cover:visible .explore-story').click();
  async function nextProject() {
    const story = find('.active-beat');
    const last = await story.getAttribute('id');
    await find('#editorial').evaluate(el => { el.scrollTop = el.scrollHeight; });
    await page.waitForTimeout(100);
    assert.equal(await story.getAttribute('id'), last);
    await find('.reader-back').click();
    await find('.story-pages [data-next]').click();
  }
  const stage = mode => phone ? find(`[data-visual="${mode}"]`) : find(`#asset-surface[data-asset="${mode}"]`);
  async function beat(id, mode) {
    await page.waitForFunction(id => location.hash === '#portfolio/' + id, id);
    await find('#' + id + '.active-beat').waitFor();
    await stage(mode).waitFor();
    if (id.endsWith('-1')) {
      const paper = find('.story-cover.active-beat');
      assert.equal(await paper.evaluate(el => getComputedStyle(el.parentElement).backgroundColor), 'rgb(255, 255, 255)');
      assert.ok(await find('.story-tools').evaluate(el => el.scrollWidth <= el.clientWidth));
      await paper.locator('.explore-story').waitFor();
    }
    assert.ok(await find('#editorial').evaluate(el => el.clientWidth >= el.scrollWidth));
    if (phone) {
      assert.equal(await find('.window').count(), 1);
      assert.equal(await find('.viewer').isVisible(), false);
    }
  }
  async function zoom(mode, index = 0) {
    const trigger = stage(mode).locator('.art-button').nth(index);
    await trigger.focus();
    await trigger.press('Enter');
    await find('.art-dialog[open]').waitFor();
    const pages = find('.zoom-scroll img');
    await pages.evaluateAll(images => Promise.all(images.map(image => image.decode())));
    assert.equal(await pages.first().getAttribute('src'), await trigger.getAttribute('data-enlarge'));
    if (await trigger.getByText('Open full zine').count()) {
      assert.deepEqual(await pages.evaluateAll(images => images.map(image => image.src.split('/').pop())),
        ['Zine_Front.svg', 'Zine_Back.svg']);
      assert.ok(await pages.evaluateAll(([front, back]) => back.offsetTop >= front.offsetTop + front.offsetHeight));
      assert.equal(await find('.zoom-scroll').evaluate(el => el.scrollTop), 0);
    } else assert.equal(await pages.count(), 1);
    if (mode === 'sign') await find('.zoom-credit a').waitFor();
    await find('[data-zoom="1"]').click();
    assert.ok(await find('.zoom-scroll').evaluate(el => el.scrollWidth > el.clientWidth));
    if (await pages.count() === 2) {
      await find('.zoom-scroll').evaluate(el => { el.scrollTop = el.scrollHeight; });
      await pages.last().scrollIntoViewIfNeeded();
      assert.ok(await find('.zoom-scroll').evaluate(el => el.scrollTop > 0));
      await find('[data-zoom="-1"]').click();
      await find('[data-zoom="1"]').click();
      await find('[data-zoom="0"]').click();
      assert.ok(await find('.zoom-scroll').evaluate(el => el.scrollWidth === el.clientWidth));
    }
    await page.keyboard.press('Escape');
    await find('.art-dialog').waitFor({ state: 'hidden' });
    await find('.portfolio-reader').waitFor();
  }

  await page.goto(base);
  await page.getByRole('button', { name: 'Explore my portfolio' }).click();
  assert.equal(await find('#editorial .project:visible').count(), 0, 'First open must show only the index');
  assert.deepEqual(await find('.contents-list strong').allTextContents(), ['MemePack HQ', 'MemePatra', 'Writing.exe']);
  assert.equal(await find('.project:not(#nepstalgia) .beat').count(), 13);
  if (!phone) {
    const win = find('.portfolio-window');
    await win.locator('[data-action="maximise"]').click();
    assert.ok(await win.evaluate(el => el.classList.contains('maximised')));
    await win.locator('[data-action="maximise"]').click();
    await win.locator('[data-action="minimise"]').click();
    await find('[data-task="portfolio"]').click();
  }
  await find('[data-chapter="zine"]').click();
  await beat('zine-1', 'cover');
  await zoom('cover');
  await find('.story-pages [data-next]').click();
  await beat('memepatra-1', 'pitch');
  await find('.story-tools [data-previous]').click();
  await beat('zine-1', 'cover');
  await explore();
  await beat('zine-replies', 'replies');
  await zoom('replies');
  await next();
  await beat('zine-walkthrough', 'walkthrough');
  await zoom('walkthrough');
  for (const cue of ['tools', 'barrier', 'memes', 'ambulance']) {
    await find(`[data-cue="${cue}"]`).evaluate(el => el.scrollIntoView({ block: 'center' }));
    await beat('zine-walkthrough', cue);
    if (cue === 'memes') {
      await stage(cue).locator('img').evaluate(el => el.decode());
      await zoom(cue);
    }
  }
  await next();
  await beat('zine-explainer', 'explainer');
  const tiktok = stage('explainer').getByRole('link', { name: 'Watch the original on TikTok' });
  assert.equal(await tiktok.getAttribute('href'), 'https://www.tiktok.com/@notnoblee/video/7548435639444786439');
  assert.equal(await tiktok.getAttribute('target'), '_blank');
  assert.equal(await find('video').count(), 0);
  await find('.play-explainer').click();
  assert.ok(await tiktok.isVisible());
  assert.equal(await find('video').evaluate(el => el.controls && !el.autoplay), true);
  await page.waitForFunction(() => document.querySelector('video').currentTime > 0 || document.querySelector('video').error);
  assert.ok(await find('video').evaluate(el => !el.error && el.videoWidth > 0), 'No decoded video frame');
  await next();
  await beat('zine-telegram', 'telegram');
  assert.equal(await stage('telegram').locator('img').count(), 2);
  const photos = stage('telegram').locator('.art-button');
  const [first, second] = await photos.evaluateAll(buttons => buttons.map(el => el.getBoundingClientRect().toJSON()));
  if (phone) assert.ok(first.bottom < second.top);
  else {
    assert.ok(first.right < second.left);
    assert.ok(await stage('telegram').evaluate(el => el.scrollHeight <= el.clientHeight + 1));
  }
  await zoom('telegram', 0);
  await zoom('telegram', 1);
  await next();
  await beat('zine-sign', 'sign');
  await zoom('sign');
  await find(phone ? '[data-visual=sign] a' : '#asset-caption a').waitFor();
  await nextProject();
  await beat('memepatra-1', 'pitch');
  for (let n = 1; n <= 16; n++) {
    if (n > 1) await find('[data-page="1"]').click();
    await find('.pitch-deck img').evaluate(el => el.decode());
    assert.equal(await find('.deck-nav span').innerText(), n + ' / 16');
  }
  await find('[data-page="-1"]').click();
  assert.match(await find('.pitch-deck img').getAttribute('src'), /slide-15.webp$/);
  assert.match(await find('.deck-nav a').getAttribute('href'), /hackathon-pitch.pdf$/);
  await explore();
  await beat('memepatra-system-features', 'system-features');
  assert.equal(await find('.mp-card').count(), 10);
  for (const card of await find('.mp-card summary').all()) {
    await card.press('Enter');
    assert.ok(await card.evaluate(el => !el.parentElement.open));
    await card.press('Enter');
  }
  await next();
  await beat('memepatra-archetypes', 'archetypes');
  const audience = stage('archetypes').locator('audience-archetypes');
  const cards = audience.locator('.archetype-card');
  assert.equal(await cards.count(), 6);
  assert.ok(await audience.evaluate(panel => panel.clientWidth >= panel.parentElement.clientWidth - 2));
  assert.ok(await cards.first().evaluate(card => card.clientWidth >= 120));
  await Promise.all((await cards.locator('img').all()).map(image => image.evaluate(img => img.decode())));
  assert.match(await cards.first().getAttribute('aria-label'), /Chiya Pasal/);
  await audience.getByRole('button', { name: 'A–Z' }).click();
  assert.match(await cards.first().getAttribute('aria-label'), /Australia PR/);
  const firstPersona = cards.first();
  await firstPersona.press('Enter');
  const details = audience.getByRole('dialog');
  await details.getByRole('heading', { name: 'Australia PR Dreamers' }).waitFor();
  await details.getByRole('button', { name: 'Next' }).click();
  await details.getByRole('heading', { name: 'Bidesh Diaspora NRNs' }).waitFor();
  await page.keyboard.press('ArrowLeft');
  await details.getByRole('heading', { name: 'Australia PR Dreamers' }).waitFor();
  await page.keyboard.press('Escape');
  await details.waitFor({ state: 'hidden' });
  assert.ok(await firstPersona.evaluate(card => document.activeElement === card));
  await audience.getByRole('button', { name: 'Share %' }).click();
  assert.match(await cards.first().getAttribute('aria-label'), /Chiya Pasal/);
  await next();
  await beat('memepatra-examples', 'examples');
  await nextProject();
  await beat('writing-1', 'opening');
  await find('.piece-info a[href*="ronbs"]').first().waitFor();
  if (!phone) await find('.piece-dot.selected[data-piece="001"]').waitFor();
  await explore();
  await beat('writing-map', 'map');
  if (phone) {
    for (const group of await find('.field-list summary').all()) await group.click();
    assert.equal(await find('.field-list .piece-info').count(), 17);
    assert.equal(await find('.field-list a').count(), 15);
    assert.equal(await find('.field-list a[href*="docs.google.com"]').count(), 1);
  } else {
    assert.equal(await find('.piece-dot').count(), 17);
    assert.equal(await find('a.piece-dot').count(), 15);
    assert.equal(await find('.plot line').count(), 0);
    await find('.field-key button').first().click();
    assert.equal(await find('.piece-dot:not(.muted)').count(), 2);
    await find('.field-key button').first().click();
    await find('[data-piece="003"]').hover();
    await find('.piece-info a[href*="ai-generated"]').waitFor();
    await find('[data-piece="016"]').focus();
    assert.match(await find('.piece-readout').innerText(), /unpublished/);
    assert.equal(await find('.plot line').count(), 3);
  }
  const view = find('.writing-view select:visible');
  assert.equal(await view.inputValue(), 'relational');
  const positions = () => find('.piece-dot').evaluateAll(nodes => nodes.map(node => {
    const { x, y, width } = node.getBoundingClientRect();
    return { id: node.dataset.piece, x, y, width };
  }));
  const original = await positions();
  await view.selectOption('chronological');
  if (phone) {
    await find('.field-list').waitFor({ state: 'hidden' });
    assert.equal(await find('.timeline-entry:visible').count(), 17);
    assert.match(await find('.timeline-entry').first().innerText(), /2022/);
    assert.match(await find('.timeline-entry').nth(14).innerText(), /15 Dec 2026/);
  } else {
    assert.equal(await find('.plot line').count(), 0);
    const finishMotion = () => find('.plot').evaluate(plot =>
      Promise.all([...plot.querySelectorAll('.piece-dot')].flatMap(node =>
        node.getAnimations().map(animation => animation.finished))));
    await finishMotion();
    const row = await positions();
    assert.deepEqual(row.map(point => point.id), [
      '001', '018', '014', '013', '002', '003', '004', '005', '006',
      '007', '008', '009', '010', '011', '012', '016', '020',
    ]);
    for (let i = 1; i < 15; i++) {
      assert.equal(row[i].y, row[0].y);
      assert.ok(row[i].x >= row[i - 1].x + row[i - 1].width);
    }
    assert.ok(row[15].y > row[0].y);
    await find('[data-piece="001"]').focus();
    await page.keyboard.press('Tab');
    await find('[data-piece="018"].selected').waitFor();
    await view.selectOption('relational');
    await finishMotion();
    assert.deepEqual(await positions(), original);
  }
  await view.selectOption('relational');
  await next();
  await beat('writing-letters', 'letters');
  assert.equal(await find('#next-step').getAttribute('aria-disabled'), 'true');
  if (phone) {
    await find('[data-browse]').click();
    await beat('writing-map', 'map');
  } else assert.equal(await find('.piece-dot').count(), 17);

  for (const [old, current] of [['zine-7', 'zine-walkthrough'], ['memepatra-features', 'memepatra-system-features'],
    ['writing-8', 'writing-map'], ['nepstalgia-6', 'nepstalgia-6']]) {
    await page.goto(base + '#portfolio/' + old);
    await find('#' + current + '.active-beat').waitFor();
  }
  await find('#contents-button').click();
  await find('#next-step').click();
  await beat('zine-1', 'cover');
  await page.goto(base + '#work/nepstalgia');
  await find('[data-window="nepstalgia"]').waitFor();
  if (width === 1440) {
    // Small archives must still have a valid timeline when dates are missing.
    const layouts = await page.evaluate(() => {
      const source = window.WRITING_PIECES;
      try {
        return [0, 1].map(count => {
          window.WRITING_PIECES = source.slice(0, 2).map((piece, i) => ({
            ...piece, publication_date: i < count ? '2026-01-01' : null, related_article_ids: [],
          }));
          const surface = document.createElement('div');
          window.createWritingMap(String).mount(surface, 'map');
          const view = surface.querySelector('select');
          view.value = 'chronological';
          view.dispatchEvent(new Event('change'));
          return {
            axis: !!surface.querySelector('.time-axis'),
            left: surface.querySelector('.piece-dot').style.left,
          };
        });
      } finally {
        window.WRITING_PIECES = source;
      }
    });
    assert.equal(layouts[0].axis, false);
    assert.deepEqual(layouts[1], { axis: true, left: '50%' });
  }
  assert.deepEqual(errors, []);
  console.log('Portfolio passed at ' + width + 'px.');
}

(async () => {
  for (const width of [1440, 1024, 390, 320]) {
    const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
    try {
      await checkPortfolio(browser, width);
    } finally {
      await browser.close();
    }
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
