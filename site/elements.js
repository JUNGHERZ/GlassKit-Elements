// The page every element is tried on: choose one, set its attributes, see
// what becomes of it, copy the line.
import { L, icon, paint } from './site.js';
import { APPS, DEVICES, Device, SIDEBARS, segmented } from './device.js';
import { GROUPS, SAMPLES, docsOf } from './samples.js';

const $ = id => document.getElementById(id);
const { transition } = window.GlassKitElements;
const INLINE = 'avatar badge button checkbox menu menu-group menu-item menu-separator nav pill popover segmented select tab-accessory tab-bar tab-dock tab-item theme-toggle toast toggle tooltip breadcrumb breadcrumbs modal sheet'.split(' ');
let here = '', set = {}, side = 'groups';

// ── One element ──
/** Its attributes: those that stay, then those that are set. */
const attributes = fixed => [fixed, ...Object.keys(SAMPLES[here].controls).map(key => (set[key] === true ? key : typeof set[key] === 'string' && set[key] ? `${key}="${set[key]}"` : ''))].filter(Boolean).join(' ');

function show() {
  const { about, fixed = '', short = fixed, inside = '', brief = inside, around, pane, ready } = SAMPLES[here];
  const element = `<glk-${here} ${attributes(fixed)} data-tried>${inside}</glk-${here}>`;
  const piece = $('piece');
  const put = around ? around(element) : element;
  piece.classList.toggle('is-inline', INLINE.includes(here));
  piece.innerHTML = pane ? `<div class="pane glass-split__pane">${put}</div>` : put;
  ready?.(piece, piece.querySelector('[data-tried]'));
  const line = attributes(short);
  $('name').textContent = `<glk-${here}>`;
  $('about').textContent = about;
  $('to-docs').href = `docs.html#glk-${docsOf(here)}`;
  $('code').innerHTML = paint(`<glk-${here}${line ? ` ${line}` : ''}>${brief}</glk-${here}>`);
}

const NONE = L('none', 'ohne');
function controls() {
  const { controls: all } = SAMPLES[here];
  set = Object.fromEntries(Object.entries(all).map(([key, value]) => [key, Array.isArray(value) ? value[0] : value]));
  const parts = Object.entries(all).map(([key, value]) => (Array.isArray(value)
    ? `<div><small>${key}</small>${segmented(key, value[0], value.map(one => [one, one || NONE]), `data-key="${key}" overflow="scroll"`)}</div>`
    : `<glk-toggle data-key="${key}" label="${key}" full label-position="start" ${value ? 'checked' : ''}></glk-toggle>`));
  $('set').innerHTML = `<h3>${parts.length ? L('Set it', 'Einstellen') : L('Nothing to set', 'Nichts einzustellen')}</h3>${parts.join('')}<div><small>${L('Ground', 'Untergrund')}</small>${segmented(L('Ground', 'Untergrund'), $('table').dataset.ground ?? 'photo', [['photo', L('photo', 'Foto')], ['calm', L('calm', 'ruhig')]], 'data-ground')}</div>`;
}
$('set').addEventListener('glk-change', ({ target, detail }) => {
  if (target.hasAttribute('data-ground')) { $('table').dataset.ground = detail.value; return; }
  set[target.dataset.key] = target.localName === 'glk-toggle' ? target.checked : detail.value;
  show();
});

function choose(name, { hash = true } = {}) {
  if (!SAMPLES[name] || name === here) return;
  here = name;
  const wide = String(SAMPLES[name].width ?? 520);
  $('piece').style.setProperty('--wide', `${wide}px`);
  $('width').querySelector('glk-segmented').value = wide;
  controls();
  show();
  for (const item of document.querySelectorAll('.side-list glk-list-item')) item.selected = item.dataset.element === name;
  $('pick').value = name;
  if (hash) history.replaceState(null, '', `#${name}`);
}

