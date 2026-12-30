// Views that change with motion, a menu at a point and what a finger feels
// (#135), in Chromium, WebKit and Firefox. The page is an app of a list and a
// detail, views.html.
import { expect, test as base } from '@playwright/test';

const test = base.extend({
  /** views.html, ready to be used. Whatever the page complains about fails the test. */
  page: async ({ page }, use) => {
    const complaints = [];
    page.on('pageerror', error => complaints.push(error.message));
    // Firefox warns when a test asks for the layout of a frame that still loads.
    page.on('console', message => { if (['error', 'warning'].includes(message.type()) && !message.text().includes('Layout was forced')) complaints.push(message.text()); });
    await page.goto('/test/views.html');
    await page.evaluate(() => until(() => rowOf(4).offsetHeight > 40));
    await use(page);
    expect(complaints).toEqual([]);
  },
});

test.describe('transition()', () => {
  test('a row grows into the view, its avatar and its title travel along, and nothing stays behind', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const done = open(2);
      const kind = root.dataset.glassView;
      const parts = await takesPart();
      await done;
      await sleep(80);
      return { kind, parts, heading: heading(), leftovers: leftovers() };
    });
    expect(seen).toEqual({ kind: 'open', parts: ['glass-view', 'glass-view-card', 'glass-view-avatar', 'glass-view-title'], heading: 'Build report', leftovers: [] });
  });

  test('the title grows by its letters, from the size in the row to the size of the heading, and back', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const size = el => parseFloat(getComputedStyle(el).fontSize), scale = () => Number(root.style.getPropertyValue('--gl-view-title-scale'));
      const small = size(rowOf(2).shadowRoot.querySelector('[part~="title"]'));
      const done = open(2);
      await takesPart();
      const large = size(area.querySelector('h1')), there = scale(), moving = document.getAnimations().map(({ animationName }) => animationName).filter(name => name?.startsWith('glass-view-title-')).sort();
      await done;
      const back = close(2);
      await takesPart();
      const home = scale();
      await back;
      await sleep(80);
      return { there: Math.abs(there - large / small) < 0.01, home: Math.abs(home - small / large) < 0.01, larger: large > small, moving, leftovers: leftovers() };
    });
    expect(seen).toEqual({ there: true, home: true, larger: true, moving: ['glass-view-title-comes', 'glass-view-title-goes'], leftovers: [] });
  });

  test('and folds back into the same row', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      showDetail(2);
      const done = close(2);
      const parts = await takesPart();
      await done;
      await sleep(80);
      return { parts, heading: heading(), leftovers: leftovers() };
    });
    expect(seen).toEqual({ parts: ['glass-view', 'glass-view-card', 'glass-view-avatar', 'glass-view-title'], heading: 'Inbox', leftovers: [] });
  });

  test('the title it goes by is the one in sight, not the first of a list that is hidden beside it', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      // As on a phone: the list stays in the page while the letter is open.
      area.innerHTML = '<ul><li id="own-row" style="font-size:16px"><span data-glk-part="title">Anna Berg</span></li></ul><article hidden><h1 data-glk-part="title" style="font-size:32px">Anna Berg</h1></article>';
      const [list, letter] = area.children, scale = () => Number(root.style.getPropertyValue('--gl-view-title-scale'));
      const show = open => { list.hidden = open; letter.hidden = !open; };
      const done = transition('open', () => show(true), { area, card: $('own-row'), then: () => area });
      await takesPart();
      const there = scale();
      await done;
      const back = transition('close', () => show(false), { area, card: area, then: () => $('own-row') });
      await takesPart();
      const home = scale();
      await back;
      await sleep(80);
      return { there, home, leftovers: leftovers() };
    });
    expect(seen).toEqual({ there: 2, home: 0.5, leftovers: [] });
  });

  for (const kind of ['rise', 'forward', 'back']) {
    test(`${kind}: only the area takes part, not the page`, async ({ page }) => {
      const seen = await page.evaluate(async kind => {
        const done = transition(kind, () => showDetail(1), { area });
        const parts = await takesPart();
        await done;
        await sleep(80);
        return { parts, heading: heading(), leftovers: leftovers() };
      }, kind);
      expect(seen).toEqual({ parts: ['glass-view'], heading: 'Invoice 2024-12', leftovers: [] });
    });
  }

  test('without an area it takes .glass-view, and without either it only changes the page', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      await transition('rise', () => showDetail(1));
      const without = runs.length;
      area.className = 'glass-view';
      const done = transition('rise', () => showDetail(3));
      const parts = await takesPart();
      await done;
      return { without, parts, heading: heading() };
    });
    expect(seen).toEqual({ without: 0, parts: ['glass-view'], heading: 'Travel plans' });
  });

  test('the area wears the ground of the page for its picture, and takes it off again', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const look = () => getComputedStyle(area).backgroundImage.split('-gradient(').length - 1;
      const before = look();
      let old = null;
      const done = transition('rise', () => { old = look(); showDetail(1); }, { area });
      await runs[0].ready;
      const meanwhile = look();
      await done;
      return { before, old, meanwhile, after: look() };
    });
    // Four gradients of .glass-bg, two streaks of light and a warm glow.
    expect(seen).toEqual({ before: 0, old: 7, meanwhile: 7, after: 0 });
  });

  test('a photo as well, where it lies on the page: of .glass-bg, or of a layer of its own', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const app = $('app'), PHOTO = 'url("data:image/gif;base64,R0lGODlhAQABAAAAACw=") center / cover no-repeat';
      const worn = async () => {
        let has = null;
        await transition('rise', () => {
          const look = getComputedStyle(area, '::before');
          has = { kind: area.dataset.glassViewGround ?? '', left: look.left, width: look.width, photo: look.backgroundImage.startsWith('url("data:'), size: look.backgroundSize };
        }, { area });
        return has;
      };
      app.style.transition = 'none';
      area.style.margin = '0 0 0 40px';
      // Without the streaks and the glow of .glass-bg, which a page with a photo has no use for.
      document.head.insertAdjacentHTML('beforeend', '<style>#app::before, #app::after { content: none; }</style>');
      app.style.background = PHOTO;
      const own = await worn();
      app.style.background = 'none';
      document.body.insertAdjacentHTML('afterbegin', `<div class="glass-ground" style="position: fixed; inset: 0; z-index: -1"></div>`);
      document.querySelector('.glass-ground').style.background = PHOTO;
      app.classList.remove('glass-bg');
      const layer = await worn();
      app.classList.add('glass-card');
      const pane = await worn();
      const kept = area.getAttribute('style');
      return { own, layer, pane: pane.kind, kept, app: app.offsetWidth, window: innerWidth };
    });
    const photo = { kind: 'under', left: '-40px', photo: true, size: 'cover' };
    expect(seen).toMatchObject({ own: { ...photo, width: `${seen.app}px` }, layer: { ...photo, width: `${seen.window}px` }, pane: '', kept: 'margin: 0px 0px 0px 40px;' });
  });

  test('a row out of sight stays where it is', async ({ page }) => {
    const parts = await page.evaluate(async () => {
      const done = transition('open', () => showDetail(1), { area, card: Object.assign(rowOf(1), { hidden: true }), then: () => null });
      const parts = await takesPart();
      await done;
      return parts;
    });
    expect(parts).toEqual(['glass-view']);
  });

  test('resize: a sidebar folds, and the content takes the room', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const layout = showLayout(), parts = [...layout.children];
      const width = () => Math.round(parseFloat(getComputedStyle(root, '::view-transition-group(glass-view-part-1)').width));
      const done = transition('resize', () => { layout.classList.add('is-folded'); }, { parts });
      const names = await takesPart();
      const first = width();
      await done;
      await sleep(80);
      return { names, first, after: parts[0].offsetWidth, leftovers: leftovers() };
    });
    expect(seen).toEqual({ names: ['glass-view-part-1', 'glass-view-part-2'], first: 140, after: 60, leftovers: [] });
  });

  test('resize: a pane comes from its side and goes back there, glass all the while', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const layout = showLayout(), aside = layout.lastChild;
      const glass = () => getComputedStyle(aside).backdropFilter;
      const run = async hidden => {
        const done = transition('resize', () => { aside.hidden = hidden; }, { parts: () => [...layout.children] });
        const names = await takesPart();
        const meanwhile = { names, from: root.style.getPropertyValue('--gl-view-from-x'), kind: aside.dataset.glassViewGround ?? '' };
        await done;
        await sleep(80);
        return meanwhile;
      };
      const comes = await run(false);
      const shown = glass();
      const goes = await run(true);
      return { comes, goes, glass: shown.startsWith('blur('), leftovers: leftovers() };
    });
    const names = ['glass-view-part-1', 'glass-view-part-2', 'glass-view-part-3'];
    expect(seen).toEqual({ comes: { names, from: '1', kind: 'glass' }, goes: { names, from: '1', kind: '' }, glass: true, leftovers: [] });
  });

  test('resize: the two pictures of a part blend, and neither stays as it was', async ({ page }) => {
    // The browser adds the two up. One that stayed made every part twice as bright on its way.
    const seen = await page.evaluate(async () => {
      const layout = showLayout();
      const done = transition('resize', () => { layout.classList.add('is-folded'); }, { parts: [...layout.children] });
      const names = await takesPart();
      const atTheEnd = pseudo => {
        const mine = document.getAnimations().filter(({ effect }) => effect.pseudoElement === pseudo);
        for (const animation of mine) { animation.pause(); animation.currentTime = animation.effect.getComputedTiming().endTime; }
        return getComputedStyle(root, pseudo).opacity;
      };
      const ends = names.map(name => [name, atTheEnd(`::view-transition-old(${name})`), atTheEnd(`::view-transition-new(${name})`)].join(' '));
      runs[0].skipTransition();
      await done;
      return ends;
    });
    expect(seen).toEqual(['glass-view-part-1 0 1', 'glass-view-part-2 0 1']);
  });

  test('fade: <glk-theme-toggle> blends the page over, and says so once the theme has changed', async ({ page }) => {
    await page.evaluate(() => {
      area.innerHTML = '<glk-theme-toggle id="theme" mode="dark" storage-key="" style="display:inline-block"></glk-theme-toggle>';
      $('theme').addEventListener('glk-change', e => heard.push(`${root.dataset.theme} ${e.detail.theme}`));
    });
    await page.click('#theme');
    const seen = await page.evaluate(async () => {
      const parts = await takesPart();
      const kind = root.dataset.glassView;
      await runs[0].finished;
      await sleep(80);
      return { parts, kind, heard: said().filter(line => !line.startsWith('click')), leftovers: leftovers(), runs: runs.length };
    });
    const theme = seen.heard[0]?.split(' ')[0];
    expect(['light', 'dark']).toContain(theme);
    expect(seen).toEqual({ parts: ['root'], kind: 'fade', heard: [`${theme} ${theme}`], leftovers: [], runs: 1 });
    // Set by the page it changes at once, and so does the step to auto that shows the same theme.
    expect(await page.evaluate(() => { $('theme').mode = 'light'; return [root.dataset.theme, runs.length]; })).toEqual(['light', 1]);
    await page.click('#theme');
    expect(await page.evaluate(() => [root.dataset.themeMode, root.dataset.theme, runs.length])).toEqual(['auto', 'light', 1]);
  });

  test('outside the area the page takes clicks while something moves', async ({ page }) => {
    await page.evaluate(() => { root.style.setProperty('--gl-view-duration', '4s'); });
    await page.evaluate(async () => { window.done = transition('rise', () => showDetail(1), { area }); await runs[0].ready; });
    await page.mouse.click(40, 760);
    const heard = await page.evaluate(() => { runs[0].skipTransition(); return said(); });
    expect(heard).toEqual(['click outside']);
  });

  test('a finger that lands ends the way back, but not the way in', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      for (const name of ['--gl-view-open-duration', '--gl-view-close-duration']) root.style.setProperty(name, '3s');
      const land = () => { $('outside').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, composed: true })); };
      const state = made => Promise.race([made.finished.then(() => 'over'), sleep(400).then(() => 'moves')]);
      showDetail(2);
      const back = close(2);
      await runs[0].ready;
      land();
      const closing = await state(runs[0]);
      await back;
      await sleep(80);
      const into = open(2);
      await runs[1].ready;
      land();
      const opening = await state(runs[1]);
      runs[1].skipTransition();
      await into;
      return { closing, opening };
    });
    expect(seen).toEqual({ closing: 'over', opening: 'moves' });
  });

  test('whoever is faster than the motion gets the new view at once, and the last word stays the last', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const order = [];
      const first = transition('rise', async () => { await sleep(60); order.push('first'); showDetail(1); }, { area });
      const second = transition('rise', () => { order.push('second'); showDetail(3); }, { area });
      await second;
      const early = heading();
      await first;
      return { order, early, heading: heading(), runs: runs.length };
    });
    expect(seen).toEqual({ order: ['first', 'second'], early: 'Travel plans', heading: 'Travel plans', runs: 1 });
  });

  test('what goes wrong in update() is the caller\'s to know, and nothing stays behind', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const message = await transition('rise', () => { throw new Error('no such mail'); }, { area }).then(() => 'none', error => error.message);
      await sleep(80);
      const left = leftovers();
      await transition('rise', () => showDetail(1), { area });
      return { message, left, runs: runs.length };
    });
    expect(seen).toEqual({ message: 'no such mail', left: [], runs: 2 });
  });

  test('with less motion, and where the browser knows none, the page changes at once', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    expect(await page.evaluate(() => { transition('rise', () => showDetail(1), { area }); return [heading(), runs.length, leftovers()]; })).toEqual(['Invoice 2024-12', 0, []]);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    expect(await page.evaluate(() => {
      document.startViewTransition = undefined;
      transition('rise', () => showDetail(2), { area });
      return [heading(), leftovers()];
    })).toEqual(['Build report', []]);
  });

  test('prepare(): the first half for a framework, forgotten when nothing follows', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const { prepare } = await import('/dist/components/transition.js');
      const move = prepare('open', { area, card: rowOf(2), then: () => area });
      const announced = root.dataset.glassView;
      const made = document.startViewTransition(() => { showDetail(2); move.painted(); });
      const running = prepare('rise', { area });
      const followed = move.follow(made);
      const parts = await takesPart();
      await followed;
      prepare('rise', { area });
      const again = root.dataset.glassView;
      await sleep(320);
      return { announced, running: Boolean(running), parts, again, leftovers: leftovers() };
    });
    expect(seen).toMatchObject({ announced: 'open', parts: ['glass-view', 'glass-view-card', 'glass-view-avatar', 'glass-view-title'], again: 'rise', leftovers: [] });
  });

  test('prepare(): whoever draws too late, or is overtaken by the next one, gets the new view at once', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const { prepare } = await import('/dist/components/transition.js');
      const late = prepare('open', { area, card: rowOf(2), then: () => area });
      await sleep(320);
      const forgotten = leftovers();
      const made = document.startViewTransition(() => { showDetail(2); late.painted(); });
      const named = area.style.viewTransitionName;
      await late.follow(made);
      const after = { heading: heading(), leftovers: leftovers() };
      // The second one is not forgotten because the first was.
      const first = prepare('rise', { area });
      await sleep(180);
      const second = prepare('forward', { area });
      await sleep(120);
      const kind = root.dataset.glassView;
      const next = document.startViewTransition(() => { showDetail(1); second.painted(); first.painted(); });
      const followed = second.follow(next);
      const parts = await takesPart();
      await followed;
      return { forgotten, named, after, kind, parts, heading: heading(), leftovers: leftovers() };
    });
    expect(seen).toEqual({ forgotten: [], named: '', after: { heading: 'Build report', leftovers: [] }, kind: 'forward', parts: ['glass-view'], heading: 'Invoice 2024-12', leftovers: [] });
  });

  test('several areas at once: each has a picture of its own, and what lies between them stands still', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      area.innerHTML = '<div class="columns" style="display:grid;grid-template-columns:1fr 1fr 1fr"><section>Mails</section><p>Search</p><section>A letter</section></div>';
      const columns = area.firstChild, both = () => [...columns.querySelectorAll('section')];
      const done = transition('rise', () => { for (const one of both()) one.textContent += ' in the archive'; }, { area: both });
      await runs.at(-1).ready;
      const moving = document.getAnimations().map(({ animationName, effect }) => `${effect.pseudoElement} ${animationName}`).filter(text => text.includes('glass-view-')).sort();
      await done;
      await sleep(80);
      // One that is gone afterwards leaves, the other one stays the same.
      const last = transition('rise', () => { both()[1].remove(); }, { area: both });
      await last;
      await sleep(80);
      return { moving, text: columns.textContent, leftovers: leftovers() };
    });
    expect(seen.moving).toEqual(expect.arrayContaining(['::view-transition-new(glass-view) glass-view-rise', '::view-transition-new(glass-view-area-2) glass-view-rise', '::view-transition-old(glass-view) glass-view-out', '::view-transition-old(glass-view-area-2) glass-view-out']));
    expect(seen).toMatchObject({ text: 'Mails in the archiveSearch', leftovers: [] });
  });

  test('without script .glass-view has its name only while something moves', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      area.className = 'glass-view';
      const name = () => getComputedStyle(area).viewTransitionName;
      const before = name();
      const made = document.startViewTransition(() => showDetail(1));
      const parts = await takesPart();
      await made.finished;
      return { before, parts, after: name() };
    });
    expect(seen).toEqual({ before: 'none', parts: ['glass-view'], after: 'none' });
  });
});

