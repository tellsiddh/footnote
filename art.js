window.ART = {
  'command-key': {
    tile: '#cfe3ff',
    hint: 'Press the key',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A keyboard key with the command symbol">
      <ellipse cx="200" cy="262" rx="110" ry="12" fill="#1d1b18" opacity=".12"/>
      <rect x="110" y="96" width="180" height="150" rx="30" fill="#8fb0ee" stroke="#1d1b18" stroke-width="5"/>
      <g class="press">
        <rect x="110" y="80" width="180" height="150" rx="30" fill="#fff" stroke="#1d1b18" stroke-width="5"/>
        <path d="M128 98h40" stroke="#e8f0ff" stroke-width="6" stroke-linecap="round"/>
        <g transform="translate(200 155) scale(.62) translate(-200 -200)" fill="none" stroke="#1d1b18" stroke-width="13" stroke-linejoin="round">
          <path d="M176 240V160A16 16 0 1 0 160 176H240A16 16 0 1 0 224 160V240A16 16 0 1 0 240 224H160A16 16 0 1 0 176 240Z"/>
        </g>
      </g>
      <g class="spark" stroke="#ff5a3c" stroke-width="5" stroke-linecap="round">
        <path d="M306 74l16-16M314 104h22M290 56l4-22"/>
      </g>
    </svg>`
  },
  'round-windows': {
    tile: '#e3d7ff',
    hint: 'Slide the shade',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="An airplane window with a sliding shade and a drifting cloud">
      <defs><clipPath id="win"><rect x="158" y="72" width="84" height="156" rx="42"/></clipPath></defs>
      <rect x="64" y="30" width="272" height="240" rx="28" fill="#fbf8f3" stroke="#1d1b18" stroke-width="5"/>
      <rect x="140" y="54" width="120" height="192" rx="60" fill="#d8d2c8" stroke="#1d1b18" stroke-width="5"/>
      <g clip-path="url(#win)">
        <rect x="150" y="60" width="100" height="180" fill="#8ec5ff"/>
        <circle cx="222" cy="104" r="14" fill="#ffd36b"/>
        <g class="cloud"><ellipse cx="190" cy="180" rx="26" ry="11" fill="#fff"/><ellipse cx="206" cy="172" rx="16" ry="11" fill="#fff"/></g>
        <g class="shade"><rect x="150" y="-40" width="100" height="160" fill="#fff4dd"/><path d="M150 120h100" stroke="#1d1b18" stroke-width="5"/><rect x="190" y="112" width="20" height="10" rx="5" fill="#1d1b18"/></g>
      </g>
      <rect x="158" y="72" width="84" height="156" rx="42" fill="none" stroke="#1d1b18" stroke-width="5"/>
    </svg>`
  },
  'pen-cap': {
    tile: '#ffd8c2',
    hint: 'Pop the cap',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A ballpoint pen whose cap pops off with puffs of air">
      <ellipse cx="200" cy="272" rx="50" ry="8" fill="#1d1b18" opacity=".12"/>
      <rect x="178" y="128" width="44" height="140" rx="10" fill="#fff" stroke="#1d1b18" stroke-width="5"/>
      <path d="M200 140v116" stroke="#4f7cff" stroke-width="6" stroke-linecap="round"/>
      <circle cx="214" cy="212" r="4" fill="#1d1b18"/>
      <g class="puff" fill="#fff" stroke="#1d1b18" stroke-width="4">
        <circle cx="186" cy="46" r="7"/><circle cx="212" cy="34" r="9"/><circle cx="232" cy="52" r="6"/>
      </g>
      <g class="cap">
        <path d="M174 150V84q0-26 26-26t26 26v66z" fill="#4f7cff" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
        <rect x="224" y="78" width="14" height="64" rx="7" fill="#3a62e0" stroke="#1d1b18" stroke-width="5"/>
        <circle cx="200" cy="64" r="5" fill="#ffd8c2" stroke="#1d1b18" stroke-width="3"/>
        <path d="M186 90q2-14 12-18" fill="none" stroke="#9db6ff" stroke-width="5" stroke-linecap="round"/>
      </g>
    </svg>`
  },
  'watch-pocket': {
    tile: '#cdeedd',
    hint: 'Pull out the watch',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="Jeans with a small watch pocket and a pocket watch">
      <rect x="66" y="40" width="268" height="230" rx="22" fill="#5b7fd6" stroke="#1d1b18" stroke-width="5"/>
      <path d="M66 72h268" stroke="#1d1b18" stroke-width="5"/>
      <path d="M80 60h240" stroke="#ffd36b" stroke-width="3" stroke-dasharray="8 6"/>
      <path d="M104 72q30 120 230 150" fill="none" stroke="#1d1b18" stroke-width="5"/>
      <path d="M116 76q30 106 218 134" fill="none" stroke="#ffd36b" stroke-width="3" stroke-dasharray="8 6"/>
      <g class="watch">
        <path d="M250 96q-40 -36 -110 -26" fill="none" stroke="#ffd36b" stroke-width="4" stroke-dasharray="5 4"/>
        <circle cx="250" cy="104" r="28" fill="#ffd36b" stroke="#1d1b18" stroke-width="5"/>
        <circle cx="250" cy="104" r="19" fill="#fff" stroke="#1d1b18" stroke-width="3"/>
        <path d="M250 104v-12M250 104l8 5" stroke="#1d1b18" stroke-width="3" stroke-linecap="round"/>
        <rect x="244" y="70" width="12" height="8" rx="3" fill="#ffd36b" stroke="#1d1b18" stroke-width="3"/>
      </g>
      <path d="M210 112h80v52q-40 14-80 0z" fill="#6a8de0" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
      <path d="M218 120h64v38q-32 10-64 0z" fill="none" stroke="#ffd36b" stroke-width="3" stroke-dasharray="7 5"/>
      <g fill="#e08a4a" stroke="#1d1b18" stroke-width="3"><circle cx="212" cy="114" r="6"/><circle cx="288" cy="114" r="6"/><circle cx="106" cy="78" r="6"/></g>
    </svg>`
  },
  'tittle': {
    tile: '#ffd1dc',
    hint: 'Bounce the dot',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A row of strokes with one marked as an i by a bouncing dot">
      <g fill="#1d1b18" opacity=".14">
        <rect x="62" y="150" width="20" height="100" rx="10"/><rect x="96" y="150" width="20" height="100" rx="10"/><rect x="130" y="150" width="20" height="100" rx="10"/>
        <rect x="250" y="150" width="20" height="100" rx="10"/><rect x="284" y="150" width="20" height="100" rx="10"/><rect x="318" y="150" width="20" height="100" rx="10"/>
      </g>
      <ellipse class="shadow" cx="200" cy="264" rx="34" ry="6" fill="#1d1b18" opacity=".12"/>
      <rect x="180" y="130" width="40" height="124" rx="20" fill="#fff" stroke="#1d1b18" stroke-width="5"/>
      <g class="dot"><circle cx="200" cy="86" r="24" fill="#ff5a3c" stroke="#1d1b18" stroke-width="5"/><circle cx="192" cy="78" r="6" fill="#ff9a85"/></g>
    </svg>`
  },
  'save-icon': {
    tile: '#ffeaa0',
    hint: 'Slide the shutter',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A floppy disk whose metal shutter slides open">
      <ellipse cx="200" cy="270" rx="96" ry="9" fill="#1d1b18" opacity=".12"/>
      <path d="M112 40h156l20 20v200H112z" fill="#3d3a45" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
      <rect x="214" y="52" width="26" height="54" rx="4" fill="#8b5e3c"/>
      <g class="shutter">
        <rect x="160" y="40" width="96" height="74" rx="4" fill="#c9ced6" stroke="#1d1b18" stroke-width="5"/>
        <rect x="216" y="52" width="22" height="50" rx="3" fill="#3d3a45"/>
      </g>
      <rect x="134" y="142" width="132" height="104" rx="8" fill="#fff" stroke="#1d1b18" stroke-width="5"/>
      <path d="M152 172h96M152 194h96M152 216h60" stroke="#9bb8ff" stroke-width="5" stroke-linecap="round"/>
    </svg>`
  },
  'golf-dimples': {
    tile: '#cdeedd',
    hint: 'Take the shot',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A dimpled golf ball on a tee that flies toward a flag">
      <path d="M0 246q200-34 400 0v60H0z" fill="#8fd3a8" stroke="#1d1b18" stroke-width="5"/>
      <path d="M330 222V96" stroke="#1d1b18" stroke-width="5" stroke-linecap="round"/>
      <path d="M332 98l44 16-44 16z" fill="#ff5a3c" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
      <ellipse cx="330" cy="226" rx="14" ry="4" fill="#1d1b18"/>
      <path class="trail" d="M200 190q60-130 128 20" fill="none" stroke="#1d1b18" stroke-width="4" stroke-dasharray="4 10" stroke-linecap="round"/>
      <path d="M188 222h24l-8 6v20h-8v-20z" fill="#ff5a3c" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
      <g class="ball">
        <circle cx="200" cy="196" r="26" fill="#fff" stroke="#1d1b18" stroke-width="5"/>
        <g fill="#e2ddd4">${[[190,186],[204,182],[214,192],[192,200],[206,198],[198,210],[212,206],[186,212]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2"/>`).join('')}</g>
      </g>
    </svg>`
  },
  'window-hole': {
    tile: '#cfe3ff',
    hint: 'Let the air through',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A three-pane airplane window with a tiny hole letting air through">
      <rect x="118" y="30" width="164" height="240" rx="78" fill="#d8d2c8" stroke="#1d1b18" stroke-width="5"/>
      <rect x="136" y="48" width="128" height="204" rx="62" fill="#8ec5ff" stroke="#1d1b18" stroke-width="4"/>
      <rect x="146" y="58" width="108" height="184" rx="54" fill="#fff" fill-opacity=".35" stroke="#1d1b18" stroke-width="3"/>
      <rect x="156" y="68" width="88" height="164" rx="44" fill="#fff" fill-opacity=".25" stroke="#1d1b18" stroke-width="3" stroke-dasharray="6 6"/>
      <circle cx="200" cy="212" r="5" fill="#1d1b18"/>
      <g class="air" fill="#fff" stroke="#1d1b18" stroke-width="2.5"><circle cx="200" cy="200" r="4"/><circle cx="196" cy="186" r="3"/><circle cx="204" cy="172" r="3.5"/></g>
      <path d="M210 216q40 20 76 10" fill="none" stroke="#1d1b18" stroke-width="3" stroke-linecap="round"/>
      <text x="292" y="232" font-family="DM Sans, system-ui, sans-serif" font-size="17" font-weight="700" fill="#1d1b18">tiny hole</text>
    </svg>`
  },
  'at-sign': {
    tile: '#ffeaa0',
    hint: 'Nudge the snail',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A snail whose shell is an at sign">
      <ellipse cx="200" cy="258" rx="130" ry="8" fill="#1d1b18" opacity=".12"/>
      <g class="snail">
        <path d="M96 160q4-24 22-24t22 24v58h-44z" fill="#ffd36b" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
        <rect x="80" y="212" width="236" height="36" rx="18" fill="#ffd36b" stroke="#1d1b18" stroke-width="5"/>
        <path d="M108 140l-12-36M128 140l10-36" stroke="#1d1b18" stroke-width="4" stroke-linecap="round"/>
        <circle cx="95" cy="100" r="7" fill="#1d1b18"/><circle cx="139" cy="100" r="7" fill="#1d1b18"/>
        <path d="M108 176q10 8 20 0" fill="none" stroke="#1d1b18" stroke-width="4" stroke-linecap="round"/>
        <text x="236" y="224" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-size="200" font-weight="700" fill="#ff5a3c" stroke="#1d1b18" stroke-width="5" paint-order="stroke">@</text>
      </g>
    </svg>`
  },
  'ykk-zipper': {
    tile: '#ffd1dc',
    hint: 'Pull the zip',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A zipper with a YKK pull that slides down">
      <rect x="104" y="20" width="90" height="270" rx="10" fill="#5b7fd6" stroke="#1d1b18" stroke-width="5"/>
      <rect x="206" y="20" width="90" height="270" rx="10" fill="#5b7fd6" stroke="#1d1b18" stroke-width="5"/>
      <g fill="#e6c15a" stroke="#1d1b18" stroke-width="2.5">${Array.from({ length: 17 }, (_, i) => `<rect x="182" y="${26 + i * 15}" width="20" height="8" rx="3"/><rect x="198" y="${33 + i * 15}" width="20" height="8" rx="3"/>`).join('')}</g>
      <g class="slider">
        <rect x="180" y="40" width="40" height="44" rx="12" fill="#d2d6de" stroke="#1d1b18" stroke-width="5"/>
        <rect x="186" y="78" width="28" height="70" rx="12" fill="#f1f2f5" stroke="#1d1b18" stroke-width="5"/>
        <text x="200" y="122" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-size="11" font-weight="700" fill="#1d1b18">YKK</text>
      </g>
    </svg>`
  },
  'bubble-wrap': {
    tile: '#e3d7ff',
    hint: 'Pop them all',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A sheet of bubble wrap whose bubbles pop">
      <rect x="66" y="46" width="268" height="208" rx="18" fill="#f4f6ff" stroke="#1d1b18" stroke-width="5"/>
      ${Array.from({ length: 20 }, (_, i) => { const x = 104 + (i % 5) * 48, y = 84 + Math.floor(i / 5) * 44; return `<g class="bub" style="--d:${(i * 37 % 20) * 40}ms"><circle cx="${x}" cy="${y}" r="18" fill="#fff" stroke="#1d1b18" stroke-width="3.5"/><circle cx="${x - 6}" cy="${y - 6}" r="4" fill="#dfe6ff"/></g>`; }).join('')}
    </svg>`
  },
  'power-symbol': {
    tile: '#ffd8c2',
    hint: 'Switch it on',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A round power button that lights up">
      <ellipse cx="200" cy="262" rx="96" ry="10" fill="#1d1b18" opacity=".12"/>
      <circle cx="200" cy="150" r="104" fill="#fff" stroke="#1d1b18" stroke-width="5"/>
      <circle class="glow" cx="200" cy="150" r="86" fill="none" stroke="#3ddc84" stroke-width="12"/>
      <g class="knob">
        <circle cx="200" cy="150" r="72" fill="#ece6dc" stroke="#1d1b18" stroke-width="5"/>
        <path d="M219.5 122.1A34 34 0 1 1 180.5 122.1M200 106V148" fill="none" stroke="#1d1b18" stroke-width="12" stroke-linecap="round"/>
      </g>
    </svg>`
  },
  'ok-word': {
    tile: '#ffd1dc',
    hint: 'Say OK',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A speech bubble that says OK">
      <g class="wobble">
        <path d="M130 56h140a40 40 0 0 1 40 40v70a40 40 0 0 1-40 40h-90l-42 36 8-36h-16a40 40 0 0 1-40-40V96a40 40 0 0 1 40-40z" fill="#fff" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
        <text x="200" y="168" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-weight="600" font-size="96" fill="#1d1b18">OK</text>
      </g>
      <g stroke="#ff5a3c" stroke-width="5" stroke-linecap="round"><path d="M322 64l18-14M330 100h22M70 70l-16-12"/></g>
    </svg>`
  },
  'velcro': {
    tile: '#ffeaa0',
    hint: 'Drop the burr',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A spiky burr dropping onto a strip of looped fabric">
      <rect x="60" y="200" width="280" height="56" rx="12" fill="#5b7fd6" stroke="#1d1b18" stroke-width="5"/>
      <path d="${Array.from({ length: 15 }, (_, i) => `M${76 + i * 18} 202q6-16 12 0`).join('')}" fill="none" stroke="#ffd36b" stroke-width="3.5" stroke-linecap="round"/>
      <g class="burr">
        <g stroke="#1d1b18" stroke-width="4" stroke-linecap="round" fill="none">${Array.from({ length: 14 }, (_, i) => { const a = i / 14 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return `<path d="M${200 + c * 38} ${100 + s * 38}L${200 + c * 56} ${100 + s * 56}q${-s * 6} ${c * 6} ${-c * 6} ${-s * 6}"/>`; }).join('')}</g>
        <circle cx="200" cy="100" r="40" fill="#8cc56a" stroke="#1d1b18" stroke-width="5"/>
        <circle cx="186" cy="88" r="9" fill="#b6e09a"/>
      </g>
    </svg>`
  },
  'post-it': {
    tile: '#cfe3ff',
    hint: 'Peel one off',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A stack of yellow sticky notes with the top one peeling up">
      <ellipse cx="204" cy="252" rx="96" ry="9" fill="#1d1b18" opacity=".12"/>
      <rect x="132" y="92" width="140" height="140" rx="4" fill="#f5cf3c" stroke="#1d1b18" stroke-width="5" transform="rotate(6 202 162)"/>
      <rect x="130" y="86" width="140" height="140" rx="4" fill="#ffe066" stroke="#1d1b18" stroke-width="5" transform="rotate(-3 200 156)"/>
      <g class="peel">
        <rect x="128" y="80" width="140" height="140" rx="4" fill="#fff07a" stroke="#1d1b18" stroke-width="5"/>
        <rect x="128" y="80" width="140" height="24" rx="4" fill="#ffe066"/>
        <path d="M150 136h96M150 160h96M150 184h60" stroke="#c9a52a" stroke-width="5" stroke-linecap="round"/>
      </g>
    </svg>`
  },
  'corn-flakes': {
    tile: '#ffd8c2',
    hint: 'Shake the bowl',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A bowl of corn flakes with flakes jumping out">
      <ellipse cx="200" cy="262" rx="110" ry="10" fill="#1d1b18" opacity=".12"/>
      <g class="flakes" fill="#f2b544" stroke="#1d1b18" stroke-width="3.5" stroke-linejoin="round">
        <path d="M150 140l22-16 20 8-6 18-26 4z"/><path d="M196 126l24-8 14 14-14 14-20-6z"/><path d="M238 142l20-12 18 10-8 16-22-2z"/><path d="M176 112l14-12 16 4-2 14-18 2z"/>
      </g>
      <path d="M90 156A110 100 0 0 0 310 156Z" fill="#fff" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
      <path d="M110 190q90 40 180 0" fill="none" stroke="#9bb8ff" stroke-width="6" stroke-linecap="round"/>
      <rect x="300" y="96" width="14" height="96" rx="7" transform="rotate(30 307 144)" fill="#c9ced6" stroke="#1d1b18" stroke-width="4"/>
    </svg>`
  },
  'hollywood-sign': {
    tile: '#e3d7ff',
    hint: 'Drop the LAND',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A hillside sign reading HOLLYWOODLAND whose last four letters fall away">
      <circle cx="330" cy="70" r="26" fill="#ffd36b"/>
      <path d="M0 300V170q100-70 220-40t180 50v120z" fill="#b5c98a" stroke="#1d1b18" stroke-width="5"/>
      <path d="M0 300v-70q120-40 230-10t170 30v50z" fill="#93b06a"/>
      <g font-family="DM Sans, system-ui, sans-serif" font-weight="700" font-size="36" fill="#fff" stroke="#1d1b18" stroke-width="4.5" paint-order="stroke" text-anchor="middle">
        <text x="34" y="204" textLength="236" lengthAdjust="spacing" text-anchor="start">HOLLYWOOD</text>
        <g class="land"><text x="282" y="214" textLength="96" lengthAdjust="spacing" text-anchor="start">LAND</text></g>
      </g>
    </svg>`
  },
  'slinky': {
    tile: '#cdeedd',
    hint: 'Send it down the stairs',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A Slinky flipping down a step">
      <path d="M30 140h160v60h180v70H30z" fill="#f4efe6" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
      <path d="M30 140h160M190 200h180" stroke="#d8cfbf" stroke-width="6"/>
      <g class="slink" fill="none" stroke="#1d1b18" stroke-width="4">
        ${Array.from({ length: 8 }, (_, i) => `<ellipse cx="110" cy="${132 - i * 7}" rx="34" ry="9" fill="#c9ced6"/>`).join('')}
      </g>
    </svg>`
  },
  'barcode': {
    tile: '#ffeaa0',
    hint: 'Scan it',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A barcode on a sandy beach with a red scanner line sweeping over it">
      <path d="M0 230q100-24 200 0t200 0v70H0z" fill="#f2cf7a"/>
      <g fill="#e0b85c">${[[60, 262], [140, 250], [250, 270], [330, 256]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
      <rect x="104" y="58" width="192" height="148" rx="12" fill="#fff" stroke="#1d1b18" stroke-width="5"/>
      <g fill="#1d1b18">${(x => [5, 2, 7, 3, 2, 5, 2, 3, 7, 2, 4, 3, 2, 6, 3, 2, 4, 6, 2, 5].map(w => { const r = `<rect x="${x}" y="74" width="${w}" height="92"/>`; x += w + 4; return r; }).join(''))(122)}</g>
      <text x="200" y="192" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-weight="700" font-size="15" letter-spacing="2" fill="#1d1b18">0 12345 67890 5</text>
      <rect class="laser" x="92" y="74" width="216" height="5" rx="2.5" fill="#ff3b30"/>
      <text class="beep" x="318" y="62" font-family="DM Sans, system-ui, sans-serif" font-weight="700" font-size="22" fill="#ff5a3c">beep!</text>
    </svg>`
  },
  'super-soaker': {
    tile: '#cfe3ff',
    hint: 'Pull the trigger',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A chunky water gun firing a jet of water">
      <path class="jet" d="M292 138q50-8 96 34" fill="none" stroke="#4f8dff" stroke-width="10" stroke-linecap="round"/>
      <g class="drip" style="--d:.2s" fill="#4f8dff"><circle cx="352" cy="170" r="5"/><circle cx="372" cy="188" r="4"/></g>
      <rect x="146" y="70" width="80" height="54" rx="24" fill="#ff9a3c" stroke="#1d1b18" stroke-width="5"/>
      <path d="M162 84q10-6 22-4" fill="none" stroke="#ffc58f" stroke-width="5" stroke-linecap="round"/>
      <rect x="118" y="146" width="38" height="82" rx="14" transform="rotate(14 137 187)" fill="#8cc56a" stroke="#1d1b18" stroke-width="5"/>
      <rect x="92" y="116" width="196" height="44" rx="22" fill="#8cc56a" stroke="#1d1b18" stroke-width="5"/>
      <rect x="200" y="156" width="70" height="22" rx="11" fill="#ffd36b" stroke="#1d1b18" stroke-width="5"/>
      <rect x="280" y="126" width="16" height="24" rx="5" fill="#ffd36b" stroke="#1d1b18" stroke-width="4"/>
      <path d="M110 128h60" stroke="#b6e09a" stroke-width="5" stroke-linecap="round"/>
    </svg>`
  },
  'computer-bug': {
    tile: '#e3d7ff',
    hint: 'Wake the moth',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A logbook page with a moth taped to it">
      <rect x="86" y="34" width="228" height="232" rx="8" fill="#fffdf6" stroke="#1d1b18" stroke-width="5"/>
      <path d="${Array.from({ length: 9 }, (_, i) => `M104 ${64 + i * 22}h192`).join('')}" stroke="#d6e2f5" stroke-width="2"/>
      <path d="M120 34v232" stroke="#ffb3a7" stroke-width="2"/>
      <g class="moth">
        <path class="wing wl" d="M198 128q-46-40-60-4q-4 26 30 30q-26 8-16 26q14 14 46-30z" fill="#c9ad86" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
        <path class="wing wr" d="M202 128q46-40 60-4q4 26-30 30q26 8 16 26q-14 14-46-30z" fill="#c9ad86" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="200" cy="140" rx="7" ry="26" fill="#6b5640" stroke="#1d1b18" stroke-width="3"/>
        <path d="M197 116q-8-14-16-16M203 116q8-14 16-16" fill="none" stroke="#1d1b18" stroke-width="3" stroke-linecap="round"/>
      </g>
      <rect x="146" y="150" width="108" height="20" rx="3" fill="#ffe59a" opacity=".75" transform="rotate(-6 200 160)"/>
      <text x="200" y="228" text-anchor="middle" font-family="Fraunces, Georgia, serif" font-style="italic" font-size="13" textLength="196" lengthAdjust="spacingAndGlyphs" fill="#1d1b18">First actual case of bug being found.</text>
    </svg>`
  },
  'microwave': {
    tile: '#ffd8c2',
    hint: 'Turn it on',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A microwave oven with popcorn popping inside">
      <ellipse cx="200" cy="252" rx="130" ry="9" fill="#1d1b18" opacity=".12"/>
      <rect x="64" y="64" width="272" height="176" rx="18" fill="#f4f1ea" stroke="#1d1b18" stroke-width="5"/>
      <rect x="84" y="84" width="176" height="136" rx="10" fill="#3d3a45" stroke="#1d1b18" stroke-width="4"/>
      <rect class="glow" x="90" y="90" width="164" height="124" rx="8" fill="#ffd36b" opacity="0"/>
      <ellipse cx="172" cy="200" rx="56" ry="8" fill="#c9ced6" opacity=".6"/>
      <g class="flakes" fill="#fffaf0" stroke="#1d1b18" stroke-width="3">
        <path d="M150 180q-8-12 4-16q6-10 16-2q12 0 8 12q-6 12-18 8q-6 4-10-2z"/><path d="M186 176q-6-10 4-14q8-8 16 0q10 2 6 12q-6 10-16 6z"/><path d="M168 156q-4-10 6-12q8-6 14 2q6 8-2 12q-10 6-18-2z"/>
      </g>
      <circle cx="298" cy="112" r="16" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
      <path d="M298 112l6-9" stroke="#1d1b18" stroke-width="4" stroke-linecap="round"/>
      <g fill="#fff" stroke="#1d1b18" stroke-width="3">${[148, 172, 196].map(y => `<rect x="282" y="${y}" width="32" height="14" rx="5"/>`).join('')}</g>
    </svg>`
  },
  'popsicle': {
    tile: '#cdeedd',
    hint: 'Let it melt',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="An ice pop on a stick dripping as it melts">
      <ellipse cx="200" cy="272" rx="60" ry="7" fill="#1d1b18" opacity=".12"/>
      <rect x="187" y="188" width="26" height="78" rx="12" fill="#e8c79a" stroke="#1d1b18" stroke-width="5"/>
      <path d="M148 206V96a52 52 0 0 1 104 0v110z" fill="#ff7a8a" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
      <path d="M200 44a52 52 0 0 1 52 52v110h-52z" fill="#ff5f73"/>
      <path d="M148 206V96a52 52 0 0 1 104 0v110z" fill="none" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
      <path d="M166 92q2-24 20-32" fill="none" stroke="#ffc2ca" stroke-width="7" stroke-linecap="round"/>
      <g fill="#ff7a8a" stroke="#1d1b18" stroke-width="3">
        <circle class="drip" style="--d:0s" cx="160" cy="214" r="6"/><circle class="drip" style="--d:.5s" cx="236" cy="214" r="5"/><circle class="drip" style="--d:.9s" cx="186" cy="214" r="4"/>
      </g>
    </svg>`
  },
  'chocolate-chip-cookie': {
    tile: '#ffd1dc',
    hint: 'Take a bite',
    svg: `<svg viewBox="0 0 400 300" role="img" aria-label="A chocolate chip cookie that loses a bite">
      <ellipse cx="204" cy="260" rx="92" ry="9" fill="#1d1b18" opacity=".12"/>
      <circle cx="200" cy="150" r="96" fill="#e0a35c" stroke="#1d1b18" stroke-width="5"/>
      <circle cx="200" cy="150" r="80" fill="none" stroke="#efbd7c" stroke-width="6" stroke-dasharray="20 30" stroke-linecap="round"/>
      <g fill="#5b3a24" stroke="#1d1b18" stroke-width="2.5" stroke-linejoin="round">
        ${[[160, 110], [220, 100], [180, 160], [240, 170], [150, 196], [214, 214], [256, 132], [130, 148]].map(([x, y], i) => `<path d="M${x} ${y}l${10 + i % 3 * 2} -6 6 12 -12 6z"/>`).join('')}
      </g>
      <g class="bite" fill="#ffd1dc"><circle cx="280" cy="84" r="26"/><circle cx="296" cy="118" r="20"/><circle cx="252" cy="62" r="20"/></g>
      <g class="drip" style="--d:.1s" fill="#e0a35c" stroke="#1d1b18" stroke-width="2"><circle cx="274" cy="130" r="5"/><circle cx="292" cy="146" r="4"/></g>
    </svg>`
  }
};
