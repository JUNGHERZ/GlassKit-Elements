// <glk-swipe>, <glk-swipe-action> and the swiped rows of a <glk-list> (#134),
// in Chromium, WebKit and Firefox. The finger is made of pointer events, which
// is the same everywhere; mouse and keyboard are real ones. What a real finger
// does with the browser's own scrolling and zooming is in swipe-touch.spec.js.
import { expect, test as base } from '@playwright/test';

const test = base.extend({
  /** swipe.html, ready to be used. Whatever the page complains about fails the test. */
  page: async ({ page }, use) => {
    const complaints = [];
    page.on('pageerror', error => complaints.push(error.message));
    page.on('console', message => { if (['error', 'warning'].includes(message.type())) complaints.push(message.text()); });
    await page.goto('/test/swipe.html');
    await page.evaluate(() => rests('list-0'));
    await use(page);
    expect(complaints).toEqual([]);
  },
});

test.describe('the gesture', () => {
  test('past the threshold: glk-swipe on letting go, glk-swiped once the place has closed', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      touch('list-1').move(150).lift();
      const first = said();
      await hears('glk-swiped');
      return { first, height: $('list-1').offsetHeight, then: said() };
    });
    expect(seen).toEqual({ first: ['glk-swipe list-1 start archive'], height: 0, then: ['glk-swiped list-1 start archive'] });
  });

  test('a row that the page leaves there comes back into view', async ({ page }) => {
    const [before, after] = await page.evaluate(async () => {
      const height = $('list-1').offsetHeight;
      touch('list-1').move(150).lift();
      await hears('glk-swiped');
      await rests('list-1');
      return [height, look('list-1')];
    });
    expect(after).toEqual({ x: 0, height: before, active: false, field: null });
  });

  test('the other way does the other action', async ({ page }) => {
    const heard = await page.evaluate(async () => { touch('list-2').move(-150).lift(); await hears('glk-swiped'); return said(); });
    expect(heard).toEqual(['glk-swipe list-2 end delete', 'glk-swiped list-2 end delete']);
  });

  test('before the threshold: tinted glass, counted from where it was decided, and nothing happens', async ({ page }) => {
    const [on, after, heard] = await page.evaluate(async () => {
      const finger = touch('list-3').move(100);
      const on = look('list-3');
      finger.lift();
      await rests('list-3');
      return [on, look('list-3'), said()];
    });
    expect(on).toMatchObject({ x: 90, active: true, field: { side: 'start', tone: 'success', ready: false } });
    expect(after).toMatchObject({ x: 0, active: false, field: null });
    expect(heard).toEqual([]);
  });

  test('from the threshold on the full colour, and going back takes it away', async ({ page }) => {
    const [past, back, heard] = await page.evaluate(async () => {
      const finger = touch('list-3').move(130);
      const past = look('list-3').field.ready;
      finger.move(-50, 0, 1);
      const back = look('list-3').field.ready;
      finger.lift();
      await rests('list-3');
      return [past, back, said()];
    });
    expect([past, back, heard]).toEqual([true, false, []]);
  });

  test('it counts from 30 % of the width on, 84px at least and 132px at most', async ({ page }) => {
    const counted = await page.evaluate(async () => {
      const out = [];
      for (const [width, reach] of [[200, 84], [361, 108.3], [700, 132]]) {
        $('rows').style.width = `${width}px`;
        for (const way of [reach - 1, reach]) {
          const finger = touch('row-1', { at: 0.2 }).move(10, 0, 1).move(way, 0, 1);
          out.push([width, way, look('row-1').field.ready]);
          finger.lift('pointercancel');
          await rests('row-1');
        }
      }
      return out;
    });
    expect(counted).toEqual([[200, 83, false], [200, 84, true], [361, 107.3, false], [361, 108.3, true], [700, 131, false], [700, 132, true]]);
  });

  test('the word shows once it fits', async ({ page }) => {
    const [narrow, wide] = await page.evaluate(async () => {
      const finger = touch('list-3').move(60);
      const narrow = look('list-3').field;
      finger.move(60, 0, 1);
      await until(() => look('list-3').field.word > 0.9);
      return [narrow, look('list-3').field];
    });
    expect(narrow).toMatchObject({ wide: false, word: 0 });
    expect(wide.wide).toBe(true);
    expect(wide.word).toBeGreaterThan(0.9);
  });

  test('from one side to the other in one movement', async ({ page }) => {
    const field = await page.evaluate(() => { touch('list-3').move(80).move(-200); return look('list-3').field; });
    expect(field).toMatchObject({ side: 'end', tone: 'error', label: 'Delete' });
  });

  test('more along than sideways is no swipe', async ({ page }) => {
    const seen = await page.evaluate(() => {
      const steep = touch('list-3').move(6, 80);
      const first = look('list-3').active;
      steep.lift();
      touch('list-3').move(40, 40.5);
      return [first, look('list-3').active, said()];
    });
    expect(seen).toEqual([false, false, []]);
  });

  test('a card slides past its edge and gives the page no scroll range', async ({ page }) => {
    const seen = await page.evaluate(() => {
      const width = () => document.scrollingElement.scrollWidth;
      const before = width();
      touch('card-1', { at: 0.1 }).move(340);
      return { grown: width() - before, outside: part('card-1', '__row').getBoundingClientRect().right > innerWidth };
    });
    expect(seen).toEqual({ grown: 0, outside: true });
  });

  test('caught on its way back, the row goes on from there', async ({ page }) => {
    const [at, x, heard] = await page.evaluate(async () => {
      const now = () => parseFloat(getComputedStyle(part('list-1', '__row')).translate);
      touch('list-1').move(100).lift();
      await until(() => now() < 75);
      const at = now();
      const finger = touch('list-1').move(12, 0, 12);
      const { x } = look('list-1');
      finger.lift();
      await rests('list-1');
      return [at, x, said()];
    });
    expect(at).toBeGreaterThan(2);
    expect(x).toBeGreaterThan(2);
    expect(x).toBeLessThan(at + 6);
    expect(heard).toEqual([]);
  });

  test('mirrored from right to left', async ({ page }) => {
    const [field, gap, heard] = await page.evaluate(async () => {
      document.documentElement.dir = 'rtl';
      const finger = touch('list-1').move(-150);
      const { field } = look('list-1');
      const gap = $('list-1').getBoundingClientRect().right - part('list-1', '__action').getBoundingClientRect().right;
      finger.lift();
      await hears('glk-swiped');
      return [field, Math.round(gap), said()];
    });
    expect(field).toMatchObject({ side: 'start', label: 'Archive' });
    expect(gap).toBe(8);
    expect(heard).toEqual(['glk-swipe list-1 start archive', 'glk-swiped list-1 start archive']);
  });
});

