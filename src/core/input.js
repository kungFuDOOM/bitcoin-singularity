import { clamp } from './utils.js';
import { settings } from './settings.js';
import { PAD } from './gamepad.js';

const MOUSE_RAD = 0.0022; // radians per count at sensitivity 1
const TOUCH_RAD = 0.0056; // radians per CSS pixel dragged
const PAD_YAW = 3.1, PAD_PITCH = 2.1; // radians per second at full deflection

export const idleCommand = () => ({
  forward: 0, strafe: 0, sprint: false, sprintToggle: false, crouch: false, crouchPressed: false, crouchToggle: false,
  jump: false, reload: false, fire: false, firePressed: false, ads: false, lookX: 0, lookY: 0, padX: 0, padY: 0,
});

/** Maps keyboard, mouse, touch and gamepad to one command; gameplay never reads raw events. */
export class Input {
  constructor(element, { touch, pad }) {
    this.el = element;
    this.touch = touch;
    this.pad = pad;
    this.keys = new Set();
    this.mouse = { dx: 0, dy: 0, fire: false, ads: false };
    this.pressed = new Set();
    this.enabled = false;
    this.state = idleCommand();
    this.lastDevice = 'kb';
    addEventListener('keydown', (e) => {
      if (this.enabled && ['Space', 'Tab'].includes(e.code)) e.preventDefault();
      if (!e.repeat) this.pressed.add(e.code);
      this.keys.add(e.code);
      this.lastDevice = 'kb';
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => this.reset());
    addEventListener('mousemove', (e) => {
      if (!this.enabled || !this.locked) return;
      // some browsers emit a huge spike right after locking
      if (Math.abs(e.movementX) > 900 || Math.abs(e.movementY) > 900) return;
      this.mouse.dx += e.movementX; this.mouse.dy += e.movementY;
    });
    element.addEventListener('mousedown', (e) => {
      if (!this.enabled) return;
      this.lastDevice = 'kb';
      if (e.button === 0) { this.mouse.fire = true; this.pressed.add('Fire'); }
      if (e.button === 2) this.mouse.ads = true;
    });
    addEventListener('mouseup', (e) => {
      if (e.button === 0) this.mouse.fire = false;
      if (e.button === 2) this.mouse.ads = false;
    });
    addEventListener('contextmenu', (e) => e.preventDefault());
  }

  get locked() { return document.pointerLockElement === this.el; }

  /** Locks the pointer, asking for unaccelerated 1:1 movement where the browser offers it. */
  lock() {
    if (this.touch.active) return;
    const plain = () => { try { this.el.requestPointerLock?.()?.catch?.(() => {}); } catch { /* unavailable: keep playing */ } };
    try { this.el.requestPointerLock?.({ unadjustedMovement: true })?.catch?.((err) => { if (err?.name === 'NotSupportedError') plain(); }); }
    catch { plain(); }
  }

  down(...codes) { return codes.some((c) => this.keys.has(c)); }
  hit(code) { return this.pressed.has(code); }

  /** Builds this frame's network-friendly command. Look values are radians. */
  command(dt) {
    const k = (...c) => (this.down(...c) ? 1 : 0);
    const t = this.touch, g = this.pad, s = settings.sensitivity;
    const gp = (b) => g.pressed.has(b), gh = (b) => g.held.has(b), tp = (b) => t.tapped.has(b);
    if (g.held.size || g.move[0] || g.move[1] || g.look[0] || g.look[1]) this.lastDevice = 'pad';
    else if (t.pointers.size || t.tapped.size) this.lastDevice = 'touch';
    const boost = 1 + g.boost * 0.35;
    this.state = {
      forward: clamp(k('KeyW', 'ArrowUp') - k('KeyS', 'ArrowDown') - g.move[1] - t.y, -1, 1),
      strafe: clamp(k('KeyD', 'ArrowRight') - k('KeyA', 'ArrowLeft') + g.move[0] + t.x, -1, 1),
      sprint: !!k('ShiftLeft', 'ShiftRight') || t.sprint,
      sprintToggle: gp(PAD.Y) || gp(PAD.L3) || tp('y'),
      crouch: !!k('KeyC'), // not Ctrl: Ctrl+W would close the tab
      crouchPressed: this.hit('KeyC'),
      crouchToggle: gp(PAD.B) || tp('b'),
      jump: this.hit('Space') || gp(PAD.A) || tp('a'),
      reload: this.hit('KeyR') || gp(PAD.X) || tp('x'),
      fire: this.mouse.fire || this.hit('Fire') || gh(PAD.RT) || t.held('fire') || tp('fire'),
      firePressed: this.hit('Fire') || gp(PAD.RT) || tp('fire'),
      ads: this.mouse.ads || gh(PAD.LT) || t.ads,
      lookX: (this.mouse.dx * MOUSE_RAD + t.dx * TOUCH_RAD) * s,
      lookY: (this.mouse.dy * MOUSE_RAD + t.dy * TOUCH_RAD) * s,
      padX: g.look[0] * PAD_YAW * boost * s * dt,
      padY: g.look[1] * PAD_PITCH * s * dt,
    };
    return this.state;
  }

  endFrame() { this.pressed.clear(); this.mouse.dx = this.mouse.dy = 0; this.touch.endFrame(); this.pad.pressed.clear(); }

  reset() {
    this.keys.clear(); this.mouse.fire = this.mouse.ads = false;
    this.touch.reset();
    this.state = idleCommand();
    this.endFrame();
  }
}
