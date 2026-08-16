const MIN_PROGRESS = 0;
const MAX_PROGRESS = 1;
/**
 * Edits only start once the initial source is fully typed, then the remaining
 * scroll window is split evenly so the last edit lands exactly at progress 1.
 */
export function clampProgress(progress: number) {
  return Math.min(MAX_PROGRESS, Math.max(MIN_PROGRESS, progress));
}

export function getTypedSource(source: string, progress: number) {
  const visibleCharacterCount = Math.round(source.length * clampProgress(progress));
  return source.slice(0, visibleCharacterCount);
}

export function applyEdits(source: string, edits: readonly { before: string; after: string }[], editIndex: number) {
  return edits.slice(0, editIndex + 1).reduce((currentSource, edit) => currentSource.replace(edit.before, edit.after), source);
}

/**
 * Returns -1 before the edit window opens, then the zero-based index of the
 * active edit. The window is split evenly so the last edit lands at progress 1.
 * `windowStart` defaults to 0.18 (the HotReload scene's ratio).
 */
export function getEditIndex(progress: number, editCount: number, windowStart = 0.18) {
  if (editCount === 0 || progress < windowStart) {
    return -1;
  }

  const editStep = (MAX_PROGRESS - windowStart) / editCount;
  return Math.min(editCount - 1, Math.floor((progress - windowStart) / editStep));
}
