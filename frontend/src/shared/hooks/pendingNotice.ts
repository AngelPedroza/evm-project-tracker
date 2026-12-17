/**
 * The notice a form leaves for the screen it opens after saving or deleting, for example
 * "Avance actualizado". It waits in memory until that screen reads it with `useNotice`.
 */
let pendingNotice: string | null = null;

/** Leaves a notice for the next screen. Forms call it right before navigating. */
export function setNotice(message: string): void {
  pendingNotice = message;
}

/** Returns the notice left for this screen, if any, and clears it: only one screen shows it. */
export function takeNotice(): string | null {
  const notice = pendingNotice;
  pendingNotice = null;
  return notice;
}
