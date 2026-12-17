/* ================================================================
   ITACHI YOUTUBE THEME - popup script
   Enable/disable the theme + pick the ambient dim level.
   Preferences are saved in chrome.storage.local and pushed live
   to open YouTube tabs.
   License: MIT - see LICENSE (free to use, share, and remix!!)
   ================================================================ */
(() => {
  'use strict';

  const KEY = 'psw_enabled';
  const DIM_KEY = 'psw_ambient_dim';
  const DIM_LEVELS = ['off', 'soft', 'medium', 'strong'];

  const toggle = document.getElementById('psw-toggle');
  const ambient = document.getElementById('psw-ambient');
  const status = document.getElementById('psw-status');

  chrome.storage.local.get({ [KEY]: true, [DIM_KEY]: 'off' }, (res) => {
    toggle.checked = !!res[KEY];
    ambient.value = DIM_LEVELS.includes(res[DIM_KEY]) ? res[DIM_KEY] : 'off';
    render();
  });

  toggle.addEventListener('change', () => {
    chrome.storage.local.set({ [KEY]: toggle.checked });
    render();
  });

  ambient.addEventListener('change', () => {
    chrome.storage.local.set({ [DIM_KEY]: ambient.value });
    render();
  });

  function render() {
    if (toggle.checked) {
      status.textContent =
        'Theme is ON - crows deployed!! · ambient: ' + ambient.value;
    } else {
      status.textContent = 'Theme is OFF - the crows are roosting.';
    }
  }
})();

// ---- Akatsuki clouds (red fill + white outline) drifting behind the UI ----
// Lives in popup.js (not an inline <script>) because the extension
// popup page blocks inline script via its Content-Security-Policy.
(() => {
  'use strict';
  const svg =
    '<svg viewBox="0 0 100 58" width="100%" height="100%" aria-hidden="true">' +
    '<path fill="#b81212" stroke="#fff" stroke-width="4" ' +
    'stroke-linejoin="round" stroke-linecap="round" d="' +
    'M16 40 C8 40 4 34 8 28 C12 22 20 22 24 27 C26 20 36 18 41 24 ' +
    'C45 15 58 15 62 24 C70 18 80 22 78 31 C86 30 90 38 84 43 ' +
    'C80 48 70 48 66 44 C60 50 48 50 43 44 C37 50 26 50 21 44 ' +
    'C19 45 17 45 16 40 Z"/>' +
    '</svg>';
  const layer = document.getElementById('akatsuki');
  if (!layer) return;
  const spots = [
    { t: '8%',  s: 66, d: 26 }, { t: '26%', s: 48, d: 19 },
    { t: '44%', s: 72, d: 31 }, { t: '60%', s: 44, d: 17 },
    { t: '74%', s: 60, d: 24 }, { t: '38%', s: 40, d: 21 },
    { t: '88%', s: 52, d: 28 }, { t: '16%', s: 38, d: 16 }
  ];
  for (const spot of spots) {
    const c = document.createElement('span');
    c.className = 'cloud';
    c.innerHTML = svg;
    c.style.top = spot.t;
    c.style.left = Math.round(-46 + Math.random() * 300) + 'px';
    c.style.width = spot.s + 'px';
    c.style.height = Math.round(spot.s * 0.58) + 'px';
    c.style.animationDuration = spot.d + 's';
    c.style.animationDelay = (-Math.random() * spot.d).toFixed(1) + 's';
    layer.appendChild(c);
  }
})();
