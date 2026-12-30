// The start page of GlassKit Elements: the show, the clock and the workbench.
import { L, escape, icon, isGerman, paint } from './site.js';
import { contrast, inWords, middle, photo, through, whiteOf } from './glass.js';
import { APPS, DEVICES, Device, SIDEBARS, segmented } from './device.js';

const $ = id => document.getElementById(id);

/* ---------- The show ---------- */
// One app and what becomes of it while the page scrolls: at the desk, on a
// tablet, in the evening, seen through, in the hand. On a phone it starts
// there. It has a light of its own: day and night of the page change nothing.
{
  const show = $('show'), bar = $('acts'), small = matchMedia('(max-width: 760px)');
  /** Each act: its name and icon, the device, the sidebar, the light, and what is said. */
  const acts = () => {
    const phone = small.matches;
    return {
      wide: { name: L('Wide', 'Breit'), icon: 'screen', kind: 'wide', nav: 'groups', theme: 'light', words: [L('At the desk', 'Am Schreibtisch'), L('the app fills the window, every page by its name.', 'füllt die App das Fenster, jede Seite mit Namen.'), '<glk-list pill>'] },
      tablet: { name: 'Tablet', icon: 'tablet', kind: 'tablet', nav: 'rail', theme: phone ? 'dark' : 'light', lamp: phone, words: [L('On a tablet', 'Am Tablet'), L('the sidebar folds up. It is the same code.', 'zieht sich die Leiste zusammen. Es ist derselbe Code.'), 'rail="labels"'] },
      evening: { name: L('Evening', 'Abend'), icon: 'moon', kind: phone ? 'phone' : 'tablet', nav: 'rail', theme: 'dark', lamp: true, words: [L('Then it gets dark.', 'Dann wird es Abend.'), L('Dark means another light here, not just another colour.', 'Dunkel heißt hier: Das Licht ändert sich, nicht nur die Farbe.'), 'data-theme="dark"'] },
      xray: { name: L('X-ray', 'Röntgen'), icon: 'scan', kind: phone ? 'phone' : 'tablet', nav: 'rail', theme: 'dark', lamp: true, xray: true, words: [L('Under the hood', 'Unter der Haube'), L('there is no picture: every part is an element.', 'steckt kein Bild, sondern jedes Teil ist ein Element.'), '<glk-toggle checked>'] },
      phone: { name: L('Phone', 'Telefon'), icon: 'phone', kind: 'phone', nav: 'rail', theme: phone ? 'light' : 'dark', lamp: !phone, words: [L('In the hand', 'In der Hand'), L('the bar lies under the thumb, on iPhone and Android.', 'liegt die Leiste unter dem Daumen, auf iPhone und Android.'), '<glk-tab-dock>'] },
    };
  };
  // Two phones stand side by side, so each has half of the window.
  const room = kind => (kind === 'wide' ? [innerWidth, innerHeight] : [kind === 'phone' && !small.matches ? innerWidth / 2 - 46 : innerWidth - 40, innerHeight - (small.matches ? 214 : 196)]);
  let order = [], all = {}, act = '', clock = 0, second = null, first = null;

  const play = id => {
    if (id === act) return;
    act = id;
    const now = all[id];
    show.dataset.act = id;
    for (const item of bar.children) item.toggleAttribute('active', item.dataset.act === id);
    $('caption').innerHTML = `<b>${now.words[0]}</b><span>${now.words[1]}</span><code>${escape(now.words[2])}</code>`;
    show.style.setProperty('--below', now.kind === 'wide' ? '0px' : small.matches ? '176px' : '132px');
    first.become(now.kind);
    first.rest(now.theme);
    first.tell({ nav: now.nav, at: 'once', room: now.kind === 'wide' ? Math.round(128 / first.scale('wide')) : 0, theme: now.theme, xray: Boolean(now.xray) });
    // First it gets dark, then the lamp goes on.
    clearTimeout(clock);
    if (now.theme === 'dark' && !now.xray) {
      first.tell({ lamp: false });
      clock = setTimeout(() => first.tell({ lamp: Boolean(now.lamp) }), id === 'evening' ? 1500 : 250);
    } else first.tell({ lamp: Boolean(now.lamp) });
    if (!small.matches && !second && ['xray', 'phone'].includes(id)) {
      second = new Device($('second'), { kind: 'phone', scene: 'music', theme: 'dark', room: () => room('phone') });
      second.el.classList.add('is-android');
    }
  };
  const again = () => { const id = act || order[0]; act = ''; play(id); };

  const setUp = () => {
    all = acts();
    order = small.matches ? ['phone', 'evening', 'xray', 'tablet'] : ['wide', 'tablet', 'evening', 'xray', 'phone'];
    bar.innerHTML = order.map(id => `<glk-tab-item data-act="${id}" label="${all[id].name}">${icon(all[id].icon, '')}</glk-tab-item>`).join('');
    if (!first) {
      const { kind, nav, theme } = all[order[0]];
      first = new Device($('first'), { kind, scene: 'home', nav, theme, room });
      first.frame.addEventListener('load', again);
    }
    if (!order.includes(act)) act = '';
    again();
  };

  // Before the first act the window grows until it fills the screen.
  const lead = () => (small.matches ? 0 : .13);
  let frame = 0;
  const roll = () => {
    frame = 0;
    const box = show.getBoundingClientRect(), at = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
    if (!small.matches) {
      const grown = Math.min(1, Math.max(0, (innerHeight - box.top) / innerHeight * .5 + at / lead() * .5)), wide = act === 'wide';
      $('first').style.setProperty('--zoom', (wide ? .8 + .2 * grown : 1).toFixed(4));
      first.el.style.setProperty('--round', wide ? Math.round(34 * (1 - grown)) : 0);
    }
    document.body.classList.toggle('is-showing', box.top < 90 && box.bottom > innerHeight * .75);
    play(order[at <= lead() ? 0 : Math.min(order.length - 1, Math.floor((at - lead()) / (1 - lead()) * (order.length - .0001)))]);
  };
  setUp();
  roll();
  addEventListener('scroll', () => { frame ||= requestAnimationFrame(roll); }, { passive: true });
  addEventListener('resize', roll);
  small.addEventListener('change', () => { $('first').style.removeProperty('--zoom'); setUp(); roll(); });
  bar.addEventListener('glk-tab-select', e => {
    const i = order.indexOf(e.target.dataset.act);
    if (i < 0) return;
    const at = i === 0 ? lead() : lead() + (1 - lead()) * (i + .45) / order.length;
    scrollTo({ top: show.offsetTop + (show.offsetHeight - innerHeight) * at, behavior: 'smooth' });
  });
}