// ── The page's own sidebar, wide or narrow ──
const PLACES = [[L('Elements', 'Elemente'), 'tiles', ''], [L('Docs', 'Doku'), 'book', 'docs.html'], ['Apps', 'screen', '#apps'], ['GitHub', 'code', 'https://github.com/JUNGHERZ/GlassKit-Elements']];
const places = () => PLACES.map(([label, sign, href], i) => `<glk-tab-item label="${label}" ${i ? `href="${href}"` : 'active'}>${icon(sign, '')}</glk-tab-item>`).join('');
const cube = $('mark').content.querySelector('.cube').outerHTML, version = $('mark').content.querySelector('.version').textContent;
const SIDES = {
  groups: () => `<nav class="side-list glass-split__pane" id="side" aria-label="${L('Elements', 'Elemente')}"><a href="./">${cube}<span><b>GlassKit Elements</b><small>${version}</small></span></a><div>${GROUPS.map(([name, all]) => `<h2>${name}<span>${all.length}</span></h2><glk-list bare pill>${all.map(one => `<glk-list-item interactive title="${one}" data-element="${one}" ${one === here ? 'selected' : ''}></glk-list-item>`).join('')}</glk-list>`).join('')}</div></nav>`,
  rail: () => `<glk-tab-bar class="side-rail" id="side" floating orientation="vertical" rail="labels" dock="start" droplet label="${L('Site', 'Seite')}"><a slot="leading" href="./" aria-label="GlassKit Elements">${cube}</a>${places()}</glk-tab-bar>`,
};
const putSide = kind => {
  side = kind;
  document.body.dataset.side = kind;
  $('side')?.remove();
  document.querySelector('.stage').insertAdjacentHTML('beforebegin', SIDES[kind]());
};
document.addEventListener('glk-click', ({ target }) => { if (target.dataset?.element) { choose(target.dataset.element); $('try').scrollIntoView({ block: 'nearest' }); } });
$('side-choice').innerHTML = segmented(L('Sidebar of this page', 'Leiste dieser Seite'), 'groups', [['groups', L('Wide', 'Breit')], ['rail', L('Narrow', 'Schmal')]]);
$('side-choice').addEventListener('glk-change', e => transition('resize', () => putSide(e.detail.value), { parts: () => [$('side'), document.querySelector('.stage')] }));
$('dock').innerHTML = `<glk-tab-bar floating droplet label="${L('Site', 'Seite')}">${places()}</glk-tab-bar>`;

// On a phone there is no room for the list: the phone's own choice instead.
$('pick').innerHTML = GROUPS.flatMap(([, all]) => all).map(name => `<option value="${name}">${name}</option>`).join('');
$('pick').addEventListener('glk-change', () => choose($('pick').value));

// ── Finding one ──
// Typing sorts out the list; where there is none, Enter takes the first that fits.
const find = $('find');
find.addEventListener('glk-input', () => {
  const text = find.value.trim().toLowerCase();
  if (side !== 'groups' && text) putSide('groups');
  for (const list of document.querySelectorAll('.side-list glk-list')) {
    let left = 0;
    for (const item of list.children) { item.hidden = Boolean(text) && !item.dataset.element.includes(text); left += !item.hidden; }
    list.hidden = list.previousElementSibling.hidden = !left;
  }
});
find.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  const text = find.value.trim().toLowerCase().replace(/^<?glk-/, '');
  const all = Object.keys(SAMPLES);
  choose(all.find(name => name.startsWith(text)) ?? all.find(name => name.includes(text)));
});

$('width').innerHTML = segmented(L('Width of the preview', 'Breite der Vorschau'), '520', [['340', L('Phone', 'Telefon')], ['520', 'Tablet'], ['900', L('Full', 'Voll')]]);
$('width').addEventListener('glk-change', e => $('piece').style.setProperty('--wide', `${e.detail.value}px`));
putSide('groups');
const asked = () => decodeURIComponent(location.hash.slice(1)).replace(/^glk-/, '');
choose(SAMPLES[asked()] ? asked() : 'list', { hash: false });
addEventListener('hashchange', () => choose(asked()));

// ── Put together: the example apps ──
{
  const place = $('built-place');
  $('built-apps').innerHTML = APPS.map(([id, name, sign]) => `<button type="button" class="chip" data-app="${id}" aria-pressed="${id === 'data'}">${icon(sign)}<span>${name}</span></button>`).join('');
  $('built-choice').innerHTML = `${segmented(L('Device', 'Gerät'), 'tablet', DEVICES)}<span id="built-sidebars">${segmented(L('Sidebar', 'Seitenleiste'), 'groups', SIDEBARS)}</span>`;
  const device = new Device(place, { scene: 'data', room: kind => (kind === 'tablet' ? [Math.min(place.clientWidth, 1100), 900] : [Math.min(place.clientWidth, 420), 790]) });
  const [kinds, sidebars] = $('built-choice').querySelectorAll('glk-segmented');
  const become = kind => { device.become(kind); $('built-sidebars').hidden = kind !== 'tablet'; };
  kinds.addEventListener('glk-change', e => become(e.detail.value));
  sidebars.addEventListener('glk-change', e => device.tell({ nav: e.detail.value }));
  $('built-apps').addEventListener('click', e => {
    const id = e.target.closest('[data-app]')?.dataset.app;
    if (!id) return;
    for (const chip of $('built-apps').children) chip.setAttribute('aria-pressed', String(chip.dataset.app === id));
    device.show(id);
    sidebars.value = APPS.find(app => app[0] === id)[3];
  });
  if (innerWidth < 700) { kinds.value = 'phone'; become('phone'); }
}
