// The modal dialog on top, for what has to stay in reach above it (since
// 1.50.0, #130). showModal() makes everything outside its dialog inert: a
// toast beside it, in the top layer or not, takes no click and no Tab, no
// screen reader hears it, and the click goes through to the overlay, which
// closes the sheet. Only what lies in the dialog is left out of that. So a
// toast moves its panel in, and has to know which dialog is on top and when
// that changes.

// The open modals of <glk-sheet> and <glk-modal>, the one opened last at the
// end, and who wants to hear of a change.
const modals = [];
const followers = new Set();

/** The node's parent in the flat tree: its slot, its parent, or the shadow root's host. */
const flatParent = node => node.assignedSlot || node.parentNode || node.host || null;

/** Whether node lies in container, through slots and shadow roots. */
function insideOf(node, container) {
  for (let n = node; n; n = flatParent(n)) if (n === container) return true;
  return false;
}

/**
 * The modal dialog on top, or null. It is the one around the focus: opening
 * it moved the focus in, and nothing outside can take it. Where the page has
 * the focus on nothing, it is the one opened last here, else the last of the
 * page's own. closing is a dialog that is about to close and no longer counts.
 */
function topDialog(closing = null) {
  const isModal = node => node !== closing && node.localName === 'dialog' && node.matches(':modal');
  let active = document.activeElement;
  while (active?.shadowRoot?.activeElement) active = active.shadowRoot.activeElement;
  for (let n = active; n; n = flatParent(n)) if (isModal(n)) return n;
  return modals.findLast(isModal) ?? [...document.querySelectorAll('dialog')].filter(isModal).pop() ?? null;
}

const tell = (closing) => { for (const follow of [...followers]) follow(closing); };

/** A sheet or a modal has opened its dialog with showModal(). */
function dialogOpened(dialog) {
  const at = modals.indexOf(dialog);
  if (at >= 0) modals.splice(at, 1);
  modals.push(dialog);
  tell();
}

/** It has closed it, or was taken out of the document. Told in the same turn, nothing is missing for a frame. */
function dialogClosed(dialog) {
  const at = modals.indexOf(dialog);
  if (at < 0) return;
  modals.splice(at, 1);
  tell();
}

// A <dialog> of the page's own says so by its events, which do not bubble but
// can be caught on the way down. close comes when it is gone from the screen;
// beforetoggle tells before, and nothing in it is missing for a frame. toggle
// and beforetoggle of a dialog are from 2025: in an older browser its opening
// is noticed with the next message.
const NATIVE = ['beforetoggle', 'toggle', 'close'];
const onNative = (event) => {
  if (event.target.localName !== 'dialog') return;
  if (event.type !== 'beforetoggle') tell();
  else if (event.newState === 'closed') tell(event.target);
};

/** Calls follow(closing) whenever another dialog may be on top. Returns the end of it. */
function followDialogs(follow) {
  if (!followers.size) for (const type of NATIVE) document.addEventListener(type, onNative, true);
  followers.add(follow);
  return () => {
    followers.delete(follow);
    if (!followers.size) for (const type of NATIVE) document.removeEventListener(type, onNative, true);
  };
}

export { dialogOpened as a, dialogClosed as d, followDialogs as f, insideOf as i, topDialog as t };