test.describe('whose finger it is', () => {
  test('the first 24px at the edge of the screen are the way back of the browser', async ({ page }) => {
    const active = await page.evaluate(async () => {
      const out = [];
      for (const [x, way] of [[20, 150], [innerWidth - 20, -150], [26, 150]]) {
        const finger = touch('list-1', { x }).move(way);
        out.push(look('list-1').active);
        finger.lift('pointercancel');
        await rests('list-1');
      }
      return out;
    });
    expect(active).toEqual([false, false, true]);
  });

  test('taken away by the browser, the row goes back and nothing happens', async ({ page }) => {
    const seen = await page.evaluate(async () => { touch('list-1').move(150).lift('pointercancel'); await rests('list-1'); return [look('list-1').x, said()]; });
    expect(seen).toEqual([0, []]);
  });

  test('a second finger does not count', async ({ page }) => {
    const [before, after] = await page.evaluate(() => {
      touch('list-1').move(60);
      const before = look('list-1').x;
      touch('list-1', { pointerId: 8, isPrimary: false }).move(-200).lift();
      return [before, look('list-1').x];
    });
    expect(after).toBe(before);
  });

  test('letting go clicks nothing, the next click does', async ({ page }) => {
    const [first, second] = await page.evaluate(async () => {
      const finger = touch('list-1').move(60);
      finger.lift();
      finger.el.click();
      const first = said();
      await rests('list-1');
      touch('list-1').lift();
      finger.el.click();
      return [first, said()];
    });
    expect(first).toEqual([]);
    expect(second).toContain('click list-1');
  });

  test('a slider and a text field in the row keep the finger, a checkbox does not', async ({ page }) => {
    const active = await page.evaluate(async () => {
      $('row-2').lastElementChild.insertAdjacentHTML('beforeend', '<input type="range"><textarea></textarea><input type="checkbox">');
      const out = {};
      for (const on of $('row-2').querySelectorAll('input, textarea')) {
        const finger = touch('row-2', { on, x: on.getBoundingClientRect().left + 5 }).move(60);
        out[on.type] = look('row-2').active;
        finger.lift();
        await rests('row-2');
      }
      return out;
    });
    expect(active).toEqual({ range: false, textarea: false, checkbox: true });
  });

  test('a part of the row that takes the pointer itself keeps it', async ({ page }) => {
    const active = await page.evaluate(() => {
      $('row-3').lastElementChild.addEventListener('pointerdown', e => e.preventDefault());
      touch('row-3').move(60);
      return look('row-3').active;
    });
    expect(active).toBe(false);
  });
});