test.describe('showAt()', () => {
  const state = page => page.evaluate(() => {
    const at = $('more').shadowRoot.querySelector('.glass-menu').getBoundingClientRect();
    return { open: $('more').open, source: $('more').source?.id ?? null, left: Math.round(at.left), top: Math.round(at.top) };
  });
  const settled = page => page.evaluate(() => sleep(380));

  test('at a point, at an event and at an element, and the focus comes back', async ({ page }) => {
    await page.focus('#outside');
    await page.evaluate(() => $('more').showAt({ x: 60, y: 200 }));
    await settled(page);
    expect(await state(page)).toMatchObject({ open: true, left: 60, top: 206 });
    await page.keyboard.press('Escape');
    expect(await page.evaluate(() => [$('more').open, document.activeElement.id, $('more').source])).toEqual([false, 'outside', null]);
    await page.evaluate(() => { $('bar').addEventListener('contextmenu', e => { e.preventDefault(); $('more').showAt(e); }); });
    await page.mouse.click(200, 758, { button: 'right' });
    await settled(page);
    // No room below: it opens above, and grows from there.
    expect(await state(page)).toMatchObject({ open: true, source: 'bar', left: 200 });
    expect(await page.evaluate(() => $('more').shadowRoot.querySelector('.glass-menu').style.getPropertyValue('--gl-float-origin'))).toBe('0px 100%');
    await page.keyboard.press('Escape');
    await page.evaluate(() => $('more').showAt($('outside')));
    await settled(page);
    expect(await state(page)).toMatchObject({ open: true, source: 'outside' });
  });

  test('it goes along when the page scrolls', async ({ page }) => {
    await page.evaluate(() => { document.body.style.height = '2000px'; $('more').showAt({ x: 60, y: 300 }); });
    await settled(page);
    await page.evaluate(() => scrollTo(0, 80));
    await expect.poll(() => state(page)).toMatchObject({ left: 60, top: 226 });
  });

  test('a menu with a button opens there again afterwards', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      area.innerHTML = '<glk-menu id="own" style="display:block;margin:40px"><glk-button slot="trigger" size="auto">More</glk-button><glk-menu-item value="a">First</glk-menu-item></glk-menu>';
      const menu = $('own'), panel = menu.shadowRoot.querySelector('.glass-menu');
      const place = async () => { await sleep(320); const at = panel.getBoundingClientRect(); return [Math.round(at.left), Math.round(at.top)]; };
      menu.show();
      const first = await place();
      menu.close();
      menu.showAt({ x: 30, y: 300 });
      const point = [await place(), panel.classList.contains('glass-menu--context')];
      menu.close();
      menu.show();
      return { point, same: String(await place()) === String(first), context: panel.classList.contains('glass-menu--context') };
    });
    expect(seen).toEqual({ point: [[30, 306], true], same: true, context: false });
  });

  test('a menu that comes into the page open is in its place with the first frame', async ({ page }) => {
    const places = await page.evaluate(async () => {
      area.innerHTML = '<div style="display:flex;justify-content:flex-end;padding-top:60px"><glk-menu id="own" open placement="end"><glk-button slot="trigger" size="auto">More</glk-button><glk-menu-item>First</glk-menu-item><glk-menu-item>Second</glk-menu-item></glk-menu></div>';
      const panel = $('own').shadowRoot.querySelector('.glass-menu');
      const seen = [];
      for (let i = 0; i < 12; i += 1) {
        await new Promise(done => { requestAnimationFrame(() => { const probe = new MessageChannel(); probe.port1.onmessage = done; probe.port2.postMessage(0); }); });
        seen.push(`${panel.style.left} ${panel.style.top}`);
      }
      return [...new Set(seen)];
    });
    expect(places).toHaveLength(1);
  });
});

