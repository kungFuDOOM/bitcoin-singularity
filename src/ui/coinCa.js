// Paste the community coin contract address here.
// The title-screen footer shows "CA: <address>" only when this is non-empty.
export const COIN_CA = 'D9QYM3FqVt1tygtXwvCc7YLEcpXsuyxMAUoccHEipump';

/** Label text for a contract address. Null hides the footer placeholder. */
export function coinCaText(address) {
  const value = String(address ?? '').trim();
  if (!value) return null;
  const full = `CA: ${value}`;
  const short = value.length > 8 ? `CA: ${value.slice(0, 4)}…${value.slice(-4)}` : full;
  return { value, full, short };
}

/**
 * Fill the title-footer CA control from `address` (the COIN_CA constant, unless a caller passes one).
 * An empty address leaves the placeholder hidden.
 */
export function mountCoinCa(root, address = COIN_CA) {
  const text = coinCaText(address);
  const slot = root.querySelector('#coin-ca');
  if (!text || !slot) return false;
  const button = slot.querySelector('.ca-copy');
  const full = slot.querySelector('.ca-full');
  const short = slot.querySelector('.ca-short');
  const copiedLabel = 'Copied';
  const copyLabel = `Copy contract address ${text.value}`;
  const show = (fullText, shortText, label) => {
    full.textContent = fullText;
    short.textContent = shortText;
    button.setAttribute('aria-label', label);
  };
  show(text.full, text.short, copyLabel);
  let timer = 0;
  button.addEventListener('click', () => {
    const flash = (label) => {
      show(label, label, label);
      clearTimeout(timer);
      timer = window.setTimeout(() => show(text.full, text.short, copyLabel), 1500);
    };
    const clip = navigator.clipboard;
    if (!clip || typeof clip.writeText !== 'function') {
      flash('Copy failed');
      return;
    }
    clip.writeText(text.value).then(() => flash(copiedLabel), () => flash('Copy failed'));
  });
  slot.hidden = false;
  slot.classList.remove('hidden');
  return true;
}