test.describe('the actions', () => {
  test('cancelled, the row springs back and glk-swiped stays away', async ({ page }) => {
    const [heard, height] = await page.evaluate(async () => {
      $('list-1').addEventListener('glk-swipe', e => e.preventDefault());
      touch('list-1').move(150).lift();
      await rests('list-1');
      await sleep(500);
      return [said(), look('list-1').height];
    });
    expect(heard).toEqual(['glk-swipe list-1 start archive']);
    expect(height).toBeGreaterThan(60);
  });

  test('stays: both events at once, and the row keeps its place', async ({ page }) => {
    const [heard, lost] = await page.evaluate(async () => {
      const height = $('list-1').offsetHeight;
      $('list-1').querySelector('[slot=start]').stays = true;
      touch('list-1').move(150).lift();
      const heard = said();
      let least = height;
      for (let i = 0; i < 20; i += 1) { least = Math.min(least, $('list-1').offsetHeight); await sleep(20); }
      return [heard, height - least];
    });
    expect(heard).toEqual(['glk-swipe list-1 start archive', 'glk-swiped list-1 start archive']);
    expect(lost).toBe(0);
  });

  test('a side without an action gives way by 18px at most', async ({ page }) => {
    const row = await page.evaluate(() => { $('list-1').querySelector('[slot=end]').remove(); touch('list-1').move(-200); return look('list-1'); });
    expect(row).toMatchObject({ x: -18, field: null });
  });

  test('disabled, on both actions or on the element: nothing is swiped, and the finger is free', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const free = id => getComputedStyle(part(id, '__row').parentElement).touchAction;
      const out = { on: [free('list-2'), free('row-1')] };
      for (const action of $('list-2').querySelectorAll('glk-swipe-action')) action.disabled = true;
      $('row-1').disabled = true;
      await sleep(20);
      out.off = ['list-2', 'row-1'].map(id => getComputedStyle($(id).shadowRoot.querySelector('[class*="__row"], .glass-list__item').parentElement).touchAction);
      touch('list-2').move(150).lift();
      touch('row-1').move(150).lift();
      out.heard = said();
      return out;
    });
    expect(seen).toEqual({ on: ['pan-y pinch-zoom', 'pan-y pinch-zoom'], off: ['auto', 'auto'], heard: [] });
  });

  test('label, tone, icon and value may change, and count from the next swipe on', async ({ page }) => {
    const [field, icon, heard] = await page.evaluate(() => {
      const action = $('list-1').querySelector('[slot=start]');
      Object.assign(action, { label: 'Mark as unread', tone: 'info', value: 'unread', innerHTML: '<svg viewBox="0 0 24 24"><path d="M4 4h16v16H4z"/></svg>' });
      const finger = touch('list-1').move(150);
      const seen = [look('list-1').field, action.firstElementChild.getBoundingClientRect().width];
      finger.lift();
      return [...seen, said()];
    });
    expect(field).toMatchObject({ label: 'Mark as unread', tone: 'info' });
    expect(icon).toBeGreaterThan(16);
    expect(heard).toEqual(['glk-swipe list-1 start unread']);
  });

  test('they may come later and go again', async ({ page }) => {
    const swipes = await page.evaluate(async () => {
      const row = $('list-4');
      const works = async () => { await sleep(20); const finger = touch('list-4').move(60); const { active } = look('list-4'); finger.lift(); await rests('list-4'); return active; };
      const out = [await works()];
      row.querySelectorAll('glk-swipe-action').forEach(action => action.remove());
      out.push(await works());
      row.insertAdjacentHTML('beforeend', ACTIONS);
      out.push(await works());
      return out;
    });
    expect(swipes).toEqual([true, false, true]);
  });

  test('a render that puts new ones in under the finger does not disturb it', async ({ page }) => {
    const heard = await page.evaluate(async () => {
      const finger = touch('list-1').move(60);
      $('list-1').querySelectorAll('glk-swipe-action').forEach(action => action.remove());
      $('list-1').insertAdjacentHTML('beforeend', ACTIONS);
      await sleep(20);
      finger.move(90).lift();
      return said();
    });
    expect(heard).toEqual(['glk-swipe list-1 start archive']);
  });

  test('tiles are not swiped, and a card has a field of its own shape', async ({ page }) => {
    const places = await page.evaluate(async () => {
      const place = () => $('list-1').shadowRoot.querySelector('.glass-swipe')?.className ?? null;
      const out = [place()];
      for (const look of ['cards', 'grid']) { $('list').setAttribute(look, ''); await sleep(20); out.push(place()); $('list').removeAttribute(look); }
      return out;
    });
    expect(places).toEqual(['glass-swipe glass-swipe--inset', 'glass-swipe', null]);
  });

  test('swipe(side) does what a swipe does', async ({ page }) => {
    const [went, none, heard] = await page.evaluate(async () => {
      const went = $('list-1').swipe('end');
      await hears('glk-swiped');
      return [went, $('list-2').swipe('middle'), said()];
    });
    expect([went, none]).toEqual([true, false]);
    expect(heard).toEqual(['glk-swipe list-1 end delete', 'glk-swiped list-1 end delete']);
  });
});