test.describe('what opens also leaves', () => {
  const PANELS = {
    'glk-menu': '<glk-menu id="own"><glk-button slot="trigger">More</glk-button><glk-menu-item>First</glk-menu-item></glk-menu>',
    'glk-popover': '<glk-popover id="own"><glk-button slot="trigger">More</glk-button>Something</glk-popover>',
  };

  for (const [name, html] of Object.entries(PANELS)) {
    test(`${name}: glk-closed once it has faded out, and not when it is open again`, async ({ page }) => {
      const seen = await page.evaluate(async html => {
        area.innerHTML = html;
        const own = $('own'), order = [];
        for (const type of ['glk-close', 'glk-closed']) own.addEventListener(type, () => order.push(type));
        own.show();
        await sleep(250);
        own.close();
        const first = [...order];
        await until(() => order.length > 1);
        const then = order.splice(0);
        own.show();
        await sleep(250);
        own.close();
        own.show();
        await sleep(400);
        return { first, then, again: order, open: own.open };
      }, html);
      expect(seen).toEqual({ first: ['glk-close'], then: ['glk-close', 'glk-closed'], again: ['glk-close'], open: true });
    });

    test(`${name}: a click into a frame closes it`, async ({ page }) => {
      await page.evaluate(html => { area.innerHTML = `${html}<iframe title="Frame" srcdoc="<p style='height:80px'>Inside</p>" style="display:block;margin-top:220px"></iframe>`; $('own').show(); }, html);
      await page.waitForTimeout(200);
      await page.frameLocator('iframe').locator('p').click();
      await page.evaluate(() => until(() => !$('own').open));
      expect(await page.evaluate(() => $('own').open)).toBe(false);
    });
  }

  test('glk-toast: glk-closed once it has faded out', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      area.innerHTML = '<glk-toast id="own" duration="0" dismissible></glk-toast>';
      const own = $('own'), order = [];
      for (const type of ['glk-close', 'glk-closed']) own.addEventListener(type, () => order.push(type));
      own.show('Saved', { duration: 0, dismissible: true });
      await sleep(350);
      own.dismiss();
      const first = [...order];
      await until(() => order.includes('glk-closed'));
      return { first, then: order };
    });
    expect(seen).toEqual({ first: [], then: ['glk-closed'] });
  });

  test('glk-toast placement="bottom": it comes up from the bottom, as far from it as the page says', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      document.body.insertAdjacentHTML('beforeend', '<glk-toast id="low" placement="bottom" message="Archived" action-label="Undo"></glk-toast>');
      const toast = $('low'), panel = () => toast.shadowRoot.querySelector('.glass-toast');
      const distance = () => Math.round(innerHeight - panel().getBoundingClientRect().bottom);
      toast.show('Archived', { action: { label: 'Undo' } });
      await until(() => getComputedStyle(panel()).opacity === '1');
      const own = distance();
      toast.style.setProperty('--gl-toast-bottom', '96px');
      await until(() => distance() === 96);
      const set = distance();
      toast.removeAttribute('placement');
      await until(() => panel().getBoundingClientRect().top === 56);
      const top = Math.round(panel().getBoundingClientRect().top);
      return { own, set, top };
    });
    expect(seen).toEqual({ own: 24, set: 96, top: 56 });
  });

  test('a menu that a long press of the page has opened: letting go chooses nothing, the next tap does', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const finger = touch('outside', { on: $('outside') });
      $('more').showAt({ x: 40, y: 300 });
      const item = $('more').firstElementChild;
      finger.lift();
      item.click();
      const first = [$('more').open, said()];
      const next = touch('outside', { on: item });
      next.lift();
      item.click();
      return { first, then: [$('more').open, said()] };
    });
    expect(seen).toEqual({ first: [true, []], then: [false, ['glk-select reply', 'click glk-menu-item']] });
  });
});

