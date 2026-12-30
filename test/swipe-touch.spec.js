// The swiped row under a real finger, one that the browser sees as well: it
// scrolls the page along, pans it while it is zoomed in, and takes the gesture
// away where it wants to. Only Chromium lets a test touch the screen like
// that, so playwright.config.js keeps this file from the other two. On an
// iPhone or in its simulator it takes a hand.
import { expect, test as base } from '@playwright/test';

base.use({ hasTouch: true, isMobile: true });

const test = base.extend({
  /** A finger on swipe.html: from a row along a way of [dx, dy], and off the screen unless it holds. */
  finger: async ({ page }, use) => {
    await page.goto('/test/swipe.html');
    await page.evaluate(() => rests('list-0'));
    const screen = await page.context().newCDPSession(page);
    const send = (type, touchPoints) => screen.send('Input.dispatchTouchEvent', { type, touchPoints });
    await use({
      screen,
      lift: () => send('touchEnd', []),
      async swipe(selector, ways, { at = 0.5, holds = false } = {}) {
        const box = await page.locator(selector).boundingBox();
        let [x, y] = [box.x + box.width * at, box.y + box.height / 2];
        await send('touchStart', [{ x, y }]);
        for (const [dx, dy] of ways) {
          for (let i = 0; i < 12; i += 1) {
            x += dx / 12;
            y += dy / 12;
            await send('touchMove', [{ x, y }]);
            await page.waitForTimeout(10);
          }
        }
        if (!holds) await send('touchEnd', []);
      },
    });
  },
});

const said = page => page.evaluate(() => said());
const scrolled = page => page.evaluate(() => scrollY);

test('along: the page scrolls, and nothing is swiped', async ({ page, finger }) => {
  await finger.swipe('#list-3', [[4, -200]]);
  await expect.poll(() => scrolled(page)).toBeGreaterThan(120);
  expect(await said(page)).toEqual([]);
});

test('aslant, more along than sideways: it scrolls as well', async ({ page, finger }) => {
  await finger.swipe('#list-3', [[60, -110]]);
  await expect.poll(() => scrolled(page)).toBeGreaterThan(40);
  expect(await said(page)).toEqual([]);
});

test('once sideways, it stays a swipe, wherever the finger goes', async ({ page, finger }) => {
  await finger.swipe('#list-3', [[60, 0], [0, -200]], { holds: true });
  expect(await page.evaluate(() => [scrollY, look('list-3').active])).toEqual([0, true]);
});

test('a swipe: both events and no click', async ({ page, finger }) => {
  await finger.swipe('#list-1', [[150, 0]]);
  await page.evaluate(() => hears('glk-swiped'));
  expect(await said(page)).toEqual(['glk-swipe list-1 start archive', 'glk-swiped list-1 start archive']);
});

test('a tap: one click', async ({ page, finger }) => {
  await finger.swipe('#list-2', []);
  await page.evaluate(() => hears('click'));
  expect((await said(page)).filter(line => line.startsWith('click'))).toEqual(['click list-2']);
});

test('what scrolls sideways within the row goes on scrolling', async ({ page, finger }) => {
  await page.evaluate(() => {
    $('row-1').lastElementChild.insertAdjacentHTML('beforeend', `<span id="strip" style="display:flex;gap:8px;width:200px;overflow-x:auto">${'<i style="flex:none;width:120px;height:30px">chip</i>'.repeat(5)}</span>`);
    $('strip').scrollIntoView({ block: 'center' });
  });
  await finger.swipe('#strip', [[-120, 0]]);
  await expect.poll(() => page.evaluate(() => $('strip').scrollLeft)).toBeGreaterThan(60);
  expect(await said(page)).toEqual([]);
});

test('zoomed in, the finger pans the page and swipes nothing; back at its size, it swipes', async ({ page, finger }) => {
  const seen = () => page.evaluate(() => ({ left: visualViewport.pageLeft, free: getComputedStyle(part('list-1', '__row').parentElement).touchAction }));
  await finger.screen.send('Emulation.setPageScaleFactor', { pageScaleFactor: 2 });
  await expect.poll(async () => (await seen()).free).toBe('auto');
  const before = await seen();
  await finger.swipe('#list-1', [[-60, 0]], { at: 0.4 });
  await expect.poll(async () => (await seen()).left).toBeGreaterThan(before.left + 10);
  expect(await said(page)).toEqual([]);
  await finger.screen.send('Emulation.setPageScaleFactor', { pageScaleFactor: 1 });
  await expect.poll(async () => (await seen()).free).toBe('pan-y pinch-zoom');
});

test('a long press opens the menu, which stays when the finger lifts', async ({ page, finger }) => {
  await page.evaluate(() => { $('list').actions = 'menu'; });
  await finger.swipe('#list-1', [], { holds: true });
  await page.evaluate(() => until(() => menuOf('list-1')?.open));
  await finger.lift();
  await page.waitForTimeout(150);
  expect(await page.evaluate(() => [menuOf('list-1')?.open, said()])).toEqual([true, []]);
});

test('a card half out of the picture does not make the page wider', async ({ page, finger }) => {
  await finger.swipe('#card-1', [[200, 0]], { at: 0.2, holds: true });
  expect(await page.evaluate(() => [document.scrollingElement.scrollWidth, document.scrollingElement.scrollLeft, look('card-1').active])).toEqual([393, 0, true]);
});
