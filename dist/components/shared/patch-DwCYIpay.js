// Drawing again without taking away what is there (since 1.47.0). A page that
// draws from state sets an element's properties on every render, mostly to
// the same content, and a render may fall between somebody's press and
// release. Nodes made anew lose the click then: the browser sends it to what
// the pressed and the released node have in common, which is no row, no day
// and no button any more. In Safari a text written again is enough, for the
// text is what was pressed (#123).
//
// So the elements build what they are to show as before and hand it to
// patch(), which writes only what differs. A node that stands for a value, a
// day or a record stays its node for as long as that is there, and becomes
// no other one: a press on a row that went away chooses nothing.

const keys = new WeakMap();

/**
 * Names what a node stands for: a row's value, a day, a record. whole: what
 * lies in it is not the element's own, an icon the page gave; under the same
 * name it is left as it is.
 */
function keyed(node, key, whole = false) {
  keys.set(node, { key: String(key), whole });
  return node;
}

/** A node's name among its siblings: its key, else its kind and first class. */
const nameOf = node => keys.get(node)?.key ?? `${node.nodeName}.${node.classList?.[0] ?? ''}`;

/** A text, written into the node that holds it where it is another. */
function setText(el, text) {
  const node = el.firstChild;
  if (node?.nodeType === Node.TEXT_NODE && node === el.lastChild) {
    if (node.data !== text) node.data = text;
  } else if (node || text) {
    el.textContent = text;
  }
}

/**
 * The children of box, in this order. One that stays is moved only where the
 * others cannot go around it, and has the focus back if it had it.
 */
function place(box, nodes) {
  const root = box.getRootNode(), focused = root.activeElement;
  const stay = new Set(nodes);
  for (const node of [...box.childNodes]) if (!stay.has(node)) node.remove();
  let at = box.firstChild;
  for (const node of nodes) {
    // The wanted one comes next: what lies before it goes to the end.
    if (at && node !== at && node === at.nextSibling) { box.append(at); at = node; }
    if (node === at) at = at.nextSibling;
    else box.insertBefore(node, at);
  }
  if (focused && focused !== root.activeElement && box.contains(focused)) focused.focus({ preventScroll: true });
}

/** Brings a node to what a freshly built one of the same name is. */
function renew(node, fresh) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (node.data !== fresh.data) node.data = fresh.data;
    return;
  }
  for (const { name } of [...node.attributes]) if (!fresh.hasAttribute(name)) node.removeAttribute(name);
  for (const { name, localName, namespaceURI, value } of fresh.attributes) {
    if (node.getAttributeNS(namespaceURI, localName) === value) continue;
    // Through the object model, as the elements write it: a strict
    // Content-Security-Policy refuses the attribute.
    if (name === 'style') node.style.cssText = fresh.style.cssText;
    else node.setAttributeNS(namespaceURI, name, value);
  }
  patch(node, [...fresh.childNodes]);
}

/**
 * Brings the children of box to fresh: nodes built anew and never shown, or
 * children it has already. Those of the same name stay and take over what
 * differs, the others come and go.
 */
function patch(box, fresh) {
  const kept = new Set(fresh), there = new Map();
  for (const node of box.childNodes) {
    if (kept.has(node)) continue;
    const name = nameOf(node);
    if (there.has(name)) there.get(name).push(node);
    else there.set(name, [node]);
  }
  place(box, fresh.map(node => {
    if (node.parentNode === box) return node;
    const was = there.get(nameOf(node))?.shift();
    if (!was || was.nodeName !== node.nodeName) return node;
    if (!keys.get(node)?.whole) renew(was, node);
    return was;
  }));
}

export { place as a, keyed as k, patch as p, setText as s };
