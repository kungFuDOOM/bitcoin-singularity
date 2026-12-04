const key = (k) => `<kbd>${k}</kbd>`;
const pb = (k) => `<i class="pb ${k.length === 1 ? k.toLowerCase() : 'wide'}">${k}</i>`;

const LISTS = {
  kb: {
    reload: 'PRESS R TO RELOAD',
    deploy: 'CLICK TO DEPLOY', resume: 'CLICK TO RESUME', restart: 'RESTART MISSION',
    controls: [[key('W A S D'), 'Move'], [key('MOUSE'), 'Aim'], [key('LMB'), 'Fire'], [key('RMB'), 'Aim sights'], [key('SHIFT'), 'Sprint'], [key('SPACE'), 'Jump'], [key('C'), 'Crouch / slide'], [key('R'), 'Reload'], [key('ESC'), 'Pause'], [key('M'), 'Mute']],
  },
  pad: {
    reload: `PRESS ${pb('X')} TO RELOAD`,
    deploy: `${pb('A')} DEPLOY`, resume: `${pb('A')} RESUME`, restart: `${pb('A')} RESTART MISSION`,
    controls: [[pb('LS'), 'Move'], [pb('RS'), 'Look'], [pb('RT'), 'Fire'], [pb('LT'), 'Aim sights'], [pb('A'), 'Jump'], [pb('B'), 'Crouch / slide'], [pb('X'), 'Reload'], [`${pb('Y')}${pb('L3')}`, 'Sprint'], [pb('MENU'), 'Pause'], [pb('VIEW'), 'Mute']],
  },
  touch: {
    reload: `TAP ${pb('X')} TO RELOAD`,
    deploy: 'TAP TO DEPLOY', resume: 'TAP TO RESUME', restart: 'RESTART MISSION',
    controls: [['<kbd>LEFT THUMB</kbd>', 'Move, push far to sprint'], ['<kbd>RIGHT THUMB</kbd>', 'Drag to look'], ['<kbd>FIRE</kbd>', 'Shoot'], ['<kbd>AIM</kbd>', 'Sights'], [pb('A'), 'Jump'], [pb('B'), 'Crouch / slide'], [pb('X'), 'Reload'], [pb('Y'), 'Sprint']],
  },
};

/** Swaps every on-screen button prompt to match the control scheme. */
export function applyScheme(scheme, hud) {
  const s = LISTS[scheme];
  const html = s.controls.map(([k, what]) => `<span>${k} ${what}</span>`).join('');
  for (const el of document.querySelectorAll('.controls')) el.innerHTML = html;
  for (const id of ['deploy', 'resume', 'restart']) document.getElementById(id).innerHTML = s[id];
  hud.prompt.reload = s.reload;
  document.body.dataset.scheme = scheme;
}

let timer = 0;
export function notice(text) {
  const el = document.getElementById('notice');
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => el.classList.remove('show'), 2600);
}
