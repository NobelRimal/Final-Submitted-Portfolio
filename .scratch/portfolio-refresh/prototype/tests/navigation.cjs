/* Run with Playwright against the local desktop or the static export. */
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

const base = process.argv[2] || 'http://127.0.0.1:8766/';

async function checkNavigation(browser, width) {
  const errors = [];
  const page = await browser.newPage({ viewport: { width, height: width === 320 ? 568 : 844 } });
  page.setDefaultTimeout(4500);
  page.on('pageerror', error => errors.push(error.message));
  // Exercise the copy action without changing the tester's system clipboard.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async value => { window.copiedURL = value; } },
    });
  });
  const current = page.locator('.window:not(.inactive):visible');
  const back = current.getByRole('button', { name: 'Back', exact: true });
  const path = current.locator('.address-path');
  const menu = id => current.locator('.window-menubar [data-open="' + id + '"]');
  async function check(hash, label) {
    await page.waitForFunction(value => location.hash === value, hash);
    await path.locator('[aria-current]').filter({ hasText: label }).waitFor();
    assert.equal(await current.locator('.explorer-address').evaluate(el => el.scrollWidth <= el.clientWidth), true);
    if (width <= 700) assert.equal(await page.locator('.window').count(), 1);
  }

  await page.goto(base);
  await check('', 'About Me');
  assert.ok(await back.isDisabled());
  await current.getByRole('button', { name: 'Explore my portfolio' }).click();
  await check('#portfolio', 'Portfolio');
  assert.deepEqual(await current.locator('.contents-list strong').allTextContents(), ['MemePack HQ', 'MemePatra', 'Writing.exe']);
  await current.locator(width > 700 ? '[data-tile="memepatra"]' : '[data-chapter="memepatra"]').click();
  await check('#portfolio/memepatra-1', 'MemePatra');
  await current.locator('.explore-story:visible').click();
  await check('#portfolio/memepatra-system-features', 'Start with one account');
  await current.getByRole('button', { name: 'Copy link' }).click();
  assert.equal(await page.evaluate(() => window.copiedURL), page.url());
  await back.click();
  await check('#portfolio/memepatra-1', 'MemePatra');
  await page.goForward();
  await check('#portfolio/memepatra-system-features', 'Start with one account');

  // Reading changes the address without accumulating stops for every paragraph.
  const historyLength = await page.evaluate(() => history.length);
  await current.locator('#memepatra-examples').evaluate(el => el.scrollIntoView({ block: 'center' }));
  await check('#portfolio/memepatra-examples', 'Take the map into a brief');
  assert.equal(await page.evaluate(() => history.length), historyLength);
  await path.getByRole('link', { name: 'Portfolio' }).click();
  await check('#portfolio', 'Portfolio');
  await back.click();
  await check('#portfolio/memepatra-examples', 'Take the map into a brief');
  await current.locator('#memepatra-examples.active-beat').waitFor();

  assert.equal(await menu('writing').count(), 0);
  await page.locator('#start-toggle').click();
  await page.locator('#start-menu [data-open="writing"]').click();
  await check('#writing', 'Writing & talks');
  const article = current.locator('.window-main');
  const link = article.locator('a[href="#work/selected-coursework"]');
  await link.evaluate(el => el.scrollIntoView({ block: 'center' }));
  const offset = await article.evaluate(el => el.scrollTop);
  assert.ok(offset > 0);
  await link.click();
  await check('#work/selected-coursework', 'Coursework');
  await back.click();
  await check('#writing', 'Writing & talks');
  assert.equal(await article.evaluate(el => el.scrollTop), offset);
  await page.goForward();
  await check('#work/selected-coursework', 'Coursework');
  await page.goBack();
  await check('#writing', 'Writing & talks');
  assert.equal(await article.evaluate(el => el.scrollTop), offset);

  assert.equal(await menu('journey').count(), 0);
  await page.locator('#start-toggle').click();
  await page.locator('#start-menu [data-open="journey"]').click();
  await check('#journey', 'Journey');
  if (width > 700) await current.locator('[data-stop="research"]').click();
  else await current.getByRole('combobox').selectOption('research');
  await check('#journey/research', 'Research');
  await menu('contact').click();
  await check('#contact', 'Contact');
  await current.locator('article [data-open="cv"]').click();
  await check('#cv', 'CV');
  await back.click();
  await check('#contact', 'Contact');
  await back.click();
  await check('#journey/research', 'Research');
  await back.click();
  await check('#journey', 'Journey');

  // A new visit at a shared address must stay on the site, even after reload.
  await page.goto('about:blank');
  await page.goto(base + '#portfolio/memepatra-3');
  await page.reload();
  await check('#portfolio/memepatra-system-features', 'Start with one account');
  await back.click();
  await check('#portfolio/memepatra-1', 'MemePatra');
  await back.click();
  await check('#portfolio', 'Portfolio');
  await back.click();
  await check('', 'About Me');
  assert.ok(await back.isDisabled());
  if (width > 700) {
    await current.locator('[data-action="minimise"]').click();
    await page.locator('#taskbar [data-back]').click();
    await check('', 'About Me');
    await page.goForward();
    assert.equal(new URL(page.url()).hash, '#desktop');
    assert.equal(await current.count(), 0);
    await page.locator('[data-task="about"]').click();
    await check('', 'About Me');
  }
  await current.locator('[data-action="close"]').click();
  await page.locator('#taskbar [data-back]').click();
  await check('', 'About Me');
  assert.deepEqual(errors, []);
  await page.close();
  console.log('Navigation passed at ' + width + 'px.');
}

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH });
  try {
    for (const width of [1440, 390, 320]) await checkNavigation(browser, width);
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
