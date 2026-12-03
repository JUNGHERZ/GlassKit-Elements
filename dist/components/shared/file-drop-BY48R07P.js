// Files by drag and drop, shared by <glk-image-picker> and <glk-file-picker>
// (since 1.43.0). The target takes a drag that carries files: dragover is
// cancelled, so the browser allows the drop and does not open the file in
// place of the page, and the target is marked while the files are over it.
// A drag of text or of an element of the page is left alone.

/** Whether a drag carries files. */
const carriesFiles = event => [...(event.dataTransfer?.types ?? [])].includes('Files');

/**
 * Whether a file matches an accept list as a file dialog reads it: file
 * name endings (".csv"), MIME types ("text/csv") and whole kinds
 * ("image/*"), separated by commas. An empty list takes any file.
 */
function acceptsFile(file, accept) {
  const tokens = String(accept || '').split(',').map(t => t.trim().toLowerCase()).filter(Boolean);
  if (!tokens.length) return true;
  const name = (file?.name || '').toLowerCase();
  const type = (file?.type || '').toLowerCase();
  return tokens.some(token => {
    if (token.startsWith('.')) return name.endsWith(token);
    if (token.endsWith('/*')) return type.startsWith(token.slice(0, -1));
    return type === token;
  });
}

/**
 * Makes target a drop target for files. onOver(on) marks it, onFiles(files)
 * takes the dropped ones; enabled() may refuse a drag. Returns the teardown.
 */
function attachFileDrop(target, { onOver, onFiles, enabled = () => true }) {
  let depth = 0;
  const over = on => onOver?.(on);
  const enter = e => {
    if (!carriesFiles(e) || !enabled()) return;
    e.preventDefault();
    depth += 1;
    over(true);
  };
  const move = e => {
    if (!carriesFiles(e) || !enabled()) return;
    e.preventDefault();
    if (e.dataTransfer) e.dataTransfer.dropEffect = 'copy';
    over(true);
  };
  const leave = e => {
    if (!carriesFiles(e)) return;
    depth = Math.max(0, depth - 1);
    if (!depth) over(false);
  };
  const drop = e => {
    if (!carriesFiles(e)) return;
    e.preventDefault();
    depth = 0;
    over(false);
    if (!enabled()) return;
    const files = [...(e.dataTransfer?.files ?? [])];
    if (files.length) onFiles(files);
  };
  target.addEventListener('dragenter', enter);
  target.addEventListener('dragover', move);
  target.addEventListener('dragleave', leave);
  target.addEventListener('drop', drop);
  return () => {
    target.removeEventListener('dragenter', enter);
    target.removeEventListener('dragover', move);
    target.removeEventListener('dragleave', leave);
    target.removeEventListener('drop', drop);
    over(false);
  };
}

export { acceptsFile as a, attachFileDrop as b };
