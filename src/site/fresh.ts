const KEY = "ad-reloaded-at";
const AGAIN_AFTER = 60_000;

/** A full page load gets the current build. At most one a minute, so a file that really is broken shows the error view instead of looping. */
function reloadTo(href: string) {
  try {
    if (Date.now() - Number(sessionStorage.getItem(KEY)) < AGAIN_AFTER) return false;
    sessionStorage.setItem(KEY, String(Date.now()));
  } catch {
    return false;
  }
  if (href === window.location.href) window.location.reload();
  else window.location.assign(href);
  return true;
}

/**
 * Loads a split file. A tab opened before a deploy asks for files that are gone, so a failed load becomes a full page
 * load of `href` (by default the page it is on); the promise then stays pending until the browser leaves.
 */
export function fresh<T>(load: () => Promise<T>, href = () => window.location.href): Promise<T> {
  return load().catch((error: unknown) => {
    if (reloadTo(href())) return new Promise<T>(() => {});
    throw error;
  });
}

/** Loads files one at a time while the page is idle, so the next click has them. A failure waits for that click. */
export function warm(loads: (() => Promise<unknown>)[]) {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return;
  const idle = window.requestIdleCallback ?? ((run: () => void) => window.setTimeout(run, 200));
  const next = () => {
    const load = loads.shift();
    if (load) idle(() => void load().then(next, () => {}));
  };
  if (document.readyState === "complete") next();
  else window.addEventListener("load", next, { once: true });
}
