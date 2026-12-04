/**
 * On-screen controls: a floating joystick on the left half, drag-to-look on the right,
 * an Xbox-style diamond (A jump, B crouch, X reload, Y sprint), FIRE and AIM.
 * Modelled on the touch layer of Mall of the Dead.
 */
const media = (q) => !!window.matchMedia?.(q).matches;
export const IS_HANDHELD = media('(hover: none) and (pointer: coarse)');
const RADIUS = 52;

const face = (id, letter, label) => `<div class="tbtn face f-${id}" data-b="${id}"><b>${letter}</b><span>${label}</span></div>`;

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
      <div class="tbtn fire" data-b="fire"><svg viewBox="0 0 24 24"><path d="M12 2c2.4 2.2 3.2 5 3.2 8v7H8.800v-7c0-3 .8-5.800 3.200-8zM8.800 19h6.400v3H8.800z"/></svg><span>FIRE</span></div>
      <div class="tbtn aim" data-b="aim"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="6.500" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 1v7M12 16v7M1 12h7M16 12h7" stroke="currentColor" stroke-width="2"/></svg><span>AIM</span></div>
      ${face('y', 'Y', 'SPRINT')}${face('x', 'X', 'RELOAD')}${face('b', 'B', 'SLIDE')}${face('a', 'A', 'JUMP')}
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
        if (id === 'y') this.ads = false;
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
      else if (p.role === 'look' || p.role === 'fire' || p.role === 'aim') { this.dx += dx; this.dy += dy; }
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

  paint(sprintOn = this.sprintShown) {
    this.sprintShown = !!sprintOn;
    this.root.querySelector('.aim').classList.toggle('lit', this.ads);
    this.root.querySelector('.f-y').classList.toggle('lit', this.sprintShown);
  }

  held(id) {
    for (const p of this.pointers.values()) if (p.role === id) return true;
    return false;
  }

  endFrame() { this.tapped.clear(); this.dx = this.dy = 0; }
}
