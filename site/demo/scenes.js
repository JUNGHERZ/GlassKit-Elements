// The example apps of the website, all of them made up: what they are called,
// where one can go in them, and the pages that are drawn. demo.js runs them.
// Every text stands in English and in German.

const isGerman = document.documentElement.lang === 'de';
const L = (en, de) => (isGerman ? de : en);
const euro = cent => new Intl.NumberFormat(isGerman ? 'de-DE' : 'en-IE', { style: 'currency', currency: 'EUR' }).format(cent / 100);
const number = (value, digits = 0) => value.toLocaleString(isGerman ? 'de-DE' : 'en-GB', { minimumFractionDigits: digits, maximumFractionDigits: digits });
const isPhone = matchMedia('(max-width: 700px)');
const photo = name => `../photos/${name}.webp`;

const PATHS = {
  back: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  bill: '<path d="M6 3.5h12v17l-3-2-3 2-3-2-3 2ZM9.5 8.5h5M9.5 12h5"/>',
  bin: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  blind: '<path d="M4 4h16M5 8h14M5 12h14M5 16h14M12 16v4"/>',
  bolt: '<path d="M13 3 6 13.5h5L10 21l7.5-11H12.5Z"/>',
  bot: '<rect x="5" y="8" width="14" height="11" rx="3.5"/><path d="M12 8V4.5M9.5 13v1.5M14.5 13v1.5M3 12.5v3M21 12.5v3"/>',
  box: '<rect x="3.5" y="4.5" width="17" height="4.5" rx="1.5"/><path d="M5 9v8.5A2.5 2.5 0 0 0 7.5 20h9a2.5 2.5 0 0 0 2.5-2.5V9M10 13h4"/>',
  calendar: '<rect x="4" y="5" width="16" height="15" rx="3.5"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  camera: '<rect x="3" y="7" width="13" height="10" rx="3"/><path d="m16 11 5-2.5v7L16 13"/>',
  chart: '<path d="M5 19V11M12 19V5M19 19v-6"/>',
  check: '<rect x="4" y="4" width="16" height="16" rx="5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  clock: '<circle cx="12" cy="12" r="8"/><path d="M12 7.5V12l3 2"/>',
  cup: '<path d="M5 9h12v5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5ZM17 10.5h1.5a2.3 2.3 0 0 1 0 4.6H17M9 3.5v2M13 3.5v2"/>',
  database: '<ellipse cx="12" cy="6.5" rx="7" ry="2.8"/><path d="M5 6.5V17.5c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8V6.5M5 12c0 1.5 3.1 2.8 7 2.8s7-1.3 7-2.8"/>',
  disc: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.2"/>',
  dots: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  file: '<path d="M7 3.5h6.5L19 9v8.5a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3v-11a3 3 0 0 1 3-3Z"/><path d="M13.5 3.5V9H19"/>',
  film: '<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M8 5v14M16 5v14M4 12h16"/>',
  folder: '<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5H9l2 2.5h6.5A2.5 2.5 0 0 1 20 10v6.5A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5Z"/>',
  hash: '<path d="M9.5 4 8 20M16 4l-1.5 16M4.5 9h15M4 15h15"/>',
  heart: '<path d="M12 19.5C7 16 4 13 4 9.5A4 4 0 0 1 12 8a4 4 0 0 1 8 1.5c0 3.5-3 6.5-8 10Z"/>',
  heat: '<path d="M10 14.5V6a2 2 0 1 1 4 0v8.5a4 4 0 1 1-4 0Z"/><path d="M12 10v7"/>',
  home: '<path d="M4 11 12 4l8 7v7.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5Z"/><path d="M9.5 20v-6h5v6"/>',
  lamp: '<path d="M8 4h8l3 8H5ZM12 12v8M8.5 20h7"/>',
  layers: '<path d="m12 4 8.5 4.5L12 13 3.5 8.5Z"/><path d="m4 12.5 8 4.3 8-4.3M4 16.3l8 4.2 8-4.2"/>',
  leaf: '<path d="M12 21V9M12 13c0-4.5 2.5-8 7-9 .5 5-2 9-7 9ZM12 17c0-3.5-2.2-6-6.5-6.5C5.5 14.5 8 17 12 17Z"/>',
  link: '<path d="M10 14a3.5 3.5 0 0 0 5 0l3-3a3.5 3.5 0 0 0-5-5l-1 1M14 10a3.5 3.5 0 0 0-5 0l-3 3a3.5 3.5 0 0 0 5 5l1-1"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 8 8 5 8-5"/>',
  minus: '<path d="M5 12h14"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>',
  music: '<circle cx="7.5" cy="17" r="2.5"/><circle cx="16.5" cy="15" r="2.5"/><path d="M10 17V6.5l9-2V15"/>',
  next: '<path d="M6 6.5v11l8-5.5ZM17.5 6.5v11" fill="currentColor"/>',
  off: '<path d="M12 4v8M7.5 7a7 7 0 1 0 9 0"/>',
  pause: '<path d="M8.5 6v12M15.5 6v12" stroke-width="3.2"/>',
  paw: '<ellipse cx="7" cy="10" rx="1.7" ry="2.3"/><ellipse cx="17" cy="10" rx="1.7" ry="2.3"/><ellipse cx="10" cy="6" rx="1.7" ry="2.3"/><ellipse cx="14" cy="6" rx="1.7" ry="2.3"/><path d="M12 12c-3 0-5 2.5-5 4.7C7 18.5 8.3 19.5 10 19c1.3-.4 2.7-.4 4 0 1.7.5 3-.5 3-2.3C17 14.5 15 12 12 12Z"/>',
  people: '<circle cx="9" cy="9" r="3.2"/><path d="M3.5 19c.6-3 2.7-4.6 5.5-4.6s4.9 1.6 5.5 4.6M15.5 6.2a3 3 0 0 1 0 5.7M17.5 14.8c1.7.7 2.7 2.1 3 4.2"/>',
  play: '<path d="M8 5.5v13l10.5-6.5Z" fill="currentColor"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  previous: '<path d="M18 6.5v11l-8-5.5ZM6.5 6.5v11" fill="currentColor"/>',
  pulse: '<path d="M3 12h4l2.5-6 4 12L16 12h5"/>',
  reply: '<path d="M10 8 5 12.5 10 17M5.5 12.5H14c3 0 5 1.8 5 5"/>',
  search: '<circle cx="11" cy="11" r="6"/><path d="m15.5 15.5 4.5 4.5"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  table: '<path d="M4 9h16M6 9v10M18 9v10M9 9V6h6v3"/>',
  text: '<path d="M5 7V5h14v2M12 5v14M9.5 19h5"/>',
  wand: '<path d="m5 19 10-10M13 5l.8 1.7L15.5 7.5l-1.7.8L13 10l-.8-1.7-1.7-.8 1.7-.8ZM19 12l.6 1.4 1.4.6-1.4.6L19 16l-.6-1.4L17 14l1.4-.6Z"/>',
};
const icon = (name, attributes = 'class="icon"') => `<svg viewBox="0 0 24 24" aria-hidden="true" ${attributes}>${PATHS[name]}</svg>`;
const pill = (name, label, attributes = '') => `<glk-pill aria-label="${label}" ${attributes}>${icon(name, '')}</glk-pill>`;
const card = (content, attributes = '') => `<glk-card ${attributes}><div class="card">${content}</div></glk-card>`;
const options = pairs => JSON.stringify(pairs.map(([value, label]) => ({ value, label }))).replace(/'/g, '&#39;');
const segmented = (label, value, pairs, attributes = '') => `<glk-segmented droplet label="${label}" value="${value}" options='${options(pairs)}' ${attributes}></glk-segmented>`;
const legend = parts => `<p class="legend">${parts.map(([color, text]) => `<span><i style="--c: ${color}"></i>${text}</span>`).join('')}</p>`;

const MORE = ['more', L('More', 'Mehr'), 'dots'];
const TODAY = ['today', L('Today', 'Heute'), 'sun'];

/** The apps: name and line below it, sign, who is signed in, the sidebar that suits it, the places in the bar and in groups, the first page wide and on a phone, the round button. */
const SCENES = {
  mail: { name: 'Halm', sub: L('Furniture studio', 'Studio für Möbel'), mark: 'leaf', me: ['MH', 'Mara Halm', L('Owner', 'Inhaberin')], nav: 'rail', start: ['mail', 'mail'], add: L('New mail', 'Neue Mail'),
    places: [TODAY, ['mail', L('Mail', 'Post'), 'mail'], ['tasks', L('Tasks', 'Aufgaben'), 'check'], ['calendar', L('Calendar', 'Kalender'), 'calendar'], MORE],
    groups: [['', [TODAY, ['mail', L('Mail', 'Post'), 'mail']]], [L('Workshop', 'Werkstatt'), [['tasks', L('Tasks', 'Aufgaben'), 'check', '5'], ['calendar', L('Calendar', 'Kalender'), 'calendar'], ['projects', L('Projects', 'Projekte'), 'folder']]], [L('Office', 'Büro'), [['contacts', L('Contacts', 'Kontakte'), 'people'], ['files', L('Files', 'Dateien'), 'file'], ['reports', L('Reports', 'Berichte'), 'chart']]]] },
  shelter: { name: L('Walkies', 'Gassi'), sub: L('Shelter by the woods', 'Tierheim am Wald'), mark: 'paw', me: ['JK', 'Jule Kern', L('Dog house team', 'Team Hundehaus')], nav: 'side', start: ['today', 'book'], add: L('Book', 'Buchen'),
    places: [['today', L('Today', 'Heute'), 'home'], ['book', L('Book', 'Buchen'), 'calendar'], ['dogs', L('Dogs', 'Hunde'), 'paw'], ['team', 'Team', 'people'], MORE],
    groups: [['', [['today', L('Today', 'Heute'), 'home'], ['book', L('Book', 'Buchen'), 'calendar']]], [L('Animals', 'Tiere'), [['dogs', L('Dogs', 'Hunde'), 'paw', '8'], ['cats', L('Cats', 'Katzen'), 'heart']]], [L('Club', 'Verein'), [['team', L('Volunteers', 'Ehrenamtliche'), 'people'], ['board', L('Notice board', 'Aushang'), 'file'], ['log', L('Log', 'Protokoll'), 'chart']]]] },
  runs: { name: L('Cadence', 'Takt'), sub: L('Workflows and agents', 'Abläufe und Agenten'), mark: 'pulse', me: ['TB', 'Tarek Bahr', L('Operations', 'Betrieb')], nav: 'rail', start: ['overview', 'overview'], add: L('Start', 'Starten'),
    places: [['overview', L('Overview', 'Übersicht'), 'home'], ['flows', L('Workflows', 'Abläufe'), 'pulse'], ['agents', L('Agents', 'Agenten'), 'bot'], ['blocks', L('Blocks', 'Bausteine'), 'layers'], MORE],
    groups: [['', [['overview', L('Overview', 'Übersicht'), 'home'], ['flows', L('Workflows', 'Abläufe'), 'pulse', '2']]], [L('Build', 'Aufbau'), [['agents', L('Agents', 'Agenten'), 'bot'], ['blocks', L('Blocks', 'Bausteine'), 'layers'], ['schedule', L('Schedule', 'Zeitplan'), 'calendar']]], [L('Control', 'Kontrolle'), [['costs', L('Costs', 'Kosten'), 'chart'], ['log', L('Log', 'Protokoll'), 'file']]]] },
  home: { name: L('Homely', 'Daheim'), sub: L('Four rooms', 'Vier Räume'), mark: 'home', me: ['LE', 'Lina Engel', L('Home', 'Zuhause')], nav: 'rail', start: ['rooms', 'rooms'], add: L('Scene', 'Szene'),
    places: [['rooms', L('Rooms', 'Räume'), 'home'], ['light', L('Light', 'Licht'), 'lamp'], ['climate', L('Climate', 'Klima'), 'heat'], ['power', L('Power', 'Strom'), 'bolt'], MORE],
    groups: [['', [['rooms', L('Overview', 'Übersicht'), 'home']]], [L('Rooms', 'Räume'), [['living', L('Living room', 'Wohnzimmer'), 'lamp', '3'], ['kitchen', L('Kitchen', 'Küche'), 'cup'], ['bedroom', L('Bedroom', 'Schlafzimmer'), 'moon']]], [L('House', 'Haus'), [['climate', L('Heating', 'Heizung'), 'heat'], ['power', L('Power', 'Strom'), 'bolt'], ['door', L('Front door', 'Haustür'), 'camera']]]] },
  music: { name: L('Sound', 'Klang'), sub: L('Your music', 'Deine Musik'), mark: 'music', me: ['NO', 'Noa Ott', L('48 albums', '48 Alben')], nav: 'groups', start: ['now', 'now'], add: L('Search', 'Suchen'),
    places: [['now', L('Now', 'Jetzt'), 'disc'], ['search', L('Search', 'Suchen'), 'search'], ['albums', L('Albums', 'Alben'), 'layers'], ['loved', L('Loved', 'Lieblinge'), 'heart'], MORE],
    groups: [['', [['now', L('Now', 'Jetzt'), 'disc'], ['search', L('Search', 'Suchen'), 'search']]], [L('Library', 'Mediathek'), [['albums', L('Albums', 'Alben'), 'layers'], ['loved', L('Loved', 'Lieblinge'), 'heart', '64']]], ['Playlists', [['a', L('Mornings', 'Morgens'), 'sun'], ['b', L('Workshop', 'Werkstatt'), 'music'], ['c', L('Long drive', 'Lange Fahrt'), 'music']]]] },
  till: { name: L('Counter', 'Tresen'), sub: L('Café by the canal', 'Café am Kanal'), mark: 'cup', me: ['EV', 'Ella Vogt', L('Till 1', 'Kasse 1')], nav: 'rail', start: ['sale', 'sale'], add: L('Take payment', 'Kassieren'),
    places: [['sale', L('Sale', 'Verkauf'), 'cup'], ['tables', L('Tables', 'Tische'), 'table'], ['bills', L('Bills', 'Bons'), 'bill'], ['day', L('Day', 'Tag'), 'chart'], MORE],
    groups: [['', [['sale', L('Sale', 'Verkauf'), 'cup'], ['tables', L('Tables', 'Tische'), 'table', '6']]], [L('Today', 'Heute'), [['bills', L('Bills', 'Bons'), 'bill'], ['day', L('Daily closing', 'Tagesabschluss'), 'chart']]], [L('Shop', 'Laden'), [['menu', L('Menu', 'Karte'), 'file'], ['team', L('Shifts', 'Schichten'), 'people']]]] },
  data: { name: L('Stock', 'Bestand'), sub: L('Four tables', 'Vier Tabellen'), mark: 'database', me: ['IK', 'Ida Kranz', L('Office', 'Verwaltung')], nav: 'groups', start: ['entries', 'entries'], add: L('Entry', 'Eintrag'),
    places: [['entries', L('Entries', 'Einträge'), 'database'], ['net', L('Relations', 'Bezüge'), 'link'], ['rules', L('Rules', 'Regeln'), 'wand'], ['reports', L('Reports', 'Berichte'), 'chart'], MORE],
    groups: [[L('Tables', 'Tabellen'), [['entries', L('Deliveries', 'Lieferungen'), 'database', '64'], ['customers', L('Customers', 'Kunden'), 'people', '18'], ['tours', L('Tours', 'Touren'), 'calendar', '5'], ['goods', L('Goods', 'Ware'), 'layers', '42']]], [L('Structure', 'Aufbau'), [['net', L('Relations', 'Bezüge'), 'link'], ['rules', L('Rules', 'Regeln'), 'wand', '3']]], [L('Exchange', 'Austausch'), [['api', L('Interface', 'Schnittstelle'), 'bolt'], ['reports', L('Reports', 'Berichte'), 'chart']]]] },
};

/* ---------- Mail ---------- */
const MAILS = [
  { id: 'm1', initials: 'JR', who: 'Jonas Reuter', subject: L('Samples for the reception desk', 'Muster für den Empfangstresen'), time: '09:24',
    files: [[L('Desk, oiled oak.jpg', 'Tresen, Eiche geölt.jpg'), L('1.2 MB', '1,2 MB'), 'counter'], [L('Edge in detail.jpg', 'Kante im Detail.jpg'), '840 KB', 'edge']],
    text: [L('Good morning Mara,', 'Guten Morgen Mara,'), L('it is the oiled oak, all three of us were for it at once. We like the edge better with the smaller radius, as in the second picture.', 'die geölte Eiche ist es geworden, alle drei waren sofort dafür. Die Kante gefällt uns mit dem kleineren Radius besser, so wie auf dem zweiten Bild.'), L('Can we still manage the installation in the third week of January? The painter will be done by then, and we could open on the Friday.', 'Schaffen wir den Aufbau noch in der dritten Januarwoche? Der Maler ist dann durch, und wir könnten am Freitag öffnen.'), L('Best wishes\nJonas', 'Viele Grüße\nJonas')] },
  { id: 'm2', initials: 'LS', who: 'Lea Sommer', subject: L('Measuring on Thursday', 'Aufmaß am Donnerstag'), time: '08:51',
    text: [L('Hello Mara,', 'Hallo Mara,'), L('Thursday at ten suits us. The caretaker lets us in, and the lift works again.', 'Donnerstag um zehn passt. Der Hausmeister schließt uns auf, der Aufzug geht wieder.'), L('See you then\nLea', 'Bis dann\nLea')] },
  { id: 'm3', initials: 'HB', who: L('Brandt Timber', 'Holzhandel Brandt'), subject: L('The oak is here, 38 boards', 'Eiche ist da, 38 Platten'), time: '08:02', read: true,
    text: [L('Good morning,', 'Guten Tag,'), L('your oak is ready, 38 boards of 27 mm. You can collect it from now on, or we deliver on Monday.', 'Ihre Eiche liegt bereit, 38 Platten in 27 mm. Abholen können Sie ab sofort, liefern würden wir am Montag.'), L('Kind regards\nBrandt Timber', 'Mit freundlichen Grüßen\nHolzhandel Brandt')] },
  { id: 'm4', initials: 'TK', who: 'Timo Krüger', subject: L('Shelf, a question about its height', 'Regal, eine Frage zur Höhe'), time: L('Yesterday', 'Gestern'), read: true,
    text: [L('Hi Mara,', 'Hi Mara,'), L('could the shelf go right up to the ceiling? It is 2.64 m.', 'ginge das Regal auch bis unter die Decke? Es sind 2,64 m.'), L('Thank you\nTimo', 'Danke dir\nTimo')] },
  { id: 'm5', initials: 'NV', who: 'Nele Voss', subject: L('Photos of the kitchen', 'Fotos von der Küche'), time: L('Yesterday', 'Gestern'), read: true,
    text: [L('Dear Mara,', 'Liebe Mara,'), L('here are the pictures, the kitchen has turned out beautifully.', 'anbei die Bilder, die Küche ist wunderschön geworden.'), L('Warmly\nNele', 'Herzlich\nNele')] },
  { id: 'm6', initials: 'AW', who: 'Ayla Wirth', subject: L('Offer accepted', 'Angebot angenommen'), time: L('Mon', 'Mo'), read: true,
    text: [L('Hello Mara,', 'Hallo Mara,'), L('we accept the offer. Please plan us in for March.', 'wir nehmen das Angebot an. Bitte plant uns für März ein.'), L('Best wishes\nAyla', 'Viele Grüße\nAyla')] },
  { id: 'm7', initials: 'FM', who: 'Finn Maurer', subject: L('Invoice 2026-114', 'Rechnung 2026-114'), time: L('Mon', 'Mo'), read: true,
    text: [L('Good morning,', 'Guten Tag,'), L('the invoice is paid.', 'die Rechnung ist bezahlt.'), 'Finn Maurer'] },
];
const mailActions = `<glk-swipe-action slot="start" value="archive" label="${L('File', 'Ablegen')}" tone="success">${icon('box', '')}</glk-swipe-action><glk-swipe-action slot="end" value="delete" label="${L('Delete', 'Löschen')}" tone="error">${icon('bin', '')}</glk-swipe-action>`;
const mailRow = (mail, chosen) => `<glk-list-item id="${mail.id}" interactive leading-lg title="${mail.who}" subtitle="${mail.subject}" detail="${mail.time}" ${mail.read ? 'data-read' : ''} ${chosen ? 'selected' : ''}><glk-avatar slot="leading" data-glk-part="avatar">${mail.initials}</glk-avatar>${mailActions}</glk-list-item>`;
const letter = mail => (mail ? `
  <header>${isPhone.matches ? `<button type="button" class="back" data-do="back" aria-label="${L('Back', 'Zurück')}">${icon('back')}</button>` : ''}<glk-avatar data-glk-part="avatar">${mail.initials}</glk-avatar>
    <div><h2 data-glk-part="title">${isPhone.matches ? mail.who : mail.subject}</h2><p>${isPhone.matches ? mail.subject : `${mail.who}, ${mail.time.includes(':') ? L('today ', 'heute ') : ''}${mail.time}`}</p></div>
    ${pill('box', L('File', 'Ablegen'), 'data-small data-do="archive"')}${isPhone.matches ? '' : pill('bin', L('Delete', 'Löschen'), 'data-small data-do="delete"')}</header>
  <div class="letter__text">${mail.text.map(text => `<p>${text.replace('\n', '<br>')}</p>`).join('')}
    ${mail.files ? `<div class="files">${mail.files.map(([name, size, picture]) => `<span><img src="${photo(`thumb-${picture}`)}" alt=""><span><b>${name}</b><small>${size}</small></span></span>`).join('')}</div>` : ''}</div>
  <footer><glk-input placeholder="${L(`Reply to ${mail.who.split(' ')[0]} …`, `${mail.who.split(' ')[0]} antworten …`)}" aria-label="${L('Reply', 'Antwort')}"></glk-input><glk-button variant="primary" size="auto">${L('Send', 'Senden')}</glk-button></footer>`
  : `<div class="nothing"><glk-empty title="${L('All done', 'Alles erledigt')}" text="${L('There is no mail left here.', 'Hier liegt keine Mail mehr.')}"></glk-empty></div>`);
SCENES.mail.pages = {
  mail: ({ mail }) => `<header class="head"><h1>${L('Mail', 'Post')}</h1>${segmented(L('Show', 'Zeigen'), 'all', [['all', L('All', 'Alle')], ['new', L('New', 'Neu')]])}</header>
    <section class="mailbox"><div class="mails"><glk-search placeholder="${L('Name, subject, text', 'Name, Betreff, Inhalt')}" label="${L('Search mail', 'Post durchsuchen')}"></glk-search>
      <div><glk-list id="mails" menu="mail-menu" mouse>${MAILS.map(one => mailRow(one, !isPhone.matches && one.id === mail)).join('')}</glk-list></div></div>
      ${isPhone.matches ? '' : `<article class="letter glass-split__pane" id="letter">${letter(MAILS.find(one => one.id === mail))}</article>`}</section>`,
  letter: ({ mail }) => `<article class="letter letter--page" id="letter">${letter(MAILS.find(one => one.id === mail))}</article>`,
  today: () => `<header class="head"><h1>${L('Today', 'Heute')}</h1><glk-badge variant="success">${L('All on plan', 'Alles im Plan')}</glk-badge></header>
    <section class="today"><div><p class="big">${L('Three appointments, two new mails, <em>one thing needs you.</em>', 'Drei Termine, zwei neue Mails, <em>eine Sache braucht dich.</em>')}</p>
      ${card(`<h2>${L('How the week went', 'So lief die Woche')}</h2><glk-distribution label="${L('Hours', 'Stunden')}" parts='${JSON.stringify([[L('Workshop', 'Werkstatt'), 21], [L('Design', 'Entwurf'), 11], [L('Customers', 'Kunden'), 6]].map(([label, value]) => ({ label, value })))}'></glk-distribution>${legend([['var(--gl-palette-1)', L('Workshop 21 h', 'Werkstatt 21 h')], ['var(--gl-palette-2)', L('Design 11 h', 'Entwurf 11 h')], ['var(--gl-palette-3)', L('Customers 6 h', 'Kunden 6 h')]])}`)}
      <glk-list header="${L('Appointments', 'Termine')}"><glk-list-item title="${L('Measuring at Lea Sommer’s', 'Aufmaß bei Lea Sommer')}" subtitle="${L('Harbour Street, second floor', 'Hafenstraße, zweiter Stock')}" detail="10:00" interactive></glk-list-item><glk-list-item title="${L('Collect the oak', 'Eiche abholen')}" subtitle="${L('38 boards, take the trailer', '38 Platten, Anhänger mitnehmen')}" detail="13:30" interactive></glk-list-item><glk-list-item title="${L('Desk, last questions', 'Tresen, letzte Fragen')}" subtitle="${L('Jonas Reuter, on the phone', 'Jonas Reuter, am Telefon')}" detail="16:00" interactive></glk-list-item></glk-list></div>
      <div>${card(`<h2>${L('Desk for Reuter', 'Tresen für Reuter')}</h2><div class="row"><b>72 %</b><small>${L('ready on 15 January', 'fertig am 15. Januar')}</small></div><glk-meter label="${L('Progress', 'Fortschritt')}" value="72"></glk-meter>`)}
      ${card(`<h2>${L('Orders per month', 'Aufträge je Monat')}</h2><glk-columns label="${L('Orders', 'Aufträge')}" values="[4,6,5,7,6,9,8,11]" current="-1"></glk-columns><small>${L('11 in December, more than ever', '11 im Dezember, so viele wie nie')}</small>`)}
      ${card(`<h2>${L('Still today', 'Noch heute')}</h2><glk-checkbox label="${L('Write the offer for Ayla', 'Angebot für Ayla schreiben')}" checked></glk-checkbox><glk-checkbox label="${L('Order edging', 'Kanten bestellen')}"></glk-checkbox><glk-toggle label="${L('Do not disturb', 'Bitte nicht stören')}" label-position="start" full checked></glk-toggle>`)}</div></section>`,
};

/* ---------- Shelter ---------- */
const DOGS = [['Pina', L('Two, playful', 'Zwei Jahre, verspielt'), 'success', L('for everyone', 'für alle')], ['Theo', L('Nine, takes it easy', 'Neun Jahre, gemütlich'), 'warning', L('with experience', 'mit Erfahrung')], ['Emma', L('Four, gentle', 'Vier Jahre, sanft'), 'success', L('for everyone', 'für alle')], ['Kibu', L('Six, clever', 'Sechs Jahre, klug'), 'success', L('for everyone', 'für alle')], ['Olina', L('Three, fast', 'Drei Jahre, schnell'), 'error', L('team only', 'nur Team')]];
const dog = name => `<img class="dog" src="${photo(`dog-${name.toLowerCase()}`)}" alt="" loading="lazy">`;
const walk = (from, to, who, what, state, tone) => `<glk-list-item interactive leading-lg title="${who}" subtitle="${what}"><span slot="leading" class="when"><b>${from}</b>${to}</span><glk-badge slot="trailing" ${tone ? `variant="${tone}"` : ''}>${state}</glk-badge></glk-list-item>`;
const days = `<glk-date-strip start="2026-12-30" days="14" today="2026-12-30" value="2026-12-30" locale="${isGerman ? 'de' : 'en-GB'}" label="${L('Choose a day', 'Tag wählen')}" marks='{"2026-12-30":"success","2026-12-31":"warning","2027-01-01":{"tone":"error","disabled":true},"2027-01-02":"success","2027-01-03":"success","2027-01-05":"warning"}'></glk-date-strip>`;
SCENES.shelter.pages = {
  today: () => `<header class="head"><h1>${L('Today in the dog house', 'Heute im Hundehaus')}</h1><glk-toggle label="${L('I am here', 'Ich bin da')}" checked></glk-toggle></header>
    <section class="split"><div>${card(days, 'class="tight"')}
      <glk-list header="${L('Morning', 'Vormittag')}">${walk('09:15', '10:15', L('Theo and Jannis', 'Theo und Jannis'), L('Round in the woods, likes to lead', 'Waldrunde, geht gern voraus'), L('coming', 'kommt'), 'success')}${walk('09:15', '10:15', L('Emma and Marlene', 'Emma und Marlene'), L('Short round, quiet', 'Kleine Runde, ruhig'), L('coming', 'kommt'), 'success')}${walk('10:15', '11:15', 'Kibu', L('still looking for somebody', 'sucht noch jemanden'), L('free', 'frei'), 'primary')}</glk-list>
      <glk-list header="${L('Afternoon', 'Nachmittag')}">${walk('14:30', '15:30', L('Pina and Ramin', 'Pina und Ramin'), L('First round together', 'Erste gemeinsame Runde'), L('coming', 'kommt'), 'success')}${walk('15:30', '16:30', L('Olina and Greta', 'Olina und Greta'), L('cancelled 35 minutes ago', 'vor 35 Minuten abgesagt'), L('Stand-in?', 'Ersatz?'), 'error')}</glk-list></div>
      <div>${card(`<h2>${L('Nobody with them yet', 'Noch ohne Begleitung')}</h2><div class="dogs">${[['Kibu', L('from 10:15', 'ab 10:15')], ['Olina', L('from 15:30', 'ab 15:30')], ['Pina', L('tomorrow', 'morgen')]].map(([name, when]) => `<button type="button" class="photo" style="background-image: url(${photo(`dog-${name.toLowerCase()}`)})"><span class="plate"><b>${name}</b><small>${when}</small></span></button>`).join('')}</div><glk-button variant="primary" full>${L('Ask everyone who can', 'Alle fragen, die können')}</glk-button>`)}
      ${card(`<h2>${L('Rounds in December', 'Runden im Dezember')}</h2><div class="row"><b>212</b><small>${L('18 more than in November', '18 mehr als im November')}</small></div><glk-columns label="${L('Rounds per week', 'Runden je Woche')}" values="[41,44,39,48,52]" current="-1" axis></glk-columns>`)}</div></section>`,
  book: () => `<header class="head"><h1>${L('Book a round', 'Runde buchen')}</h1></header>
    <section class="scroll">${card(`<glk-steps steps="${L('Day,Time,Dog,Done', 'Tag,Zeit,Hund,Fertig')}" current="1" label="${L('Steps', 'Schritte')}"></glk-steps>${days}`)}
      <glk-list header="${L('Wednesday, 30 December', 'Mittwoch, 30. Dezember')}">${walk('09:15', '10:15', L('Morning', 'Vormittag'), L('two dogs free', 'zwei Hunde frei'), L('free', 'frei'), 'success')}${walk('10:15', '11:15', L('Late morning', 'Später Vormittag'), L('Kibu would be glad', 'Kibu würde sich freuen'), L('free', 'frei'), 'success')}${walk('14:30', '15:30', L('Afternoon', 'Nachmittag'), L('all dogs are out', 'alle Hunde unterwegs'), L('full', 'voll'), '')}</glk-list>
      ${card(`<div class="line">${dog('Kibu')}<span><b>Kibu</b><small>${L('Six, clever, does not like bicycles', 'Sechs Jahre, klug, mag keine Fahrräder')}</small></span></div>`)}</section>`,
  dogs: () => `<header class="head"><h1>${L('Dogs', 'Hunde')}</h1>${segmented(L('Show', 'Zeigen'), 'a', [['a', L('All', 'Alle')], ['b', L('Free today', 'Heute frei')]])}</header>
    <section class="animals">${DOGS.map(([name, about, tone, who]) => card(`${dog(name)}<h2>${name}</h2><small>${about}</small><glk-badge variant="${tone}">${who}</glk-badge>`)).join('')}</section>`,
};

/* ---------- Runs ---------- */
const run = (number, what, subject, tone, state, time) => `<tr><td><b>${what}</b><br><small>${L('No.', 'Nr.')} ${number}</small></td><td><glk-badge variant="${tone}">${state}</glk-badge></td><td>${subject}</td><td class="glass-table__num">${time} s</td></tr>`;
const pane = () => (isPhone.matches ? '' : 'glass-split__pane');
SCENES.runs.pages = {
  overview: () => `<header class="head"><h1>${L('Overview', 'Übersicht')}</h1><span class="head__end">${segmented(L('Period', 'Zeitraum'), 'd', [['d', L('Today', 'Heute')], ['w', L('Week', 'Woche')]])}<glk-button variant="primary" size="sm auto">${L('Start', 'Starten')}</glk-button></span></header>
    <section class="overview"><div class="four">
      ${card(`<small>${L('Runs today', 'Läufe heute')}</small><div class="row"><b>128</b></div><glk-columns label="${L('Runs', 'Läufe')}" values="[8,14,11,19,22,17,24,13]" current="-1"></glk-columns>`)}
      ${card(`<small>${L('Untouched', 'Ohne Eingriff')}</small><div class="row"><b>94 %</b></div><glk-meter label="${L('Untouched', 'Ohne Eingriff')}" value="94" tone="success"></glk-meter>`)}
      ${card(`<small>${L('Running now', 'Laufen gerade')}</small><div class="row"><b>3</b></div><glk-progress size="sm" value="62" aria-label="${L('Progress', 'Fortschritt')}" value-text="62 %"></glk-progress>`)}
      ${card(`<small>${L('Costs today', 'Kosten heute')}</small><div class="row"><b>${euro(420)}</b></div><glk-meter label="${L('Of the daily budget', 'Vom Tagesbudget')}" value="42" tone="warning"></glk-meter>`)}</div>
      <div class="split"><div><div class="table ${pane()}"><glk-table list-below="560px"><table><thead><tr><th>${L('Workflow', 'Ablauf')}</th><th>${L('State', 'Stand')}</th><th>${L('Subject', 'Gegenstand')}</th><th class="glass-table__num">${L('Time', 'Dauer')}</th></tr></thead><tbody>
        ${run(1287, L('File receipts', 'Belege ablegen'), L(`Invoice for ${euro(8640)}`, `Rechnung über ${euro(8640)}`), 'warning', L('waiting', 'wartet'), 4)}${run(1286, L('Sort mail', 'Post sortieren'), L('14 mails', '14 Mails'), 'success', L('done', 'fertig'), 11)}${run(1285, L('Check stock', 'Lager prüfen'), L('Oak, 27 mm', 'Eiche, 27 mm'), 'info', L('running', 'läuft'), 38)}${run(1284, L('File receipts', 'Belege ablegen'), L('Delivery note 4471', 'Lieferschein 4471'), 'success', L('done', 'fertig'), 6)}${run(1283, L('Read newsletters', 'Newsletter lesen'), L('no sender', 'ohne Absender'), 'error', L('error', 'Fehler'), 2)}</tbody></table></glk-table></div></div>
      <div>${card(`<h2>${L('Waiting for you', 'Wartet auf dich')}</h2><p>${L(`Pass the invoice for ${euro(8640)} on to accounting?`, `Rechnung über ${euro(8640)} an die Buchhaltung weiterleiten?`)}</p><div class="buttons"><glk-button variant="primary" size="sm auto">${L('Approve', 'Freigeben')}</glk-button><glk-button variant="tertiary" size="sm auto">${L('Decline', 'Ablehnen')}</glk-button></div>`)}
      ${card(`<h2>${L('This week', 'Diese Woche')}</h2><glk-distribution label="${L('State', 'Stand')}" parts='${JSON.stringify([[L('done', 'fertig'), 604, 'success'], [L('waiting', 'wartet'), 41, 'warning'], [L('errors', 'Fehler'), 12, 'error']].map(([label, value, tone]) => ({ label, value, tone: `var(--gl-color-${tone})` })))}'></glk-distribution>${legend([['var(--gl-color-success)', L('604 done', '604 fertig')], ['var(--gl-color-warning)', L('41 waiting', '41 warten')], ['var(--gl-color-error)', L('12 errors', '12 Fehler')]])}`)}</div></div></section>`,
};

/* ---------- Home ---------- */
const device = (sign, name, state, extra = '', attributes = '') => `<div class="tile glass-split__pane" data-on><div class="tile__head"><span class="disc">${icon(sign)}</span><glk-toggle ${attributes} aria-label="${name}" checked></glk-toggle></div><b>${name}</b><small>${state}</small>${extra}</div>`;
SCENES.home.pages = {
  rooms: () => `<div class="room" aria-hidden="true"><i class="day glass-ground"></i><i class="night glass-ground"></i><i class="dark glass-ground"></i><i class="glow"></i></div>
    <header class="head"><h1><span id="hello">${L('Good evening', 'Guten Abend')}</span>, Lina</h1>${segmented(L('Room', 'Raum'), 'l', [['l', L('Living', 'Wohnen')], ['k', L('Kitchen', 'Küche')], ['b', L('Bedroom', 'Schlafen')]])}</header>
    <section class="rooms"><div class="tile heating glass-split__pane"><div class="tile__head"><span class="disc">${icon('heat')}</span><small>${L('until 10 pm', 'bis 22 Uhr')}</small></div><div class="degrees"><button type="button" data-degrees="-5" aria-label="${L('Cooler', 'Kälter')}">${icon('minus')}</button><b><span id="degrees">${number(21.5, 1)}</span>°</b><button type="button" data-degrees="5" aria-label="${L('Warmer', 'Wärmer')}">${icon('plus')}</button></div><b>${L('Heating', 'Heizung')}</b><small>${L('20.8° in the living room', 'Gerade 20,8° im Wohnzimmer')}</small></div>
      <div class="view"><div class="handles">${[['film', L('Film night', 'Filmabend'), 1], ['moon', L('Good night', 'Gute Nacht'), 0], ['off', L('All off', 'Alles aus'), 0]].map(([sign, name, lit]) => `<button type="button" class="handle" data-light="${lit}">${icon(sign)}${name}</button>`).join('')}</div></div>
      <div class="tile picture glass-split__pane"><img src="${photo('thumb-door')}" alt=""><div class="tile__head"><span class="disc">${icon('camera')}</span><span class="live">Live</span></div><b>${L('Front door', 'Haustür')}</b><small>${L('Nobody there', 'Niemand da')}</small></div>
      ${device('lamp', L('Floor lamp', 'Stehlampe'), L('warm white', 'warmweiß'), `<glk-range label="${L('Brightness', 'Helligkeit')}" value="62"></glk-range>`, 'id="lamp"')}${device('blind', L('Blinds', 'Rollläden'), L('half open', 'halb offen'), `<glk-range label="${L('Position', 'Stellung')}" value="50"></glk-range>`)}
      <div class="tile glass-split__pane"><div class="tile__head"><span class="disc">${icon('bolt')}</span><small>${number(6.4, 1)} kWh</small></div><b>${L('Power today', 'Strom heute')}</b><small>${L('12 % less than yesterday', '12 % weniger als gestern')}</small><glk-columns label="${L('Power per hour', 'Strom je Stunde')}" values="[3,2,2,5,9,6,5,7,12,10]" current="-1"></glk-columns></div></section>`,
};

/* ---------- Music ---------- */
const NIGHT_TRAIN = L('Night Train South', 'Nachtzug nach Süden'), DISTANT = L('The Distant', 'Die Fernen');
const track = (name, who, time, cover, chosen = false) => `<glk-list-item interactive leading-lg title="${name}" subtitle="${who}" detail="${time}" ${chosen ? 'selected' : ''}><img slot="leading" class="sleeve" src="${photo(`cover-${cover}`)}" alt=""></glk-list-item>`;
SCENES.music.pages = {
  now: () => `<section class="music"><div class="player"><img class="cover" src="${photo('cover-night-train')}" alt=""><div class="song"><h1>${NIGHT_TRAIN}</h1><p>${DISTANT}, ${L('from “Platform 9”', 'aus „Gleis 9“')}</p></div><glk-range label="1:48" value="42" unit="" id="time"></glk-range>
      <div class="keys">${pill('heart', L('Love', 'Merken'), 'data-small')}${pill('previous', L('Back', 'Zurück'))}<button type="button" class="play" aria-label="${L('Pause', 'Pause')}">${icon('pause')}</button>${pill('next', L('Next', 'Weiter'))}${pill('layers', L('Queue', 'Warteschlange'), 'data-small')}</div></div>
      <div class="queue"><header class="head"><h2>${L('Up next', 'Als Nächstes')}</h2><small>${L('drag to reorder', 'zum Umordnen ziehen')}</small></header><glk-list sortable aria-label="${L('Queue', 'Warteschlange')}">${track(NIGHT_TRAIN, DISTANT, '4:12', 'night-train', true)}${track(L('Salt Air', 'Salzluft'), 'Mira Tal', '3:31', 'salt-air')}${track(L('Half Past Five', 'Halb sechs'), 'Kontor', '2:58', 'half-past-five')}${track(L('Fairy Lights', 'Lichterkette'), 'Mira Tal', '3:47', 'fairy-lights')}${track(L('Shore', 'Ufer'), 'Jonte & Lys', '5:05', 'shore')}${track(L('Counting Back', 'Rückwärts zählen'), 'Kontor', '3:22', 'counting-back')}</glk-list></div></section>`,
};

/* ---------- Till ---------- */
const GOODS = [['espresso', 'Espresso', 240], ['cappuccino', 'Cappuccino', 380], ['flat-white', 'Flat White', 420], ['filter-coffee', L('Filter coffee', 'Filterkaffee'), 290], ['apple-cake', L('Apple cake', 'Apfelkuchen'), 390], ['berry-tart', L('Berry tart', 'Beerentarte'), 450], ['cinnamon-roll', L('Cinnamon roll', 'Zimtschnecke'), 320], ['iced-tea', L('Iced tea', 'Eistee'), 360], ['orange-juice', L('Orange juice', 'Orangensaft'), 410], ['cheese-sandwich', L('Cheese on rye', 'Käsebrot'), 490], ['croissant', 'Croissant', 260], ['focaccia', 'Focaccia', 560]];
const bill = new Map([['cappuccino', 2], ['apple-cake', 1], ['iced-tea', 1]]);
const good = id => GOODS.find(one => one[0] === id);
const billOf = () => `<div class="items">${[...bill].map(([id, count]) => `<div><img src="${photo(`food-${id}`)}" alt=""><span><b>${good(id)[1]}</b><small>${euro(count * good(id)[2])}</small></span><span class="count"><button type="button" data-less="${id}" aria-label="${good(id)[1]}, ${L('one less', 'eins weniger')}">${icon('minus')}</button><b>${count}</b><button type="button" data-good="${id}" aria-label="${good(id)[1]}, ${L('one more', 'eins mehr')}">${icon('plus')}</button></span></div>`).join('') || `<p class="quiet">${L('Nothing chosen yet.', 'Noch nichts gewählt.')}</p>`}</div>
  <div class="total"><span><small>${L('Together', 'Zusammen')}</small><b>${euro([...bill].reduce((sum, [id, count]) => sum + count * good(id)[2], 0))}</b></span><glk-button variant="primary" full>${L('Take payment', 'Kassieren')}</glk-button></div>`;
SCENES.till.pages = {
  sale: () => `<section class="till"><div class="shelf"><header class="head"><h1>${L('Sale', 'Verkauf')}</h1>${segmented(L('Section', 'Bereich'), 'a', [['a', L('All', 'Alles')], ['c', L('Coffee', 'Kaffee')], ['s', L('Sweet', 'Süßes')], ['h', L('Savoury', 'Herzhaft')]])}</header>
      <div class="goods">${GOODS.map(([id, name, price]) => `<button type="button" class="good photo" data-good="${id}" style="background-image: url(${photo(`food-${id}`)})"><span class="plate"><b>${name}</b><small>${euro(price)}</small></span></button>`).join('')}</div></div>
    <aside class="bill glass-split__pane"><header><h2>${L('Table 4', 'Tisch 4')}</h2><glk-badge variant="primary">${L('To stay', 'Zum Hieressen')}</glk-badge></header><div id="bill">${billOf()}</div></aside></section>`,
};

/* ---------- Data ---------- */
const NEW = L('new', 'neu'), OUT = L('on its way', 'unterwegs'), ASK = L('question', 'Rückfrage'), DONE = L('delivered', 'geliefert');
const EARLY = L('Early', 'Früh'), NOON = L('Noon', 'Mittag');
const DELIVERIES = [['67', L('Linden Hotel', 'Hotel Lindenhof'), DONE, 'success', EARLY, 3], ['66', L('Sunflower Nursery', 'Kita Sonnenblume'), OUT, 'info', EARLY, 5], ['65', L('City Library', 'Stadtbibliothek'), NEW, 'primary', NOON, 1], ['64', L('Ring Motors', 'Autohaus am Ring'), ASK, 'warning', EARLY, 8], ['63', L('Park Surgery', 'Praxis am Park'), DONE, 'success', NOON, 2], ['62', L('West End Theatre', 'Theater Westend'), DONE, 'success', EARLY, 6], ['61', L('Central Yoga', 'Yogastudio Mitte'), L('cancelled', 'storniert'), 'error', NOON, 2]];
const crates = count => `${count} ${count === 1 ? L('crate', 'Kiste') : L('crates', 'Kisten')}`;
const VIEWS = {
  table: () => `<div class="table ${pane()}"><glk-table selectable list-below="560px"><table><thead><tr><th>${L('No.', 'Nr.')}</th><th>${L('Customer', 'Kunde')}</th><th>${L('State', 'Stand')}</th><th>${L('Tour', 'Tour')}</th><th class="glass-table__num">${L('Crates', 'Kisten')}</th></tr></thead><tbody>${DELIVERIES.map(([no, who, state, tone, tour, count]) => `<tr data-key="${no}"><td>${no}</td><td><b>${who}</b></td><td><glk-badge variant="${tone}">${state}</glk-badge></td><td>${tour}</td><td class="glass-table__num">${count}</td></tr>`).join('')}</tbody></table></glk-table></div>`,
  board: () => `<div class="board">${[[NEW, 'primary'], [OUT, 'info'], [ASK, 'warning'], [DONE, 'success']].map(([state, tone]) => `<div><h3><i style="--c: var(--gl-color-${tone})"></i>${state}</h3><glk-list cards sortable group="state" aria-label="${state}">${DELIVERIES.filter(one => one[2] === state).map(([no, who, , , tour, count]) => `<glk-list-item interactive title="${who}" subtitle="${L('No.', 'Nr.')} ${no}, ${tour}, ${crates(count)}"></glk-list-item>`).join('')}</glk-list></div>`).join('')}</div>`,
  charts: () => `<div class="charts">${card(`<h2>${L('Crates per week', 'Kisten je Woche')}</h2><svg class="curve" viewBox="0 0 100 40" preserveAspectRatio="none" role="img" aria-label="${L('Crates per week, up from 31 to 58', 'Kisten je Woche, von 31 auf 58 gestiegen')}"><path class="curve__under" d="M0 27C8 25 12 30 20 28S34 18 42 20 56 26 64 21 78 9 86 11 96 6 100 4V40H0Z"/><path d="M0 27C8 25 12 30 20 28S34 18 42 20 56 26 64 21 78 9 86 11 96 6 100 4"/></svg><p class="legend"><span>${L('Week 44', 'KW 44')}: 31</span><span>${L('Week 1', 'KW 1')}: 58</span></p>`)}
    ${card(`<h2>${L('Contents', 'Inhalt')}</h2><div class="ring" role="img" aria-label="${L('Bread 54 %, cake 28 %, drinks 18 %', 'Brot 54 %, Kuchen 28 %, Getränke 18 %')}"></div>${legend([['var(--gl-palette-1)', L('Bread 54 %', 'Brot 54 %')], ['var(--gl-palette-2)', L('Cake 28 %', 'Kuchen 28 %')], ['var(--gl-palette-3)', L('Drinks 18 %', 'Getränke 18 %')]])}`)}
    ${card(`<h2>${L('On time', 'Pünktlich')}</h2><div class="row"><b>97 %</b><small>${L('target 95 %', 'Ziel 95 %')}</small></div><glk-meter label="${L('On time', 'Pünktlich')}" value="97" tone="success"></glk-meter>`)}
    ${card(`<h2>${L('By state', 'Nach Stand')}</h2><glk-distribution label="${L('State', 'Stand')}" parts='${JSON.stringify([[DONE, 41], [OUT, 15], [L('open', 'offen'), 8]].map(([label, value]) => ({ label, value })))}'></glk-distribution>`)}
    ${card(`<h2>${L('Questions', 'Rückfragen')}</h2><div class="row"><b>3</b><small>${L('oldest since yesterday', 'älteste seit gestern')}</small></div>`)}</div>`,
};
const node = (x, y, sign, name, count, fields) => `<div class="node glass-split__pane" style="left: ${x}px; top: ${y}px"><header>${icon(sign)}<h3>${name}</h3><small>${count}</small></header>${fields.map(([kind, field, what]) => `<p>${icon(kind)}${field}<span>${what}</span></p>`).join('')}</div>`;
const RELATION = L('relation', 'Bezug'), TEXT = L('text', 'Text');
SCENES.data.pages = {
  entries: ({ view }) => `<header class="head"><h1>${L('Deliveries', 'Lieferungen')}</h1>${segmented(L('View', 'Ansicht'), view, [['table', L('Table', 'Tabelle')], ['board', L('Board', 'Brett')], ['charts', L('Figures', 'Auswertung')]], 'id="view"')}</header>
    <section class="studio"><div class="filters"><glk-badge interactive variant="primary">${L('All', 'Alle')} 64</glk-badge><glk-badge interactive>${L('Today', 'Heute')} 7</glk-badge><glk-badge interactive>${L('Mine', 'Meine')} 3</glk-badge><glk-badge interactive>${L('Questions', 'Rückfragen')} 3</glk-badge><glk-button variant="primary" size="sm auto">${L('New delivery', 'Neue Lieferung')}</glk-button></div><div class="surface" id="surface">${VIEWS[view]()}</div></section>`,
  net: () => `<header class="head"><h1>${L('Relations', 'Bezüge')}</h1><glk-badge>${L('4 tables, 3 relations', '4 Tabellen, 3 Verknüpfungen')}</glk-badge></header>
    <section class="studio"><div class="surface net"><svg class="wires" aria-hidden="true"><path d="M296 150C360 150 330 96 394 96"/><path d="M296 186C370 186 330 330 394 330"/><path d="M630 96C690 96 660 226 716 226"/></svg>
      ${node(60, 70, 'database', L('Delivery', 'Lieferung'), 64, [['link', L('Customer', 'Kunde'), RELATION], ['link', 'Tour', RELATION], ['hash', L('Crates', 'Kisten'), L('number', 'Zahl')], ['check', L('Signature', 'Unterschrift'), L('picture', 'Bild')]])}${node(394, 30, 'people', L('Customer', 'Kunde'), 18, [['text', 'Name', TEXT], ['link', L('Contract', 'Vertrag'), RELATION], ['mail', L('Email', 'E-Mail'), L('address', 'Adresse')]])}${node(394, 270, 'calendar', 'Tour', 5, [['text', L('Code', 'Kürzel'), TEXT], ['people', L('Driver', 'Wer fährt'), L('person', 'Person')], ['calendar', L('Days', 'Tage'), L('Mon to Sat', 'Mo bis Sa')]])}${node(716, 166, 'file', L('Contract', 'Vertrag'), 18, [['calendar', L('Start', 'Beginn'), L('date', 'Datum')], ['hash', L('Discount', 'Rabatt'), L('per cent', 'Prozent')], ['file', L('Document', 'Unterlage'), 'PDF']])}</div></section>`,
};
