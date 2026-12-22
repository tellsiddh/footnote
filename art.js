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
  }
};