test.describe('the way out', () => {
  for (const [where, row, around] of [['a list', 'list-2', 'list'], ['cards', 'card-1', 'cards'], ["the page's own rows", 'row-1', 'rows']]) {
    test(`taken out of ${where}, the rows below do not jump`, async ({ page }) => {
      const [closed, after] = await page.evaluate(async ([id, box]) => {
        let closed = 0;
        $(id).addEventListener('glk-swiped', e => { closed = $(box).offsetHeight; e.target.remove(); });
        touch(id).move(150).lift();
        await until(() => closed);
        await sleep(30);
        return [closed, $(box).offsetHeight];
      }, [row, around]);
      expect(Math.abs(closed - after)).toBeLessThanOrEqual(1);
    });
  }

  test('moved to another place in the page meanwhile, the action counts all the same, once', async ({ page }) => {
    const heard = await page.evaluate(async () => {
      touch('list-1').move(150).lift();
      await sleep(120);
      $('list').append($('list-1'));
      await sleep(700);
      return said();
    });
    expect(heard).toEqual(['glk-swipe list-1 start archive', 'glk-swiped list-1 start archive']);
  });

  test('taken out meanwhile, it says nothing more', async ({ page }) => {
    const heard = await page.evaluate(async () => { touch('list-1').move(150).lift(); await sleep(100); $('list-1').remove(); await sleep(700); return said(); });
    expect(heard).toEqual(['glk-swipe list-1 start archive']);
  });

  test('where motion stands still, as in a tab nobody sees, it ends by the clock', async ({ page }) => {
    const heard = await page.evaluate(async () => {
      const animate = Element.prototype.animate;
      Element.prototype.animate = function still(...args) { const motion = animate.apply(this, args); motion.pause(); return motion; };
      touch('list-3').move(150).lift();
      await hears('glk-swiped');
      return said();
    });
    expect(heard).toEqual(['glk-swipe list-3 start archive', 'glk-swiped list-3 start archive']);
  });

  test('with less motion the row follows the finger, and leaves at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const [x, ms] = await page.evaluate(async () => {
      const finger = touch('list-1').move(150);
      const { x } = look('list-1');
      const start = performance.now();
      finger.lift();
      await hears('glk-swiped');
      return [x, performance.now() - start];
    });
    expect(x).toBeGreaterThan(100);
    expect(ms).toBeLessThan(350);
  });

  test('--gl-swipe-duration stretches it', async ({ page }) => {
    const ms = await page.evaluate(async () => {
      document.documentElement.style.setProperty('--gl-swipe-duration', '660ms');
      const start = performance.now();
      touch('list-1').move(150).lift();
      await hears('glk-swiped');
      return performance.now() - start;
    });
    expect(ms).toBeGreaterThan(1000);
  });

  test('hidden keeps the row out until the page brings it back', async ({ page }) => {
    const [away, back] = await page.evaluate(async () => {
      $('list-1').addEventListener('glk-swiped', e => { e.target.hidden = true; });
      touch('list-1').move(150).lift();
      await until(() => $('list-1').hidden);
      await sleep(500);
      const away = look('list-1');
      $('list-1').hidden = false;
      await sleep(20);
      return [away, look('list-1')];
    });
    expect(away).toMatchObject({ height: 0, active: false });
    expect(back).toMatchObject({ x: 0, active: false });
    expect(back.height).toBeGreaterThan(60);
  });

  test('in a sheet: no scroll range, and the sheet stays open', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      document.body.insertAdjacentHTML('beforeend', `<glk-sheet id="sheet"><glk-list><glk-list-item id="inside" title="In a sheet" interactive>${ACTIONS}</glk-list-item></glk-list></glk-sheet>`);
      await sleep(30);
      $('sheet').show();
      await sleep(450);
      const body = $('sheet').shadowRoot.querySelector('.glass-sheet__body');
      const finger = touch('inside').move(150);
      const range = body.scrollWidth - body.clientWidth;
      finger.lift();
      await hears('glk-swiped');
      return [range, said(), $('sheet').open];
    });
    expect(seen).toEqual([0, ['glk-swipe inside start archive', 'glk-swiped inside start archive'], true]);
  });
});

