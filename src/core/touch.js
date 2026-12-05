/**
 * On-screen controls, laid out like the default two-thumb scheme of Call of Duty: Mobile
 * and PUBG Mobile. Left: a floating joystick (push fully forward to sprint) and a second
 * fire button above it. Right: drag anywhere to look, a large fire button that also aims
 * while dragged, the scope toggle beside it, jump and crouch / slide on the edge, reload
 * along the bottom. Pause and mute sit top right.
 */
const media = (q) => !!window.matchMedia?.(q).matches;
export const IS_HANDHELD = media('(hover: none) and (pointer: coarse)');
const RADIUS = 52;

const svg = (body) => `<svg viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
const line = (d, width) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const ICONS = {
  fire: svg('<path d="M12 2c2.4 2.2 3.2 5 3.2 8v7H8.8v-7c0-3 .8-5.8 3.2-8zM8.8 19h6.4v3H8.8z"/>'),
  scope: svg(`<circle cx="12" cy="12" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="1.3"/>${line('M12 1.5v6M12 16.5v6M1.5 12h6M16.5 12h6', 1.8)}`),
  jump: svg(line('M5 12l7-7 7 7M5 19l7-7 7 7', 2.4)),
  crouch: svg(line('M5 5l7 7 7-7M5 12l7 7 7-7', 2.4)),
  reload: svg(line('M19 10a7.3 7.3 0 0 0-13.2-2M5 14a7.3 7.3 0 0 0 13.2 2M5.4 3.5v4.8h4.8M18.6 20.5v-4.8h-4.8', 2.2)),
};
const button = (id, cls, label, icon) => `<div class="tbtn ${cls}" data-b="${id}" aria-label="${label}">${icon}</div>`;

export class TouchControls {
  constructor({ force = false, onFirstTouch = () => {}, onPause = () => {}, onMute = () => {}, onActive = () => {} } = {}) {
    this.active = false;
    this.mode = 'hidden';
    this.pointers = new Map();
    this.onActive = onActive;
    const root = (this.root = document.createElement('div'));
    root.id = 'touch';
    root.innerHTML = `
      <div class="zone look"></div><div class="zone move"></div>
      <div class="stick"><i></i></div>
      <div class="hint">DRAG TO MOVE<br><small>push fully forward to sprint</small></div>
      ${button('fire', 'fire lfire', 'Fire', ICONS.fire)}${button('fire', 'fire rfire', 'Fire and look', ICONS.fire)}
      ${button('aim', 'aim', 'Scope', ICONS.scope)}${button('a', 'jump', 'Jump', ICONS.jump)}
      ${button('b', 'crouch', 'Crouch or slide', ICONS.crouch)}${button('x', 'reload', 'Reload', ICONS.reload)}
      <div class="tbtn small mute" data-b="mute">♪</div>
      <div class="tbtn small pause" data-b="pause">II</div>`;
    document.body.appendChild(root);
    const rotate = document.createElement('div');
    rotate.id = 'rotate';
    rotate.innerHTML = '<div class="phone"></div><b>Turn your phone sideways</b><small>tap to play anyway</small>';
    // dismiss on click, not pointerdown, so the same tap can't fall through to the screen below
    rotate.addEventListener('click', (e) => { e.stopPropagation(); document.body.classList.add('rotate-ok'); });
    document.body.appendChild(rotate);
    this.stickEl = root.querySelector('.stick');
    this.knobEl = this.stickEl.firstChild;
    this.reset();

    let touched = false;
    const firstTouch = () => {
      this.activate();
      if (touched) return;
      touched = true;
      onFirstTouch(IS_HANDHELD);
    };
    addEventListener('touchstart', firstTouch, { passive: true });
    addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch') firstTouch(); }, true);
    // a touchscreen laptop: going back to the keyboard puts the on-screen controls away
    if (!IS_HANDHELD && !force) addEventListener('keydown', () => this.deactivate());
    // keep the page from scrolling, zooming or bouncing (sliders still drag)
    document.addEventListener('touchmove', (e) => { if (e.target.type !== 'range') e.preventDefault(); }, { passive: false });
    for (const type of ['gesturestart', 'dblclick', 'selectstart']) document.addEventListener(type, (e) => e.preventDefault());

    const actions = { pause: onPause, mute: onMute };
    root.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      this.activate();
      const btn = e.target.closest('.tbtn');
      const id = btn?.dataset.b;
      if (id && actions[id]) return; // these act on release, like normal buttons
      const p = { x: e.clientX, y: e.clientY, ox: e.clientX, oy: e.clientY, role: id || (e.target.classList.contains('move') ? 'move' : 'look'), el: btn };
      // dragging turns the view from open space, the scope and the right fire button only
      p.looks = p.role === 'look' || p.role === 'aim' || !!btn?.classList.contains('rfire');
      if (p.role === 'move') {
        if (this.stickId !== null) return;
        this.stickId = e.pointerId;
        this.stickEl.style.left = `${e.clientX}px`;
        this.stickEl.style.top = `${e.clientY}px`;
        this.stickEl.classList.add('on');
        root.classList.add('used');
      } else if (id) {
        btn.classList.add('down');
        if (id === 'aim') this.ads = !this.ads;
        else this.tapped.add(id);
        this.paint();
      }
      this.pointers.set(e.pointerId, p);
    });
    addEventListener('pointermove', (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p) return;
      const dx = e.clientX - p.x, dy = e.clientY - p.y;
      p.x = e.clientX; p.y = e.clientY;
      if (p.role === 'move') this.drag(p);
      else if (p.looks) { this.dx += dx; this.dy += dy; }
    });
    const end = (e) => {
      const p = this.pointers.get(e.pointerId);
      if (!p) return;
      this.pointers.delete(e.pointerId);
      p.el?.classList.remove('down');
      if (p.role === 'move') this.releaseStick();
    };
    addEventListener('pointerup', end);
    addEventListener('pointercancel', end);
    for (const [id, fn] of Object.entries(actions)) {
      root.querySelector(`[data-b="${id}"]`).addEventListener('click', (e) => { e.stopPropagation(); fn(); });
    }
    if (force || IS_HANDHELD || media('(pointer: coarse)')) this.activate();
  }

  drag(p) {
    let dx = p.x - p.ox, dy = p.y - p.oy;
    const d = Math.hypot(dx, dy);
    if (d > RADIUS) { dx *= RADIUS / d; dy *= RADIUS / d; }
    this.knobEl.style.transform = `translate(${dx}px, ${dy}px)`;
    const x = dx / RADIUS, y = dy / RADIUS, m = Math.hypot(x, y);
    const k = m < 0.14 ? 0 : (m - 0.14) / 0.86 / m;
    this.x = x * k; this.y = y * k;
    // hysteresis so a wobbling thumb doesn't flicker in and out of sprint
    this.sprint = -y > (this.sprint ? 0.78 : 0.93);
    this.stickEl.classList.toggle('sprint', this.sprint);
  }

  releaseStick() {
    this.stickId = null; this.x = this.y = 0; this.sprint = false;
    this.stickEl.classList.remove('on', 'sprint');
    this.knobEl.style.transform = '';
  }

  activate() {
    if (this.active) return;
    this.active = true;
    document.body.classList.add('touching');
    this.root.classList.add('on');
    this.onActive(true);
  }

  deactivate() {
    if (!this.active) return;
    this.active = false;
    this.reset();
    document.body.classList.remove('touching');
    this.root.classList.remove('on');
    this.onActive(false);
  }

  /** 'play' shows everything, 'paused' only resume and mute, anything else nothing. */
  setMode(mode) {
    this.mode = mode;
    this.root.dataset.mode = mode;
    const pause = this.root.querySelector('.pause');
    pause.textContent = mode === 'paused' ? '▶' : 'II';
    pause.setAttribute('aria-label', mode === 'paused' ? 'Resume' : 'Pause');
  }

  reset() {
    for (const p of this.pointers?.values() || []) p.el?.classList.remove('down');
    this.pointers.clear();
    this.tapped = new Set();
    this.dx = this.dy = 0;
    this.ads = false;
    this.releaseStick();
    this.paint();
  }

  paint() {
    (this.aimEl ||= this.root.querySelector('.aim')).classList.toggle('lit', this.ads);
  }

  held(id) {
    for (const p of this.pointers.values()) if (p.role === id) return true;
    return false;
  }

  endFrame() { this.tapped.clear(); this.dx = this.dy = 0; }
}
