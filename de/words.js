// The elements' own words in German, for the German pages of this site.
// docs.html shows the same list; the elements' English words are in src/words.js.
GlassKitElements.setWords('de', {
  actions: 'Aktionen', close: 'Schließen', copy: 'Kopieren', copied: 'Kopiert', reveal: 'Passwort anzeigen', current: 'aktuell',
  done: 'erledigt', other: 'Andere', denied: 'verweigert', inherited: 'geerbt', more: '{count} weitere',
  breadcrumbs: { label: 'Pfad', more: '{count} weitere Ebenen', moreOne: '{count} weitere Ebene' },
  calendar: { prev: 'Voriger Monat', next: 'Nächster Monat' },
  presets: {   // <glk-calendar presets>
    today: 'Heute', yesterday: 'Gestern', 'last-7': 'Letzte 7 Tage', 'last-30': 'Letzte 30 Tage', 'last-90': 'Letzte 90 Tage',
    'this-week': 'Diese Woche', 'last-week': 'Letzte Woche', 'this-month': 'Dieser Monat', 'last-month': 'Letzter Monat',
    'this-year': 'Dieses Jahr', 'last-year': 'Letztes Jahr',
  },
  chipField: {
    added: '{label} hinzugefügt', removed: '{label} entfernt', remove: '{label} entfernen', count: '{count} gewählt',
    required: 'Mindestens eine Auswahl treffen', empty: 'Kein Treffer', create: '„{text}“ anlegen',
  },
  filePicker: {
    label: 'Datei hierher ziehen', choose: 'Datei wählen', retry: 'Andere Datei wählen',
    wrong: 'Dateien dieser Art können hier nicht angenommen werden.',
    labelMany: 'Dateien hierher ziehen', chooseMany: 'Dateien wählen', retryMany: 'Andere Dateien wählen',
    wrongMany: 'Dateien dieser Art können hier nicht angenommen werden.', files: '{count} Dateien', skipped: 'Nicht übernommen: {names}',
  },
  imagePicker: { choose: 'Auswählen', change: 'Ändern', remove: 'Entfernen', wrong: 'Dateien dieser Art können hier nicht angenommen werden.' },
  month: {   // die Schlüssel von labels
    prev: 'Voriger Monat', next: 'Nächster Monat', prevWeek: 'Vorige Woche', nextWeek: 'Nächste Woche',
    today: 'Heute', view: 'Ansicht', month: 'Monat', week: 'Woche',
    more: '{count} weitere am {date}', items: '{count} Einträge', item: '1 Eintrag', none: 'keine Einträge',
    before: 'voriger Monat', after: 'nächster Monat',
  },
  pager: {
    label: 'Seiten', range: '{from}–{to} von {total}', approx: 'mehr als {total}', jump: 'Gehe zu Seite',
    size: '{n} pro Seite', prev: 'Vorige Seite', next: 'Nächste Seite', page: 'Seite {page}',
  },
  split: { rail: 'Navigation', aside: 'Details' },
  table: { select: '{row} auswählen', selectAll: 'Alle Zeilen auswählen', rank: 'Sortierschlüssel {rank}, aufsteigend|Sortierschlüssel {rank}, absteigend' },
  themeToggle: { label: 'Darstellung', light: 'Hell', dark: 'Dunkel', auto: 'Automatisch' },
  tree: { loadError: 'Konnte nicht geladen werden.' },
  sort: {   // die Schlüssel von messages an einer sortierbaren Liste oder einem Baum
    roleDescription: 'sortierbar',
    instructions: 'Leertaste nimmt auf. Pfeiltasten verschieben, Leertaste legt ab, Escape bricht ab.',
    pickedUp: '{label} aufgenommen. Position {position} von {size} in {container}.',
    moved: 'Position {position} von {size}.', into: 'In {container}, Position {position} von {size}.', onto: 'Auf {container}.',
    dropped: '{label} abgelegt.', cancelled: 'Abgebrochen, {label} liegt wieder an Position {position} von {size}.',
    list: 'Liste', tree: 'Baum',   // eine Liste oder ein Baum ohne Namen
  },
});
