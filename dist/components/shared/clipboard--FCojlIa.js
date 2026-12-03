// The copy button of <glk-input copy> (since 1.43.0) and of <glk-code copy>
// (since 1.44.0), one behaviour for both (since 1.44.0). A press writes the
// text to the clipboard; when it went through, the button shows a check, its
// name and a polite live region say copied-label ("Copied") for two
// seconds, and then the button takes its icon back and the element its
// name. Where the browser refuses — an insecure page, a frame without the
// clipboard's permission — nothing changes on the button, and the element
// says so in its events: glk-copy { copied: false }, on <glk-code> also
// glk-error.

/** The copy icon: two overlapping sheets. */
const COPY_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';

/** The check a copy that went through shows for a moment. */
const CHECK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

/** How long the check and "Copied" stay. */
const COPIED_MS = 2000;

/**
 * Writes text to the clipboard. Resolves to { copied: true }, or to
 * { copied: false, error } where the browser refused it or has no
 * clipboard to write to (error.name NotAllowedError, NotSupportedError …);
 * never rejects.
 */
async function writeClipboard(text) {
  try {
    if (!navigator.clipboard?.writeText) throw new DOMException('The clipboard cannot be written here.', 'NotSupportedError');
    await navigator.clipboard.writeText(String(text ?? ''));
    return { copied: true, error: null };
  } catch (error) {
    return { copied: false, error };
  }
}

/**
 * The copy behaviour of a button: copy(text, label) writes the text and,
 * when it went through, shows the check, names the button with label — a
 * string, or a function read once the clipboard has answered — and says it
 * in the live region, for COPIED_MS. Then the button gets the copy
 * icon back, the live region empties, and onEnd() lets the element name the
 * button again. copied tells whether the confirmation shows; stop() only
 * cancels its timer (an element taken out of the page), end() ends it at
 * once.
 */
function copyButton(button, live, { onEnd } = {}) {
  let copied = false, timer = 0;
  const finish = () => {
    copied = false;
    button.innerHTML = COPY_ICON;
    live.textContent = '';
    onEnd?.();
  };
  return {
    get copied() { return copied; },
    async copy(text, label) {
      const result = await writeClipboard(text);
      if (result.copied) {
        const name = typeof label === 'function' ? label() : label;
        copied = true;
        button.innerHTML = CHECK_ICON;
        button.setAttribute('aria-label', name);
        live.textContent = name;
        clearTimeout(timer);
        timer = setTimeout(finish, COPIED_MS);
      }
      return result;
    },
    stop() { clearTimeout(timer); },
    end() {
      clearTimeout(timer);
      if (copied) finish();
    },
  };
}

export { COPY_ICON as C, copyButton as c };