/* ---------- The clock ---------- */
// The contrast is worked out from the glass as it stands on the page: the
// photo under it, its filters, its white, then the text.
{
  const clock = $('clock'), hand = $('hand'), dial = clock.querySelector('.dial');
  hand.format = value => (value < 30 ? L('Morning', 'Morgen') : value < 55 ? L('Afternoon', 'Nachmittag') : value < 75 ? L('Dusk', 'Dämmerung') : L('Night', 'Nacht'));
  // The middle colour of the photos where the dial lies, by day and by night.
  const under = [[128, 146, 150], [26, 42, 92]];
  ['day', 'night'].forEach((time, k) => photo(`photos/hills-${time}.webp`, 60, 40).then(pixels => { under[k] = middle(pixels, [16, 26, 28, 12]); turn(); }));

  function turn() {
    const value = Number(hand.value), hour = 8 + value / 100 * 15, night = Math.min(1, Math.max(0, (value - 42) / 34));
    clock.style.setProperty('--night', night.toFixed(3));
    dial.dataset.theme = night > .5 ? 'dark' : 'light';
    $('time').textContent = `${String(Math.floor(hour)).padStart(2, '0')}:${String(Math.floor(hour % 1 * 12) * 5).padStart(2, '0')}`;
    const look = getComputedStyle(dial);
    const mixed = under[0].map((c, i) => c * (1 - night) + under[1][i] * night);
    $('contrast').textContent = inWords(contrast(through(mixed, look.backdropFilter, whiteOf(look.backgroundImage)), getComputedStyle($('time')).color));
  }
  hand.addEventListener('glk-input', turn);
  turn();
}

