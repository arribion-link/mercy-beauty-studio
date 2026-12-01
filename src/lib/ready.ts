const KEY = "mbs-ready";

function readFlag() {
  try {
    return sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

function writeFlag() {
  try {
    sessionStorage.setItem(KEY, "1");
  } catch {
    /* ignore */
  }
}

export function markAppReady() {
  writeFlag();
  (window as Window & { __mbsReady?: boolean }).__mbsReady = true;
  window.dispatchEvent(new Event("mbs:ready"));
}

export function isAppReady() {
  return readFlag() || Boolean((window as Window & { __mbsReady?: boolean }).__mbsReady);
}

export function onAppReady(cb: () => void) {
  if (isAppReady()) {
    cb();
    return () => {};
  }
  window.addEventListener("mbs:ready", cb, { once: true });
  return () => window.removeEventListener("mbs:ready", cb);
}
