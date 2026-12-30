// The example in the docs of GlassKit Elements: a small app whose views move,
// and the line of code behind each of its motions.
import { L, icon, paint } from './site.js';

const { transition } = window.GlassKitElements;
const place = document.getElementById('docs-motion');
const MAILS = [['JR', 'Jonas Reuter', L('Samples for the desk', 'Muster für den Tresen')], ['LS', 'Lea Sommer', L('Measuring on Thursday', 'Aufmaß am Donnerstag')], ['TK', 'Timo Krüger', L('A question about the shelf', 'Eine Frage zum Regal')], ['NV', 'Nele Voss', L('Photos of the kitchen', 'Fotos von der Küche')]];
const AREAS = [[L('Mail', 'Post'), 'mail'], [L('Orders', 'Aufträge'), 'folder'], [L('People', 'Kontakte'), 'home']];
let area = 0, open = -1, narrow = false, aside = false;

place.className = 'docs-preview glass-ground moving';
place.innerHTML = `<glk-tab-bar class="moving__side" static orientation="vertical" droplet label="${L('Areas', 'Bereiche')}">${AREAS.map(([name, sign], i) => `<glk-tab-item label="${name}" data-area="${i}" ${i ? '' : 'active'}>${icon(sign, '')}</glk-tab-item>`).join('')}</glk-tab-bar>
  <div class="moving__main"></div><div class="moving__aside glass-split__pane" hidden><h4>${L('Details', 'Details')}</h4><p>${L('A pane that comes in from its side and leaves to it.', 'Eine Fläche, die von ihrer Seite kommt und dorthin geht.')}</p></div>`;
const [bar, main, pane] = place.children;
const row = i => main.querySelector(`[data-mail="${i}"]`);
const draw = () => {
  if (open >= 0) {
    const [initials, who, subject] = MAILS[open];
    main.innerHTML = `<header><glk-pill label="${L('Back', 'Zurück')}" data-back><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg></glk-pill><glk-avatar data-glk-part="avatar">${initials}</glk-avatar><h4 data-glk-part="title">${who}</h4></header><div class="moving__letter glass-split__pane"><p><strong>${subject}</strong></p><p>${L('The row has grown into this view. Its picture and its name have come along.', 'Die Zeile ist in diese Ansicht hineingewachsen. Ihr Bild und ihr Name sind mitgewandert.')}</p></div>`;
  } else if (area === 0) {
    main.innerHTML = `<header><h4>${AREAS[0][0]}</h4></header><glk-list>${MAILS.map(([initials, who, subject], i) => `<glk-list-item data-mail="${i}" title="${who}" subtitle="${subject}" interactive leading-lg><glk-avatar slot="leading" data-glk-part="avatar">${initials}</glk-avatar></glk-list-item>`).join('')}</glk-list>`;
  } else {
    main.innerHTML = `<header><h4>${AREAS[area][0]}</h4></header><glk-card><p>${L('Another area. It has risen a little.', 'Ein anderer Bereich. Er ist ein wenig aufgestiegen.')}</p></glk-card>`;
  }
};

const LINES = {
  rise: "transition('rise', () => showArea(i), { area: main });",
  open: "transition('open', () => showMail(i), { area: main, card: row, then: () => main });",
  close: "transition('close', () => showList(), { area: main, card: main, then: () => rowOf(i) });",
  forward: "transition('forward', () => showMail(i), { area: main });",
  back: "transition('back', () => showList(), { area: main });",
  bar: "transition('resize', () => { bar.rail = narrow ? 'labels' : null; }, { parts: [bar, main, pane] });",
  pane: "transition('resize', () => { pane.hidden = !pane.hidden; }, { parts: [bar, main, pane] });",
  fade: "transition('fade', () => { document.documentElement.dataset.theme = theme; });",
};
const say = line => { document.getElementById('docs-motion-code').innerHTML = paint(LINES[line]); };
const go = (kind, update, options, line = kind) => { say(line); return transition(kind, update, options); };

const show = (kind, i) => {
  const from = row(i);
  return go(kind, () => { area = 0; open = i; draw(); }, kind === 'open' ? { area: main, card: from, then: () => main } : { area: main });
};
const list = kind => {
  const was = open;
  return go(kind, () => { open = -1; draw(); }, kind === 'close' ? { area: main, card: main, then: () => row(was) } : { area: main });
};
const parts = [bar, main, pane];
const KEYS = {
  open: () => (open >= 0 ? list('close') : area ? go('rise', () => { area = 0; draw(); }, { area: main }) : show('open', 1)),
  side: () => (open >= 0 ? list('back') : show('forward', 2)),
  rise: () => go('rise', () => { open = -1; area = (area + 1) % AREAS.length; draw(); [...bar.children].forEach((tab, i) => tab.toggleAttribute('active', i === area)); }, { area: main }),
  bar: () => go('resize', () => { narrow = !narrow; place.classList.toggle('is-narrow', narrow); if (narrow) bar.setAttribute('rail', 'labels'); else bar.removeAttribute('rail'); }, { parts }, 'bar'),
  pane: () => go('resize', () => { aside = !aside; pane.hidden = !aside; }, { parts }, 'pane'),
  fade: () => go('fade', () => { document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; }),
};
const NAMES = { open: L('Row opens and closes', 'Zeile auf und zu'), side: L('Into it and back', 'Hinein und zurück'), rise: L('Another area', 'Anderer Bereich'), bar: L('Fold the sidebar', 'Seitenleiste falten'), pane: L('Pane in and out', 'Fläche ein und aus'), fade: L('Another light', 'Anderes Licht') };
const keys = document.createElement('div');
keys.className = 'moving__keys';
keys.innerHTML = Object.keys(KEYS).map(key => `<button type="button" class="switch" data-key="${key}" ${['bar', 'pane'].includes(key) ? 'data-only="wide"' : ''}>${NAMES[key]}</button>`).join('');
place.before(keys);
keys.addEventListener('click', e => {
  const { key } = e.target.closest('[data-key]')?.dataset ?? {};
  if (!key) return;
  KEYS[key]();
  if (key === 'bar' || key === 'pane') setTimeout(() => e.target.setAttribute('aria-pressed', String({ bar: narrow, pane: aside }[key])), 60);
});
place.addEventListener('glk-click', e => { if (e.target.matches('[data-back]')) list('close'); else if (e.target.dataset.mail) show('open', Number(e.target.dataset.mail)); });
bar.addEventListener('glk-tab-change', e => { const to = Number(e.detail.tab.dataset.area); go('rise', () => { open = -1; area = to; draw(); }, { area: main }); });
draw();
say('open');
