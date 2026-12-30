// Runs the example apps of scenes.js: draws them, answers what one does in
// them, and does what the page around the device says.
{
  const { transition } = GlassKitElements;
  const root = document.documentElement, app = document.getElementById('app');
  const toast = document.getElementById('toast'), mailMenu = document.getElementById('mail-menu');
  const asked = new URLSearchParams(location.search);
  const at = { scene: SCENES[asked.get('scene')] ? asked.get('scene') : 'mail', page: '', mail: 'm1', view: 'table' };
  const scene = () => SCENES[at.scene];
  const main = () => app.querySelector('main');
  const bar = () => app.querySelector('.rail, .side, .groups');

  // ── The bars: narrow and floating, beside the content, in groups, and at the bottom of a phone ──
  const unread = () => MAILS.filter(mail => !mail.read).length;
  const mark = () => `<span class="mark">${icon(scene().mark, '')}</span>`;
  const badge = id => {
    if (id === 'flows') return `badge="2" badge-label="${L('2 are waiting', '2 warten')}"`;
    return id === 'mail' && unread() ? `badge="${unread()}" badge-label="${unread()} ${L('unread', 'ungelesen')}"` : '';
  };
  const tabs = places => places.map(([id, name, sign]) => `<glk-tab-item data-page="${id}" label="${name}" ${at.page === id ? 'active' : ''} ${badge(id)}>${icon(sign, '')}</glk-tab-item>`).join('');
  const me = extra => `<button ${extra} class="me" aria-label="${L('Account', 'Konto')}">${scene().me[0]}</button>`;
  const AREAS = L('Areas', 'Bereiche');
  const NAV = {
    rail: () => `<glk-tab-bar class="rail" floating orientation="vertical" rail="labels" dock="start" droplet label="${AREAS}"><span slot="leading">${mark()}</span>${tabs(scene().places)}${me('slot="trailing"')}</glk-tab-bar>`,
    side: () => `<glk-tab-bar class="side" orientation="vertical" droplet label="${AREAS}"><span slot="leading" class="brand">${mark()}<span><b>${scene().name}</b><small>${scene().sub}</small></span></span>${tabs(scene().places)}<span slot="trailing" class="foot">${me('')}<span><b>${scene().me[1]}</b><small>${scene().me[2]}</small></span></span></glk-tab-bar>`,
    groups: () => `<nav class="groups glass-split__pane" aria-label="${AREAS}"><span class="brand">${mark()}<span><b>${scene().name}</b><small>${scene().sub}</small></span></span><div>${scene().groups.map(([name, pages]) => `${name ? `<h2>${name}</h2>` : ''}<glk-list bare pill>${pages.map(([id, label, sign, count]) => {
      const figure = id === 'mail' && unread() ? `<glk-badge slot="trailing" variant="primary">${unread()}</glk-badge>` : count ? `<glk-badge slot="trailing">${count}</glk-badge>` : '';
      return `<glk-list-item interactive data-page="${id}" title="${label}" ${at.page === id ? 'selected' : ''}>${icon(sign, 'slot="leading"')}${figure}</glk-list-item>`;
    }).join('')}</glk-list>`).join('')}</div><span class="foot"><span><b>${scene().me[1]}</b><small>${scene().me[2]}</small></span>${me('')}</span></nav>`,
    phone: () => `<glk-tab-dock><glk-tab-bar floating droplet label="${AREAS}">${tabs(scene().places.slice(0, 4))}</glk-tab-bar><glk-tab-accessory variant="accent" label="${scene().add}">${icon('plus', '')}</glk-tab-accessory></glk-tab-dock>`,
  };

  // ── Drawing ──
  const nameOf = id => [...scene().places, ...scene().groups.flatMap(([, pages]) => pages)].find(([page]) => page === id)?.[1] ?? '';
  const other = () => `<header class="head"><h1>${nameOf(at.page)}</h1></header><div class="nothing"><glk-empty title="${nameOf(at.page)}" text="${L('This example ends here.', 'Hier endet das Beispiel.')}"></glk-empty></div>`;
  const page = () => (scene().pages[at.page] ?? other)(at);
  const begin = () => { at.page = scene().start[isPhone.matches ? 1 : 0]; };

  /** By day the light is light, in the evening it is dark: the greeting and the lamp go with it, until somebody touches them. */
  let lamp = null;
  const daytime = () => {
    const night = root.dataset.theme === 'dark', on = lamp ?? night, switched = document.getElementById('lamp'), hello = document.getElementById('hello');
    if (hello) hello.textContent = night ? L('Good evening', 'Guten Abend') : L('Good morning', 'Guten Morgen');
    root.dataset.lamp = on ? 'on' : 'off';
    if (switched) { switched.checked = on; switched.closest('.tile').toggleAttribute('data-on', on); }
  };
  const counts = () => { for (const button of app.querySelectorAll('.good')) { const count = bill.get(button.dataset.good); if (count) button.dataset.count = count; else delete button.dataset.count; } };
  const finish = () => {
    const time = document.getElementById('time');
    daytime();
    counts();
    // The time that is left stands there as a time, not as a number.
    if (time) time.format = value => { const left = Math.round(252 * (1 - value / 100)); return `−${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`; };
  };
  const draw = () => {
    root.dataset.scene = at.scene;
    root.dataset.nav ||= scene().nav;
    app.innerHTML = `${NAV[isPhone.matches ? 'phone' : root.dataset.nav]()}<main>${page()}</main>`;
    finish();
  };
  const drawPage = () => { main().innerHTML = page(); finish(); };

  // ── From page to page ──
  const go = id => {
    if (id === at.page) return;
    at.page = id;
    for (const item of app.querySelectorAll('.groups glk-list-item')) item.selected = item.dataset.page === id;
    transition('rise', drawPage, { area: main() });
  };
  app.addEventListener('glk-tab-change', e => { const id = e.detail.tab?.dataset.page; if (id) go(id); });

  // ── Mail ──
  const mailOf = id => MAILS.find(mail => mail.id === id);
  /** Beside the list the letter changes; on a phone the row grows into it. */
  const open = id => {
    const mail = mailOf(id), row = document.getElementById(id);
    at.mail = id;
    if (mail) mail.read = true;
    if (isPhone.matches) { transition('open', () => { at.page = 'letter'; drawPage(); }, { area: main(), card: row, then: main }); return; }
    for (const one of document.querySelectorAll('#mails glk-list-item')) one.selected = one.id === id;
    row?.toggleAttribute('data-read', true);
    document.getElementById('letter').innerHTML = letter(mail);
  };
  const close = () => transition('close', () => { at.page = 'mail'; drawPage(); }, { area: main(), card: main(), then: () => document.getElementById(at.mail) });
  let gone = null;
  const take = (id, what) => {
    const i = MAILS.findIndex(mail => mail.id === id);
    if (i < 0) return;
    gone = [i, MAILS.splice(i, 1)[0]];
    document.getElementById(id)?.remove();
    if (at.mail === id && !isPhone.matches) open(MAILS[Math.min(i, MAILS.length - 1)]?.id);
    toast.show(what === 'delete' ? L('Mail deleted', 'Mail gelöscht') : L('Mail filed', 'Mail abgelegt'), { variant: 'success', duration: 4200, action: { label: L('Undo', 'Rückgängig') } });
  };
  toast.addEventListener('glk-action', () => {
    if (!gone) return;
    MAILS.splice(gone[0], 0, gone[1]);
    at.mail = gone[1].id;
    gone = null;
    if (at.scene === 'mail') { at.page = 'mail'; drawPage(); }
  });
  mailMenu.innerHTML = `<glk-menu-item value="reply">${icon('reply', 'slot="icon"')}${L('Reply', 'Antworten')}</glk-menu-item><glk-menu-item value="unread">${icon('mail', 'slot="icon"')}${L('Mark as unread', 'Als ungelesen markieren')}</glk-menu-item><glk-menu-item value="later">${icon('clock', 'slot="icon"')}${L('Remind me later', 'Später erinnern')}</glk-menu-item><glk-menu-separator></glk-menu-separator><glk-menu-item value="start">${icon('box', 'slot="icon"')}${L('File', 'Ablegen')}</glk-menu-item><glk-menu-item value="end" variant="danger">${icon('bin', 'slot="icon"')}${L('Delete', 'Löschen')}</glk-menu-item>`;
  mailMenu.addEventListener('glk-select', ({ detail: { value } }) => {
    const row = mailMenu.source;
    if (value === 'start' || value === 'end') row.swipe(value);
    else if (value === 'unread') { mailOf(row.id).read = false; row.removeAttribute('data-read'); } else if (value === 'reply') open(row.id);
  });

  app.addEventListener('glk-click', e => {
    const { page: id } = e.target.dataset;
    if (id) go(id);
    else if (e.target.closest('#mails')) open(e.target.id);
  });
  app.addEventListener('glk-swiped', e => take(e.target.id, e.detail.value));

  // ── What one presses in the other apps ──
  app.addEventListener('click', ({ target }) => {
    const pressed = name => target.closest?.(`[data-${name}]`)?.dataset[name];
    const does = pressed('do'), more = pressed('good'), less = pressed('less'), degrees = pressed('degrees'), light = pressed('light'), play = target.closest?.('.play');
    if (does === 'back') close();
    else if (does && isPhone.matches) { const id = at.mail; close().then(() => take(id, does)); } else if (does) document.getElementById(at.mail)?.swipe(does === 'delete' ? 'end' : 'start');
    if (more) bill.set(more, (bill.get(more) ?? 0) + 1);
    if (less) { const left = bill.get(less) - 1; if (left) bill.set(less, left); else bill.delete(less); }
    if (more || less) { document.getElementById('bill').innerHTML = billOf(); counts(); }
    if (light) { lamp = light === '1'; daytime(); }
    if (degrees) {
      const shown = document.getElementById('degrees');
      shown.dataset.now = Math.min(26, Math.max(16, Number(shown.dataset.now ?? 21.5) + degrees / 10));
      shown.textContent = number(Number(shown.dataset.now), 1);
    }
    if (play) {
      const stands = play.toggleAttribute('data-stands');
      play.innerHTML = icon(stands ? 'play' : 'pause');
      play.setAttribute('aria-label', stands ? L('Play', 'Weiter hören') : L('Pause', 'Pause'));
    }
  });
  app.addEventListener('glk-change', e => {
    const { target, detail } = e, tile = target.closest?.('.tile');
    if (target.id === 'view') { at.view = detail.value; transition('rise', () => { document.getElementById('surface').innerHTML = VIEWS[at.view](); }, { area: document.getElementById('surface') }); }
    if (tile && target.localName === 'glk-toggle') tile.toggleAttribute('data-on', target.checked);
    if (target.id === 'lamp') { lamp = target.checked; daytime(); }
  });

  // ── What the page around says ──
  addEventListener('message', ({ data }) => {
    if (!data || typeof data !== 'object') return;
    if (['light', 'dark'].includes(data.theme)) { root.dataset.theme = data.theme; lamp = null; daytime(); }
    if ('lamp' in data) { lamp = data.lamp; daytime(); }
    if ('room' in data) root.style.setProperty('--room', `${data.room}px`);
    if (SCENES[data.scene]) { at.scene = data.scene; begin(); root.dataset.nav = data.nav || scene().nav; draw(); } else if (NAV[data.nav] && data.nav !== root.dataset.nav) {
      // Another sidebar: it folds or unfolds, and the content takes the room.
      const change = () => { root.dataset.nav = data.nav; if (!isPhone.matches) { bar()?.remove(); app.insertAdjacentHTML('afterbegin', NAV[data.nav]()); } };
      if (isPhone.matches || data.at === 'once') change();
      else transition('resize', change, { parts: () => [bar(), main()] });
    }
  });
  isPhone.addEventListener('change', () => { begin(); draw(); });

  begin();
  if (asked.get('page')) at.page = asked.get('page');
  draw();
}