test.describe('the mouse', () => {
  /** Drags from the middle of a row; lets go unless told not to. */
  const drag = async (page, id, dx, { lets = true } = {}) => {
    const row = page.locator(`#${id}`);
    await row.scrollIntoViewIfNeeded();
    const box = await row.boundingBox();
    const [x, y] = [box.x + box.width / 2, box.y + box.height / 2];
    await page.mouse.move(x, y);
    await page.mouse.down();
    await page.mouse.move(x + dx, y, { steps: 10 });
    if (lets) await page.mouse.up();
  };

  test('swipes only where the page says so', async ({ page }) => {
    await drag(page, 'list-0', 150, { lets: false });
    expect(await page.evaluate(() => look('list-0').active)).toBe(false);
  });

  test('mouse on the list holds for its rows, and a short drag clicks nothing', async ({ page }) => {
    await page.evaluate(() => { $('list').mouse = true; });
    await drag(page, 'list-1', 60, { lets: false });
    expect(await page.evaluate(() => look('list-1').active)).toBe(true);
    await page.mouse.up();
    expect(await page.evaluate(async () => { await rests('list-1'); return said(); })).toEqual([]);
  });

  test('the row follows, no text is marked, no link hangs on the pointer', async ({ page }) => {
    await page.evaluate(() => { $('row-1').mouse = true; });
    await drag(page, 'row-1', 150, { lets: false });
    expect(await page.evaluate(() => [look('row-1').x > 100, String(getSelection())])).toEqual([true, '']);
    await page.mouse.up();
    expect(await page.evaluate(async () => { await hears('glk-swiped'); return said(); })).toEqual(['glk-swipe row-1 start archive', 'glk-swiped row-1 start archive']);
  });

  test('a click stays a click', async ({ page }) => {
    await page.evaluate(() => { $('list').mouse = true; });
    await drag(page, 'list-1', 0);
    expect(await page.evaluate(() => said())).toContain('click list-1');
  });

  test('a mouse that left the row before anything was decided does not leave it stuck', async ({ page }) => {
    await page.evaluate(() => { $('list').mouse = true; });
    await drag(page, 'list-1', 0, { lets: false });
    await page.mouse.move(380, 5);
    await page.mouse.up();
    await drag(page, 'list-1', 60, { lets: false });
    expect(await page.evaluate(() => look('list-1').active)).toBe(true);
  });
});