test.describe('menu="…" on a list', () => {
  const behind = page => page.evaluate(() => [0, 1, 2, 3, 4].filter(i => rowOf(i).shadowRoot.querySelector('.is-behind')));

  test('a right click opens the page\'s own menu, for the row under it', async ({ page }) => {
    await page.click('#row-1', { button: 'right', position: { x: 120, y: 30 } });
    expect(await page.evaluate(() => [$('more').open, $('more').source.id])).toEqual([true, 'row-1']);
    // Rows step back under a finger only.
    expect(await behind(page)).toEqual([]);
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    expect(await page.evaluate(() => [$('more').open, said()])).toEqual([false, ['glk-select reply']]);
  });

  test('a finger that rests: the row gives way, the menu opens beside it, the others step back, and letting go clicks nothing', async ({ page }) => {
    await page.evaluate(() => { window.finger = touch('row-1'); });
    await page.waitForTimeout(250);
    expect(await page.evaluate(() => [Boolean(rowOf(1).shadowRoot.querySelector('.is-pressed')), $('more').open])).toEqual([true, false]);
    await page.evaluate(() => until(() => $('more').open));
    await page.waitForTimeout(380);
    const seen = await page.evaluate(() => {
      const [row, menu] = [rowOf(1).getBoundingClientRect(), $('more').shadowRoot.querySelector('.glass-menu').getBoundingClientRect()];
      return { source: $('more').source.id, lifted: rowOf(1).hasAttribute('data-lifted'), pressed: Boolean(rowOf(1).shadowRoot.querySelector('.is-pressed')), below: menu.top >= row.bottom };
    });
    expect(seen).toEqual({ source: 'row-1', lifted: true, pressed: false, below: true });
    expect(await behind(page)).toEqual([0, 2, 3, 4]);
    await page.evaluate(() => { finger.lift(); $('row-1').shadowRoot.querySelector('.glass-list__item').click(); });
    expect(await page.evaluate(() => [$('more').open, said()])).toEqual([true, []]);
    await page.keyboard.press('Escape');
    expect(await behind(page)).toEqual([]);
    expect(await page.evaluate(() => rowOf(1).hasAttribute('data-lifted'))).toBe(false);
  });

  test('a tap is a click, and a finger that scrolls opens nothing', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      touch('row-1').lift();
      rowOf(1).shadowRoot.querySelector('.glass-list__item').click();
      const tap = said();
      touch('row-2').move(0, 40);
      await sleep(620);
      return { tap, open: $('more').open, pressed: Boolean(rowOf(2).shadowRoot.querySelector('.is-pressed')) };
    });
    expect(seen).toEqual({ tap: ['glk-click row-1', 'click row-1'], open: false, pressed: false });
  });

  test('from the keyboard the first item has the focus, and Escape gives it back to the row', async ({ page }) => {
    // The context menu key sends the event only where the system has such a key.
    await page.evaluate(() => {
      const row = rowOf(2).shadowRoot.querySelector('.glass-list__item');
      row.focus();
      row.dispatchEvent(new KeyboardEvent('keydown', { key: 'ContextMenu', bubbles: true, composed: true }));
      row.dispatchEvent(new MouseEvent('contextmenu', { bubbles: true, composed: true, cancelable: true }));
    });
    expect(await page.evaluate(() => [$('more').source.id, document.activeElement.textContent])).toEqual(['row-2', 'Reply']);
    await page.keyboard.press('Escape');
    expect(await page.evaluate(() => document.activeElement.id)).toBe('row-2');
  });

  test('with swipe actions as well: the swipe swipes, the menu is the page\'s', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      rowOf(1).insertAdjacentHTML('beforeend', ACTIONS);
      await sleep(30);
      const finger = touch('row-1').move(150);
      const swiped = look('row-1').field?.side;
      finger.lift('pointercancel');
      await until(() => !look('row-1').active);
      touch('row-1');
      await until(() => $('more').open);
      return { swiped, source: $('more').source?.id };
    });
    expect(seen).toEqual({ swiped: 'start', source: 'row-1' });
  });
});

test.describe('setHaptics()', () => {
  test('says what happened, in the words of the occasion', async ({ page }) => {
    const seen = await page.evaluate(async () => {
      const felt = [];
      setHaptics(what => felt.push(what));
      touch('row-1');
      await until(() => $('more').open);
      await sleep(20);
      $('more').close();
      rowOf(2).insertAdjacentHTML('beforeend', ACTIONS);
      await sleep(30);
      touch('row-2').move(170).lift('pointercancel');
      await sleep(20);
      return felt;
    });
    expect(seen).toEqual(['press', 'threshold']);
  });

  test('null turns it off, undefined gives it back to the browser', async ({ page }) => {
    await page.click('#outside');                              // the browser wants a click before it vibrates
    const seen = await page.evaluate(async () => {
      const buzzed = [];
      Object.defineProperty(navigator, 'vibrate', { value: ms => { buzzed.push(ms); return true; }, configurable: true });
      const press = async () => { touch('row-1'); await until(() => $('more').open); await sleep(20); $('more').close(); return buzzed.splice(0); };
      const own = await press();
      setHaptics(null);
      const off = await press();
      setHaptics(undefined);
      return { own, off, back: await press() };
    });
    expect(seen).toEqual({ own: [10], off: [], back: [10] });
  });
});
