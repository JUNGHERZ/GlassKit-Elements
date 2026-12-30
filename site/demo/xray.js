// What the app in the device tells the page around it: what the elements
// report, and what they are, as an X-ray. And what it takes from there: tokens.
{
  const app = document.getElementById('app');
  const tell = data => { if (parent !== window) parent.postMessage({ device: 1, ...data }, '*'); };
  const KINDS = {
    nav: 'nav tab-bar tab-item tab-dock tab-accessory steps date-strip pill', shell: 'list list-item card table',
    form: 'button toggle checkbox range input search segmented',
  };
  const kindOf = name => Object.keys(KINDS).find(kind => KINDS[kind].split(' ').includes(name)) ?? 'content';
  const shows = el => el.localName.startsWith('glk-') && !['glk-swipe-action', 'glk-tab-dock', 'glk-menu-item'].includes(el.localName);
  const parts = () => [...app.querySelectorAll('*')].filter(el => shows(el) && el.offsetWidth > 0);

  let layer = null, frame = 0;
  const draw = () => {
    frame = 0;
    if (!layer) return;
    layer.innerHTML = parts().map(el => {
      const box = el.getBoundingClientRect(), name = el.localName.slice(4);
      if (box.bottom < 0 || box.top > innerHeight) return '';
      const label = box.width > 96 && box.height > 26 && !el.parentElement?.closest('glk-tab-bar') ? `<b>${name}</b>` : '';
      return `<i class="${kindOf(name)}${box.height < 66 && box.top > 24 ? ' above' : ''}" style="left:${box.left}px;top:${box.top}px;width:${box.width}px;height:${box.height}px">${label}</i>`;
    }).join('');
  };
  const soon = () => { frame ||= requestAnimationFrame(draw); };
  const xray = on => {
    layer?.remove();
    layer = null;
    if (!on) return;
    layer = document.createElement('div');
    layer.id = 'xray';
    document.body.append(layer);
    draw();
  };
  addEventListener('scroll', soon, true);
  addEventListener('resize', soon);

  // Drawn anew: the page around hears of it, and the X-ray follows.
  let clock = 0;
  new MutationObserver(() => {
    clearTimeout(clock);
    clock = setTimeout(() => { tell({ drawn: 1 }); if (layer) setTimeout(draw, 60); }, 120);
  }).observe(app, { childList: true, subtree: true });

  const flat = detail => Object.fromEntries(Object.entries(detail ?? {}).flatMap(([key, value]) => {
    if (value instanceof Element) return [[key, `<${value.localName}>`]];
    if (Array.isArray(value)) return [[key, `[${value.length}]`]];
    return value === null || ['string', 'number', 'boolean'].includes(typeof value) ? [[key, value]] : [];
  }));
  for (const type of ['glk-change', 'glk-input', 'glk-click', 'glk-swipe', 'glk-swiped', 'glk-tab-change', 'glk-select', 'glk-sort-start', 'glk-sort', 'glk-table-select', 'glk-action', 'glk-open', 'glk-close', 'glk-closed']) {
    document.addEventListener(type, e => tell({ event: { type, tag: e.composedPath()[0].localName ?? 'glk', detail: flat(e.detail) } }), true);
  }

  addEventListener('message', ({ data }) => {
    if (!data || typeof data !== 'object') return;
    if ('xray' in data) xray(data.xray);
    for (const [name, value] of Object.entries(data.tokens ?? {})) {
      if (value) document.documentElement.style.setProperty(name, value);
      else document.documentElement.style.removeProperty(name);
    }
  });
}
