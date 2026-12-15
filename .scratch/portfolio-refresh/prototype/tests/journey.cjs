/* Run against the local preview or the exported index.html with Playwright. */
const assert = require('node:assert/strict');
const path = require('node:path');
const { chromium } = require('playwright');

const base = process.argv[2] || 'http://127.0.0.1:8766/';
const screenshotDir = process.env.JOURNEY_SCREENSHOTS;
const chapters = ['origins', 'multiplayer', 'university', 'research', 'nepstalgia', 'attention', 'movements', 'politics', 'disaster', 'future'];

async function checkRoute(page, hash) {
  await page.waitForFunction(expected => location.hash === expected, hash);
  assert.equal(await page.title(), '<(o_o<) Nobel Rimal');
}

async function checkChapter(page, id) {
  await checkRoute(page, id ? '#journey/' + id : '#journey');
  const reader = page.locator('[data-window="journey"]');
  await reader.locator(`[data-stop="${id}"][aria-current="location"]`).waitFor({ state: 'attached' });
  assert.equal(await reader.locator('select').inputValue(), id);
}

async function capture(page, filename) {
  if (screenshotDir) await page.screenshot({ path: path.join(screenshotDir, filename), animations: 'disabled' });
}

async function checkPrint(reader) {
  const button = reader.getByRole('button', { name: 'Print', exact: true });
  const bounds = await button.boundingBox();
  const pane = await reader.locator('.window-main').boundingBox();
  assert.ok(Math.abs(bounds.y - pane.y) < 12);
  assert.ok(Math.abs(bounds.x + bounds.width - pane.x - pane.width) < 35);
  await reader.evaluate(() => { window.print = () => { window.printRequested = true; }; });
  await button.click();
  assert.ok(await reader.evaluate(() => window.printRequested));
}