/* ---------- The workbench ---------- */
// Code on the left, the running app on the right, below what it reports.
{
  const END = '</' + 'script>';
  const CODE = {
    till: L('<!-- Tiles on the left, the bill on the right -->', '<!-- Kacheln links, der Bon rechts -->') + `
<glk-tab-bar floating orientation="vertical"
             rail="labels" dock="start" droplet>
  <glk-tab-item label="${L('Sale', 'Verkauf')}" active>…</glk-tab-item>
  <glk-tab-item label="${L('Tables', 'Tische')}">…</glk-tab-item>
</glk-tab-bar>

<glk-segmented droplet label="${L('Section', 'Bereich')}" value="all"
  options='[{ "value": "all", "label": "${L('All', 'Alles')}" }, …]'>
</glk-segmented>

<button class="glass-split__pane" data-good="espresso">…</button>

<aside class="glass-split__pane">
  <h2>${L('Table 4', 'Tisch 4')}</h2>
  <glk-badge variant="primary">${L('To stay', 'Zum Hieressen')}</glk-badge>
  <glk-button variant="primary" full>${L('Take payment', 'Kassieren')}</glk-button>
</aside>`,
    data: L('<!-- The same data: table, board, figures -->', '<!-- Dieselben Daten: Tabelle, Brett, Auswertung -->') + `
<glk-segmented droplet label="${L('View', 'Ansicht')}" value="table"
  options='[{ "value": "table", "label": "${L('Table', 'Tabelle')}" }, …]'>
</glk-segmented>

<glk-table selectable list-below="560px">
  <table>
    <thead><tr><th>${L('No.', 'Nr.')}</th><th>${L('Customer', 'Kunde')}</th>…</tr></thead>
    <tbody>
      <tr data-key="67">
        <td>67</td><td>${L('Linden Hotel', 'Hotel Lindenhof')}</td>
        <td><glk-badge variant="success">${L('delivered', 'geliefert')}</glk-badge></td>
      </tr>
    </tbody>
  </table>
</glk-table>

` + L('<!-- The board: lists of one group swap their cards -->', '<!-- Das Brett: Listen einer Gruppe tauschen Karten -->') + `
<glk-list cards sortable group="state">…</glk-list>
<glk-list cards sortable group="state">…</glk-list>`,
    home: L('<!-- A tile with a switch and a slider -->', '<!-- Eine Kachel mit Schalter und Regler -->') + `
<div class="glass-split__pane">
  <glk-toggle aria-label="${L('Floor lamp', 'Stehlampe')}" checked></glk-toggle>
  <b>${L('Floor lamp', 'Stehlampe')}</b>
  <glk-range label="${L('Brightness', 'Helligkeit')}" value="62"></glk-range>
</div>

` + L('<!-- Power per hour, without a chart library -->', '<!-- Verbrauch je Stunde, ohne Chart-Bibliothek -->') + `
<glk-columns label="${L('Power per hour', 'Strom je Stunde')}"
  values="[3,2,2,5,9,6,5,7,12,10]" current="-1">
</glk-columns>

<script>
  lamp.addEventListener('glk-change', (e) => {
    turn('floor-lamp', e.target.checked);
  });
${END}`,
    runs: L('<!-- A figure, a distribution, a table -->', '<!-- Kennzahl, Verteilung, Tabelle -->') + `
<glk-card>
  <b>94 %</b>
  <glk-meter label="${L('Untouched', 'Ohne Eingriff')}" value="94"
             tone="success"></glk-meter>
</glk-card>

<glk-distribution label="${L('State', 'Stand')}" parts='[
  { "label": "${L('done', 'fertig')}", "value": 604 },
  { "label": "${L('waiting', 'wartet')}", "value": 41 },
  { "label": "${L('errors', 'Fehler')}", "value": 12 }
]'></glk-distribution>

` + L('<!-- Below 560 px the rows become cards -->', '<!-- Unter 560 px werden die Zeilen zu Karten -->') + `
<glk-table list-below="560px">
  <table>…</table>
</glk-table>`,
    music: L('<!-- Drag to reorder: mouse, finger, keyboard -->', '<!-- Zum Umordnen ziehen: Maus, Finger, Tasten -->') + `
<glk-list sortable aria-label="${L('Queue', 'Warteschlange')}">
  <glk-list-item title="${L('Salt Air', 'Salzluft')}" subtitle="Mira Tal"
                 detail="3:31" interactive></glk-list-item>
  <glk-list-item title="${L('Half Past Five', 'Halb sechs')}" subtitle="Kontor"
                 detail="2:58" interactive></glk-list-item>
</glk-list>

<glk-range id="time" label="1:48" value="42"></glk-range>

<script>
  ${L('// A percentage becomes the time that is left', '// Aus Prozent wird Restzeit')}
  time.format = (v) => timeLeft(v);

  queue.addEventListener('glk-sort', ({ detail }) => {
    save(detail.from, detail.to);
  });
${END}`,
    shelter: L('<!-- Choose a day, book a round -->', '<!-- Tag wählen, Runde buchen -->') + `
<glk-steps steps="${L('Day,Time,Dog,Done', 'Tag,Zeit,Hund,Fertig')}" current="1">
</glk-steps>

<glk-date-strip start="2026-12-30" days="14" locale="${isGerman ? 'de' : 'en-GB'}"
  marks='{
    "2026-12-30": "success",
    "2027-01-01": { "tone": "error", "disabled": true }
  }'></glk-date-strip>

<glk-list header="${L('Morning', 'Vormittag')}">
  <glk-list-item title="${L('Theo and Jannis', 'Theo und Jannis')}" interactive>
    <glk-badge slot="trailing" variant="success">
      ${L('coming', 'kommt')}
    </glk-badge>
  </glk-list-item>
</glk-list>`,
    mail: L('<!-- Swipe, right click or hold a row -->', '<!-- Zeile wischen, rechts klicken oder halten -->') + `
<glk-list menu="more" mouse>
  <glk-list-item title="Jonas Reuter" detail="09:24"
                 subtitle="${L('Samples for the desk', 'Muster für den Tresen')}" interactive>
    <glk-swipe-action slot="start" value="archive"
      label="${L('File', 'Ablegen')}" tone="success">…</glk-swipe-action>
    <glk-swipe-action slot="end" value="delete"
      label="${L('Delete', 'Löschen')}" tone="error">…</glk-swipe-action>
  </glk-list-item>
</glk-list>
<glk-menu id="more">…</glk-menu>

<script>
  ${L('// On a phone the row grows into its mail', '// Am Telefon wächst die Zeile in ihre Mail hinein')}
  transition('open', () => show(mail), {
    area, card: row, then: () => area,
  });
${END}`,
  };
  const source = id => { $('bench-source').innerHTML = paint(CODE[id]).split('\n').map(line => `<span>${line || ' '}</span>`).join(''); };
  $('bench-tabs').innerHTML = APPS.map(([id, , sign], i) => `<button type="button" class="chip" data-app="${id}" aria-pressed="${!i}">${icon(sign)}${id}.html</button>`).join('');
  $('bench-sheet').innerHTML = segmented(L('Sheet', 'Blatt'), 'html', [['html', 'HTML'], ['tokens', 'Tokens']]);
  $('bench-choice').innerHTML = `${segmented(L('Device', 'Gerät'), 'tablet', DEVICES)}<span id="bench-sidebars">${segmented(L('Sidebar', 'Seitenleiste'), 'rail', SIDEBARS)}</span><button type="button" class="switch" id="bench-xray" aria-pressed="false">${icon('scan')}${L('X-ray', 'Röntgen')}</button>`;
  const place = $('bench-place');
  const device = new Device(place, { scene: 'till', room: () => [place.clientWidth - 24, innerWidth <= 900 ? 560 : place.clientHeight - 6] });

  const [kinds, sidebars] = $('bench-choice').querySelectorAll('glk-segmented');
  const become = kind => { device.become(kind); $('bench-sidebars').hidden = kind !== 'tablet'; };
  kinds.addEventListener('glk-change', e => become(e.detail.value));
  sidebars.addEventListener('glk-change', e => device.tell({ nav: e.detail.value }));
  $('bench-tabs').addEventListener('click', e => {
    const id = e.target.closest('[data-app]')?.dataset.app;
    if (!id) return;
    for (const tab of $('bench-tabs').children) tab.setAttribute('aria-pressed', String(tab.dataset.app === id));
    device.show(id);
    source(id);
    sidebars.value = APPS.find(app => app[0] === id)[3];
  });
  $('bench-sheet').addEventListener('glk-change', e => { const tokens = e.detail.value === 'tokens'; $('bench-tokens').hidden = !tokens; $('bench-source').hidden = tokens; });
  let seen = false;
  $('bench-xray').addEventListener('click', () => { seen = !seen; $('bench-xray').setAttribute('aria-pressed', String(seen)); device.tell({ xray: seen }); });

  // Tokens: what one moves goes into the app at once.
  const px = value => `${value}px`, white = value => `rgba(255, 255, 255, ${(value / 100).toFixed(2)})`;
  const TOKENS = [['--gl-blur', 0, 48, 24, px], ['--gl-radius-card', 0, 40, 24, px], ['--gl-surface-2', 0, 95, 60, white]];
  const COLORS = [['', '#84431a'], ['#2f6fe4', '#2f6fe4'], ['#c93a76', '#c93a76'], ['#24804e', '#24804e'], ['#7a4fd0', '#7a4fd0']];
  $('bench-tokens').innerHTML = `<span>:root {</span>${TOKENS.map(([name, min, max, value, write], i) => `<label><span>&nbsp;&nbsp;<em>${name}</em>: <u>${write(value)}</u>;</span><input type="range" min="${min}" max="${max}" value="${value}" data-token="${i}" aria-label="${name}"></label>`).join('')}<div><span>&nbsp;&nbsp;<em>--gl-color-primary</em>: <u id="bench-color">var(--app)</u>;</span><div class="dots">${COLORS.map(([value, color], i) => `<button type="button" style="--c: ${color}" data-color="${value}" aria-label="${value || L('The app’s own colour', 'Farbe der App')}" aria-pressed="${!i}"></button>`).join('')}</div></div><span>}</span>`;
  $('bench-tokens').addEventListener('input', ({ target }) => {
    const token = TOKENS[target.dataset.token];
    if (!token) return;
    const [name, , , , write] = token, value = write(Number(target.value));
    target.closest('label').querySelector('u').textContent = value;
    device.tell({ tokens: name === '--gl-surface-2' ? { [name]: value, '--gl-surface-1': value } : { [name]: value } });
  });
  $('bench-tokens').addEventListener('click', ({ target }) => {
    const button = target.closest('[data-color]');
    if (!button) return;
    const { color } = button.dataset;
    for (const one of $('bench-tokens').querySelectorAll('[data-color]')) one.setAttribute('aria-pressed', String(one === button));
    $('bench-color').textContent = color || 'var(--app)';
    device.tell({ tokens: { '--gl-color-primary': color, '--gl-color-primary-fill': color && `color-mix(in srgb, ${color} 84%, #000)` } });
  });

  // The console: what the elements report.
  const log = $('bench-log');
  let count = 0;
  const write = detail => { const text = Object.entries(detail).map(([key, value]) => `${key}: ${typeof value === 'string' && !value.startsWith('<') ? JSON.stringify(value) : value}`).join(', '); return text ? `{ ${text} }` : ''; };
  device.hear(({ event, drawn }) => {
    if (drawn && seen) device.tell({ xray: true });
    if (!event) return;
    if (!count) log.innerHTML = '';
    count += 1;
    $('bench-count').textContent = count;
    const line = document.createElement('li');
    for (const [tag, text] of [['b', event.type], ['i', `<${event.tag}>`], ['span', write(event.detail)]]) line.append(Object.assign(document.createElement(tag), { textContent: text }));
    log.append(line);
    while (log.childElementCount > 60) log.firstElementChild.remove();
    log.scrollTop = log.scrollHeight;
  });
  $('bench-clear').addEventListener('click', () => { count = 0; $('bench-count').textContent = 0; log.innerHTML = `<li class="is-note">// ${L('empty', 'leer')}</li>`; });
  source('till');
  if (innerWidth < 700) { kinds.value = 'phone'; become('phone'); }
}

/* ---------- Views that move ---------- */
{
  const place = $('motion-place');
  new Device(place, { kind: 'phone', scene: 'mail', room: () => [Math.min(place.clientWidth, 400), Math.min(760, Math.max(560, innerHeight - 120))] });
}