test.describe('actions="menu"', () => {
  test.beforeEach(({ page }) => page.evaluate(() => { $('list').actions = 'menu'; $('row-2').actions = 'menu'; }));

  test('a right click opens the same actions, at the pointer', async ({ page }) => {
    const box = await page.locator('#list-1').boundingBox();
    const at = [box.x + 120, box.y + 30];
    await page.mouse.click(...at, { button: 'right' });
    const menu = await page.evaluate(async () => {
      await until(() => menuOf('list-1')?.open);
      const panel = menuOf('list-1').shadowRoot.querySelector('.glass-menu');
      const { left, top } = panel.getBoundingClientRect();
      return { name: panel.getAttribute('aria-label'), at: [left, top], items: [...menuOf('list-1').querySelectorAll('glk-menu-item')].map(item => [item.label, item.getAttribute('variant')]) };
    });
    expect(menu.name).toBe('Actions');
    expect(menu.items).toEqual([['Archive', null], ['Delete', 'danger']]);
    expect(Math.abs(menu.at[0] - at[0])).toBeLessThan(5);
    expect(Math.abs(menu.at[1] - at[1])).toBeLessThan(12);
  });

  test('chosen by keyboard: the same events, and the row goes', async ({ page }) => {
    await page.locator('#list-1').click({ button: 'right' });
    await page.evaluate(() => until(() => menuOf('list-1')?.open));
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    expect(await page.evaluate(async () => { await hears('glk-swiped'); return said(); })).toEqual(['glk-swipe list-1 end delete', 'glk-swiped list-1 end delete']);
  });

  test('from the keyboard the first action has the focus, and Escape gives it back to the row', async ({ page }) => {
    // The context menu key sends the event only where the system has such a key.
    await page.evaluate(() => {
      const row = $('list-2').shadowRoot.querySelector('li');
      row.focus();
      row.dispatchEvent(new KeyboardEvent('keydown', { key: 'ContextMenu', bubbles: true, composed: true }));
      row.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, composed: true, cancelable: true }));
    });
    const focus = () => page.evaluate(async () => { await sleep(80); const at = $('list-2').shadowRoot.activeElement; return at?.label ?? at?.localName; });
    expect(await focus()).toBe('Archive');
    await page.keyboard.press('Escape');
    expect(await focus()).toBe('li');
    expect(await page.evaluate(() => [menuOf('list-2').open, said()])).toEqual([false, []]);
  });

  test('taken out through the menu, the row hands the focus to the next one', async ({ page }) => {
    await page.evaluate(() => {
      document.addEventListener('glk-swiped', e => e.target.remove());
      const row = $('list-2').shadowRoot.querySelector('li');
      row.focus();
      row.dispatchEvent(new KeyboardEvent('keydown', { key: 'ContextMenu', bubbles: true, composed: true }));
      row.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, composed: true, cancelable: true }));
    });
    await page.keyboard.press('End');
    await page.keyboard.press('Enter');
    expect(await page.evaluate(async () => { await until(() => !$('list-2')); await sleep(80); return document.activeElement.id; })).toBe('list-3');
  });

  test('a finger that rests opens it, and letting go clicks nothing', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const finger = touch('list-3');
      await sleep(650);
      const opened = menuOf('list-3')?.open;
      finger.lift();
      finger.el.click();
      await sleep(50);
      return [opened, menuOf('list-3').open, said()];
    });
    expect(seen).toEqual([true, true, []]);
  });

  test('a finger that scrolls opens nothing', async ({ page }) => {
    const menu = await page.evaluate(async () => { const finger = touch('list-3'); await sleep(200); finger.move(0, 30); await sleep(500); return menuOf('list-3'); });
    expect(menu).toBeNull();
  });

  test('without it the browser keeps its own menu', async ({ page }) => {
    const taken = await page.evaluate(() => {
      const event = new MouseEvent('contextmenu', { bubbles: true, composed: true, cancelable: true, clientX: 100, clientY: 100 });
      part('card-1', '__row').dispatchEvent(event);
      return event.defaultPrevented;
    });
    expect(taken).toBe(false);
  });

  test('<glk-swipe>: an action that stays, and no click on the row', async ({ page }) => {
    const heard = await page.evaluate(async () => {
      $('row-2').querySelector('[slot=start]').stays = true;
      $('row-2').querySelector('a').dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, composed: true, cancelable: true, clientX: 60, clientY: 60 }));
      await sleep(50);
      menuOf('row-2').querySelector('glk-menu-item').click();
      await sleep(50);
      return said();
    });
    expect(heard).toEqual(['glk-swipe row-2 start archive', 'glk-swiped row-2 start archive']);
  });
});

test.describe('in a sortable list', () => {
  test.beforeEach(({ page }) => page.evaluate(() => Object.assign($('list'), { sortable: true, actions: 'menu', mouse: true })));

  test('a swipe swipes', async ({ page }) => {
    const heard = await page.evaluate(async () => { touch('list-1').move(150).lift(); await hears('glk-swiped'); return said(); });
    expect(heard).toEqual(['glk-swipe list-1 start archive', 'glk-swiped list-1 start archive']);
  });

  test('a finger that rests lifts the row, without a menu and without a swipe', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const finger = touch('list-2');
      await sleep(560);
      const heard = said();
      finger.move(84, 4);
      return [heard, look('list-2').active, menuOf('list-2')];
    });
    expect(seen).toEqual([['glk-sort-start list-2'], false, null]);
  });

  test('the mouse drags the row to another place', async ({ page }) => {
    const box = await page.locator('#list-3').boundingBox();
    await page.mouse.move(box.x + 150, box.y + 30);
    await page.mouse.down();
    await page.mouse.move(box.x + 210, box.y + 38, { steps: 8 });
    expect(await page.evaluate(() => [look('list-3').active, said()])).toEqual([false, ['glk-sort-start list-3']]);
  });
});