async function desktop(page) {
  await page.goto(base);
  await page.locator('[data-window="about"]').waitFor();
  assert.equal(await page.locator('.window').count(), 1);
  const shortcut = page.locator('#desktop [data-open="journey"]');
  await shortcut.focus();
  await page.keyboard.press('Enter');
  const reader = page.locator('[data-window="journey"]');
  await reader.getByRole('heading', { name: 'The Internet as a Story' }).waitFor();
  await checkChapter(page, '');
  assert.ok((await reader.boundingBox()).width > 900);
  assert.deepEqual(await reader.locator('[data-chapter]').evaluateAll(nodes => nodes.map(node => node.dataset.chapter)), chapters);
  const copy = await reader.locator('article').innerText();
  for (const phrase of ['Full of possibilities.', 'NotNoble', '15 players', 'ApplyingToCollege', 'hyper-polished hyperreality', 'digital मासु भात', 'Baudrillard', 'Look closely. ;)', 'To be continued...']) {
    assert.ok(copy.includes(phrase), phrase);
  }
  assert.doesNotMatch(copy, /Optional transition|check viewer pagination|Implementation:|A possible future has been discovered/);
  const sources = await reader.locator('article a[href^="http"]').evaluateAll(links => links.map(link => [link.href, link.target, link.rel]));
  assert.ok(sources.length >= 16);
  assert.ok(sources.every(([href, target, rel]) => href.startsWith('https://') && target === '_blank' && rel.includes('noopener')));
  await reader.locator('.journey-layout img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
  assert.equal(await reader.locator('.journey-stop img').count(), chapters.length + 1);
  await capture(page, 'journey-desktop.png');

  // Click the sticky index, traverse history, then open the actual project.
  for (const id of ['research', 'nepstalgia']) {
    await reader.locator(`[data-stop="${id}"]`).click();
    await checkChapter(page, id);
    assert.equal(await page.locator(':focus').getAttribute('id'), 'journey-heading-' + id);
  }
  await page.goBack();
  await checkChapter(page, 'research');
  await page.goForward();
  await checkChapter(page, 'nepstalgia');
  await reader.getByRole('link', { name: 'Explore Nepstalgia', exact: true }).click();
  await checkRoute(page, '#work/nepstalgia');
  await page.locator('[data-window="nepstalgia"] .instagram-button').waitFor();
  await page.goBack();
  await checkChapter(page, 'nepstalgia');

  const maximise = reader.locator('[data-action="maximise"]');
  await maximise.click();
  assert.ok(await reader.evaluate(el => el.classList.contains('maximised')));
  await maximise.click();
  assert.ok(await reader.evaluate(el => !el.classList.contains('maximised')));
  await reader.locator('[data-action="minimise"]').click();
  await reader.waitFor({ state: 'hidden' });
  await page.locator('[data-task="journey"]').click();
  await checkChapter(page, 'nepstalgia');
  assert.equal(await reader.count(), 1);

  // Native scrolling must update the chapter in either direction.
  const scroller = reader.locator('.window-main');
  await scroller.evaluate(el => { el.scrollTop = el.scrollHeight; });
  await checkChapter(page, 'future');
  await checkPrint(reader);
  assert.equal(await reader.locator('progress').evaluate(el => el.value), 100);
  await scroller.evaluate(el => { el.scrollTop = 0; });
  await checkChapter(page, '');
  await reader.locator('[data-action="close"]').click();
  assert.equal(await reader.count(), 0);
  assert.equal(await page.locator('[data-task="journey"]').count(), 0);

  await page.locator('#start-toggle').click();
  await page.locator('#start-menu [data-open="writing"]').click();
  const archive = page.locator('[data-window="writing"]');
  const archiveURLs = await archive.locator('a').evaluateAll(links => links.map(link => link.href));
  for (const href of ['https://nepalitimes.com/the-content-ification-of-disaster', 'https://www.memelord.blog/p/nepal-protest-memes', 'https://substack.com/@cubbycalam/p-165775267', 'https://www.youtube.com/watch?v=0xM6gHBJCts']) assert.ok(archiveURLs.includes(href), href);
  assert.ok(archiveURLs.filter(url => url.startsWith('https://nepalitimes.com/')).length >= 11);
  await page.locator('#start-toggle').click();
  await page.locator('#start-menu [data-open="work"]').click();
  const ids = await page.locator('[data-window="work"] .work-row').evaluateAll(nodes => nodes.map(node => node.dataset.open));
  assert.ok(ids.length >= 15);
  for (const id of [...ids, 'contact', 'cv']) {
    await page.goto(base + '#work/' + id);
    await page.locator(`[data-window="${id}"]:not(.inactive)`).waitFor();
  }
}

async function phone(browser, width, errors) {
  const page = await browser.newPage({ viewport: { width, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  page.on('pageerror', error => errors.push(error.message));
  const reader = page.locator('[data-window="journey"]');
  await page.goto(base + '#journey/nepstalgia');
  await checkChapter(page, 'nepstalgia');
  assert.equal(await page.locator('.window').count(), 1);
  assert.ok(await page.evaluate(() => matchMedia('(prefers-reduced-motion: reduce)').matches));
  const menu = reader.getByRole('combobox');
  for (const id of chapters) {
    await menu.selectOption(id);
    await checkChapter(page, id);
    assert.ok(await reader.locator('.window-main').evaluate(el => el.scrollWidth <= el.clientWidth + 1), 'Overflow at ' + width + ' in ' + id);
  }
  await checkPrint(reader);
  await menu.selectOption('');
  await checkChapter(page, '');
  if (width === 390) await capture(page, 'journey-phone.png');
  await reader.locator('[data-action="close"]').tap();
  assert.equal(await page.locator('.window').count(), 0);
  await page.locator('#desktop [data-open="journey"]').tap();
  await checkChapter(page, '');
  await page.locator('#start-toggle').tap();
  await page.locator('#start-menu [data-open="writing"]').tap();
  await page.locator('[data-window="writing"]').waitFor();
  assert.equal(await page.locator('.window').count(), 1);
  await page.goBack();
  await checkChapter(page, '');
  await page.close();
}

async function run() {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
  try {
    const errors = [];
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    page.on('pageerror', error => errors.push(error.message));
    await desktop(page);
    for (const width of [320, 390]) await phone(browser, width, errors);
    assert.deepEqual(errors, []);
    console.log('Journey passed on desktop and at 320px and 390px with reduced motion.');
  } finally {
    await browser.close();
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
