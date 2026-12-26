const { chromium } = require('playwright');
const { mkdirSync } = require('node:fs');
const assert = require('node:assert/strict');

const site = 'https://bluezadar.com';
const settle = ms => new Promise(resolve => setTimeout(resolve, ms));

async function review() {
  const browser = await chromium.launch();
  mkdirSync('captures', { recursive: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, locale: 'en-GB' });
    const button = name => page.getByRole('button', { name });
    const capture = name => page.screenshot({ path: 'captures/' + name + '.png' });
    page.setDefaultTimeout(30000);
    await page.route('**/*', route => {
      const req = route.request();
      const url = new URL(req.url());
      if (req.method() !== 'GET' || (req.isNavigationRequest() && url.origin !== site)) {
        return route.abort();
      }
      return route.continue();
    });

    await page.goto(site + '/en', { waitUntil: 'domcontentloaded' });
    const month = button(/choose month of stay/i);
    await month.waitFor();
    const reject = button(/reject all/i);
    try {
      await reject.waitFor({ timeout: 5000 });
    } catch (error) {
      if (error.name !== 'TimeoutError') throw error;
    }
    if (await reject.isVisible()) await reject.click();
    await settle(3400);
    await capture('home');
    await month.click();
    if (await button(/^July \d{4}$/).isDisabled()) await button('Next year').click();
    await settle(400);
    await capture('month');
    await button(/^July \d{4}$/).click();
    await settle(450);
    await capture('july');

    // This homepage control opens search. Stay outside checkout.
    await button(/book trip now/i).click();
    await page.waitForURL(url => url.origin === site && url.pathname === "/en/offer-search", {waitUntil:"commit",timeout:35000});
    const filters = new URL(page.url()).searchParams;
    assert.equal(filters.get('month'), '7');
    assert.equal(filters.get('guestRange'), '1-2');
    await page.getByText('July', { exact: true }).first().waitFor();
    await settle(3200);
    const text = (await page.locator('body').innerText()).replace(/\s+/g,' ');
    assert.match(text, /active filters:? july 1-2 guests/i);
    console.log(page.url(), text.match(/\d+ offers active filters:? july 1-2 guests/i)?.[0]);
    await capture('search');

    // Check an actual gallery link. Do not rely on a fixed position in the catalogue.
    await page.goto(site + '/pl/galeria', { waitUntil: 'domcontentloaded' });
    const tour = page.locator('a[href^="/pl/oferta/"]').filter({visible:true, hasText:/zwiedzanie zadaru/i}).first();
    await tour.scrollIntoViewIfNeeded();
    await settle(2000);
    await tour.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    // The gallery rotates. Wait for the intended card to be on top.
    await tour.hover({timeout:45000});
    await settle(320);
    await capture('gallery');
    const destination = new URL(await tour.getAttribute('href'), site);
    assert.equal(destination.origin, site);
    assert.match(destination.pathname, /^\/pl\/oferta\/zwiedzanie-zadaru-/);
    await tour.click();
    await page.waitForURL(url => url.pathname === destination.pathname, {waitUntil:"commit",timeout:35000});
    const title = /zwiedzanie zadaru z licencjonowaną przewodniczką/i;
    await page.getByText(title).first().waitFor({state:'attached'});
    assert.match((await page.locator('body').innerText()).replace(/\s+/g,' '), title);
    await settle(3200);
    console.log(page.url());
    await capture('tour');
  } finally {
    await browser.close();
  }
}

review().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
