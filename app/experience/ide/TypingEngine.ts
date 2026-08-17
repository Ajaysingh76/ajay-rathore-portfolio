const MIN_PROGRESS = 0;
const MAX_PROGRESS = 1;

/** Clamps a progress value to the 0..1 range. */
export function clampProgress(progress: number) {
  return Math.min(MAX_PROGRESS, Math.max(MIN_PROGRESS, progress));
}
