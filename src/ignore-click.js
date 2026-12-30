// The click that belongs to a finger that did something else (since 1.52.0,
// #135): a long press opens a menu, and where the menu has no room beside the
// row it lies under the finger; letting go chose an item. That one click does
// not count, wherever it lands. The next finger counts again, and without a
// click it is over 300 ms after the lift: a keyboard and assistive technology
// click without a finger.

const TYPES = ['pointerdown', 'pointerup', 'pointercancel'];
const LATE = 300;                         // ms a click may come after the lift

let down = false, watching = false;

/** Keeps an eye on whether a finger or a pen is on the screen. */
export function watchFinger() {
  if (watching) return;
  watching = true;
  for (const type of TYPES) addEventListener(type, e => { if (e.isPrimary) down = type === 'pointerdown' && e.pointerType !== 'mouse'; }, { capture: true, passive: true });
}

/** With a finger on the screen: the click it leads to is ignored. */
export function ignoreClick() {
  if (!down) return;
  let timer = 0;
  const end = () => {
    clearTimeout(timer);
    removeEventListener('click', stop, true);
    for (const type of TYPES) removeEventListener(type, watch, true);
  };
  const stop = e => { e.stopPropagation(); e.preventDefault(); end(); };
  const watch = e => {
    if (e.type !== 'pointerdown') { clearTimeout(timer); timer = setTimeout(end, LATE); }
    else if (e.isPrimary) end();
  };
  addEventListener('click', stop, true);
  for (const type of TYPES) addEventListener(type, watch, true);
}
