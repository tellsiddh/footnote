window.FIGS = {
  'tittle-minims': {
    steps: [
      'In medieval script, “minimum” was fifteen near-identical strokes.',
      'Scribes added a slanted flick above each i so it stood out.',
      'Over time the flick became a round dot: the tittle.'
    ],
    svg: `<svg viewBox="0 0 400 200" role="img" aria-label="The word minimum written as fifteen identical vertical strokes, then with marks above the two i's">
      <g fill="#1d1b18">${Array.from({ length: 15 }, (_, i) => `<rect x="${40 + i * 22}" y="78" width="8" height="66" rx="4"/>`).join('')}</g>
      ${[110, 176].map(x => `<path class="flick" d="M${x - 6} 64l12-14" stroke="#ff5a3c" stroke-width="6" stroke-linecap="round"/>
      <circle class="tit" cx="${x}" cy="58" r="7" fill="#ff5a3c"/>`).join('')}
      <g class="lab" font-family="DM Sans, system-ui, sans-serif" font-size="18" font-weight="700" fill="#1d1b18" text-anchor="middle">
        ${[[66, 'm'], [110, 'i'], [143, 'n'], [176, 'i'], [220, 'm'], [275, 'u'], [330, 'm']].map(([x, l]) => `<text x="${x}" y="176">${l}</text>`).join('')}
      </g>
    </svg>`,
    css: `.f-tittle-minims .flick,.f-tittle-minims .tit{transform-box:fill-box;transform-origin:center;transform:scale(0);transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.f-tittle-minims[data-step="1"] .flick{transform:scale(1)}
.f-tittle-minims[data-step="2"] .tit{transform:scale(1)}
.f-tittle-minims .lab{opacity:0;transition:opacity .4s .25s}
.f-tittle-minims[data-step="2"] .lab{opacity:1}`
  }
};

Object.assign(window.FIGS, {
  'command-key-loops': {
    steps: [
      'The Mac’s early menus put an Apple logo beside every shortcut.',
      'Steve Jobs wanted fewer logos, so Susan Kare swapped in a looped square.',
      'She found it in a symbol dictionary: a Swedish sign for a place worth seeing.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A menu with an apple beside each shortcut, the apples replaced by the looped square, and the same symbol on a Swedish sightseeing sign">
      <g class="menu">
        <rect x="24" y="22" width="196" height="176" rx="14" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
        <path d="M24 60h196" stroke="#1d1b18" stroke-width="3"/>
        <text x="44" y="48" font-family="DM Sans, system-ui, sans-serif" font-size="17" font-weight="700" fill="#1d1b18">Edit</text>
        ${[['Cut', 'X', 96], ['Copy', 'C', 136], ['Paste', 'V', 176]].map(([w, k, y]) => `
        <text x="44" y="${y}" font-family="DM Sans, system-ui, sans-serif" font-size="17" fill="#1d1b18">${w}</text>
        <g transform="translate(160 ${y - 7})"><g class="apl"><path d="M0 -6c-4-4-11-2-11 5 0 6 4 12 7 12 2 0 3-1 4-1s2 1 4 1c3 0 7-6 7-12 0-7-7-9-11-5z" fill="#ff5a3c" stroke="#1d1b18" stroke-width="2.5"/><path d="M0 -6c0-4 2-6 5-7" fill="none" stroke="#8cc56a" stroke-width="3" stroke-linecap="round"/></g></g>
        <g transform="translate(160 ${y - 7})"><g class="cmd"><rect x="-5" y="-5" width="10" height="10" fill="none" stroke="#1d1b18" stroke-width="2.5"/>${[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => `<circle cx="${a * 8}" cy="${b * 8}" r="4" fill="none" stroke="#1d1b18" stroke-width="2.5"/>`).join('')}</g></g>
        <text x="192" y="${y}" font-family="DM Sans, system-ui, sans-serif" font-size="17" font-weight="700" fill="#1d1b18">${k}</text>`).join('')}
      </g>
      <g class="sign">
        <path d="M312 150v52" stroke="#1d1b18" stroke-width="6" stroke-linecap="round"/>
        <rect x="256" y="46" width="112" height="112" rx="16" fill="#5b7fd6" stroke="#1d1b18" stroke-width="4"/>
        <g transform="translate(312 102)" fill="none" stroke="#fff" stroke-width="6"><rect x="-14" y="-14" width="28" height="28"/>${[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => `<circle cx="${a * 24}" cy="${b * 24}" r="11"/>`).join('')}</g>
      </g>
      <path class="arr" d="M226 110h22m-7-7 7 7-7 7" stroke="#1d1b18" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
    css: `.f-command-key-loops .apl,.f-command-key-loops .cmd{transform-box:fill-box;transform-origin:center;transition:transform .45s cubic-bezier(.3,1.6,.5,1),opacity .3s}
.f-command-key-loops .apl{animation:f-command-key-loops-pop .6s ease-out}
.f-command-key-loops .cmd{transform:scale(0)}
.f-command-key-loops:not([data-step="0"]) .apl{transform:scale(0) rotate(-90deg);opacity:0}
.f-command-key-loops:not([data-step="0"]) .cmd{transform:scale(1)}
.f-command-key-loops .menu{transition:transform .5s}
.f-command-key-loops .sign,.f-command-key-loops .arr{opacity:0;transform-box:fill-box;transform-origin:bottom center;transform:scale(.4);transition:transform .5s cubic-bezier(.3,1.5,.5,1),opacity .3s}
.f-command-key-loops[data-step="2"] .sign,.f-command-key-loops[data-step="2"] .arr{opacity:1;transform:scale(1)}
.f-command-key-loops[data-step="0"] .menu,.f-command-key-loops[data-step="1"] .menu{transform:translateX(78px)}
@keyframes f-command-key-loops-pop{0%{transform:scale(0)}70%{transform:scale(1.25)}100%{transform:scale(1)}}`
  },

  'round-windows-corners': {
    steps: [
      'Every flight pressurises the cabin and stretches the skin around each opening.',
      'At a sharp corner, that stretch piles up in one tiny spot.',
      'After enough cycles, the metal there fatigues and a crack starts.',
      'A curved corner spreads the load, so no single point takes the peak.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="Two panels of aircraft skin being stretched, one with a sharp-cornered opening that cracks at a corner and one with a rounded opening that does not">
      ${[[110, 0], [290, 1]].map(([cx, r]) => `<g class="pan p${r}">
        <rect x="${cx - 80}" y="40" width="160" height="140" rx="8" fill="#c9ced6" stroke="#1d1b18" stroke-width="4"/>
        <rect x="${cx - 34}" y="80" width="68" height="60" rx="${r ? 22 : 1}" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
      </g>`).join('')}
      ${[[76, 80], [144, 80], [76, 140], [144, 140]].map(([x, y]) => `<circle class="hot" cx="${x}" cy="${y}" r="11" fill="#ff5a3c" stroke="#1d1b18" stroke-width="3"/>`).join('')}
      <path class="crk" d="M144 80l9-8 4 6 10-10 5 5 8-9" fill="none" stroke="#1d1b18" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <rect class="spread" x="253" y="77" width="74" height="66" rx="25" fill="none" stroke="#ffd36b" stroke-width="9"/>
      <g class="ok"><circle cx="356" cy="54" r="17" fill="#8cc56a" stroke="#1d1b18" stroke-width="3.5"/><path d="M348 54l6 6 11-12" fill="none" stroke="#1d1b18" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g class="pull" stroke="#1d1b18" stroke-width="4" stroke-linecap="round" fill="none">
        ${[[110, 1], [290, 1]].map(([cx]) => `<path d="M${cx - 40} 28h-30m6-6-6 6 6 6M${cx + 40} 28h30m-6-6 6 6-6 6"/>`).join('')}
      </g>
    </svg>`,
    css: `.f-round-windows-corners .pan{transform-box:fill-box;transform-origin:center;animation:f-round-windows-corners-breathe 1.6s ease-in-out infinite}
.f-round-windows-corners .hot,.f-round-windows-corners .ok,.f-round-windows-corners .crk,.f-round-windows-corners .spread{opacity:0;transform-box:fill-box;transform-origin:center;transition:opacity .35s,transform .45s cubic-bezier(.3,1.6,.5,1)}
.f-round-windows-corners .hot{transform:scale(0)}
.f-round-windows-corners:not([data-step="0"]) .hot{opacity:1;transform:scale(1);animation:f-round-windows-corners-throb 1.6s ease-in-out infinite}
.f-round-windows-corners .crk{stroke-dasharray:60;stroke-dashoffset:60;transition:stroke-dashoffset .8s,opacity .2s}
.f-round-windows-corners[data-step="2"] .crk,.f-round-windows-corners[data-step="3"] .crk{opacity:1;stroke-dashoffset:0}
.f-round-windows-corners[data-step="3"] .spread{opacity:.9}
.f-round-windows-corners[data-step="3"] .ok{opacity:1}
.f-round-windows-corners .ok{transform:scale(0)}
.f-round-windows-corners[data-step="3"] .ok{transform:scale(1)}
.f-round-windows-corners[data-step="3"] .p0{opacity:.55}
@keyframes f-round-windows-corners-breathe{0%,100%{transform:scaleX(1)}50%{transform:scaleX(1.035)}}
@keyframes f-round-windows-corners-throb{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}`
  },

  'pen-cap-holes': {
    steps: [
      'A solid cap stuck in an airway could block it completely.',
      'A hole in the cap’s tip lets some air keep moving past it.',
      'The pen has a second hole: air slips into the barrel as the ink is used.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A pen cap lodged in a tube, with air passing through the hole in its tip, and a pen barrel whose small hole lets air in as ink goes down">
      <g class="pipe">
        <rect x="22" y="70" width="190" height="80" rx="10" fill="#ff9ac1" stroke="#1d1b18" stroke-width="4"/>
        <path d="M22 84h190M22 136h190" stroke="#fff" stroke-width="3" opacity=".6"/>
        <path d="M86 78h52l24 32-24 32H86z" fill="#5b7fd6" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
        <rect class="vent" x="134" y="103" width="30" height="14" rx="4" fill="#ff9ac1" stroke="#1d1b18" stroke-width="3"/>
        <path class="vent" d="M86 103h48v14H86z" fill="#ff9ac1"/>
        ${[0, 1, 2, 3].map(i => `<circle class="fx-air a${i}" cx="40" cy="110" r="5" fill="#fff" stroke="#1d1b18" stroke-width="2.5"/>`).join('')}
        <g class="fx-x"><path d="M176 92l20 20m0-20-20 20" stroke="#ff5a3c" stroke-width="6" stroke-linecap="round"/></g>
      </g>
      <g class="pen">
        <rect x="262" y="24" width="56" height="150" rx="12" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
        <path d="M268 174l22 30 22-30z" fill="#c9ced6" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
        <rect x="282" y="38" width="16" height="132" rx="6" fill="#fff" stroke="#1d1b18" stroke-width="3"/>
        <rect class="ink" x="284" y="40" width="12" height="128" rx="4" fill="#5b7fd6"/>
        <circle cx="318" cy="72" r="5" fill="#ffd36b" stroke="#1d1b18" stroke-width="3"/>
        <path class="in" d="M360 72h-30m8-8-8 8 8 8" fill="none" stroke="#1d1b18" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`,
    css: `.f-pen-cap-holes .vent,.f-pen-cap-holes .fx-air{opacity:0;transition:opacity .3s}
.f-pen-cap-holes .fx-x{opacity:0;transform-box:fill-box;transform-origin:center;transition:transform .4s cubic-bezier(.3,1.6,.5,1),opacity .3s;transform:scale(0)}
.f-pen-cap-holes[data-step="0"] .fx-x{opacity:1;transform:scale(1)}
.f-pen-cap-holes:not([data-step="0"]) .vent{opacity:1}
.f-pen-cap-holes[data-step="1"] .fx-air{opacity:1;animation:f-pen-cap-holes-flow 1.6s linear infinite}
.f-pen-cap-holes[data-step="1"] .a1{animation-delay:-.4s}.f-pen-cap-holes[data-step="1"] .a2{animation-delay:-.8s}.f-pen-cap-holes[data-step="1"] .a3{animation-delay:-1.2s}
.f-pen-cap-holes .pipe,.f-pen-cap-holes .pen{transition:opacity .4s}
.f-pen-cap-holes[data-step="2"] .pipe{opacity:.35}
.f-pen-cap-holes:not([data-step="2"]) .pen{opacity:.35}
.f-pen-cap-holes .ink{transform-box:fill-box;transform-origin:bottom;transition:transform 1.6s ease-in-out}
.f-pen-cap-holes[data-step="2"] .ink{transform:scaleY(.55)}
.f-pen-cap-holes .in{opacity:0;transition:opacity .3s .3s}
.f-pen-cap-holes[data-step="2"] .in{opacity:1;animation:f-pen-cap-holes-nudge .8s ease-in-out infinite}
@keyframes f-pen-cap-holes-flow{0%{transform:translateX(0)}100%{transform:translateX(160px)}}
@keyframes f-pen-cap-holes-nudge{0%,100%{transform:translateX(0)}50%{transform:translateX(-6px)}}`
  },

  'watch-pocket-fit': {
    steps: [
      'Many working men carried a pocket watch.',
      'Levi’s added a small riveted pocket above the right front pocket, sized for one.',
      'The watches are gone, but the pocket stayed for coins, earbuds and picks.'
    ],
    svg: `<svg viewBox="0 0 400 230" role="img" aria-label="The right front of a pair of jeans: a pocket watch drops into a small riveted pocket, which later holds a coin and a guitar pick">
      <path d="M60 18h280v212H60z" fill="#5b7fd6" stroke="#1d1b18" stroke-width="4"/>
      <path d="M60 46h280" stroke="#1d1b18" stroke-width="4"/>
      <path d="M210 46c10 70 50 110 130 118" fill="none" stroke="#1d1b18" stroke-width="4"/>
      <path d="M214 46c10 68 50 108 126 114" fill="none" stroke="#ffd36b" stroke-width="2.5" stroke-dasharray="6 5"/>
      <circle cx="340" cy="164" r="5" fill="#ff5a3c" stroke="#1d1b18" stroke-width="2.5"/>
      <g class="pk">
        <path d="M232 52h76v88h-76z" fill="#5b7fd6" stroke="#1d1b18" stroke-width="4"/>
        <path d="M236 56v80h68V56" fill="none" stroke="#ffd36b" stroke-width="2.5" stroke-dasharray="6 5"/>
        <circle cx="232" cy="52" r="5" fill="#ff5a3c" stroke="#1d1b18" stroke-width="2.5"/>
        <circle cx="308" cy="52" r="5" fill="#ff5a3c" stroke="#1d1b18" stroke-width="2.5"/>
      </g>
      <g class="fx-watch">
        <path d="M270 74c-20-30-60-40-100-30" fill="none" stroke="#ffd36b" stroke-width="4" stroke-linecap="round"/>
        <circle cx="270" cy="96" r="24" fill="#ffd36b" stroke="#1d1b18" stroke-width="4"/>
        <circle cx="270" cy="96" r="16" fill="#fff" stroke="#1d1b18" stroke-width="2.5"/>
        <path d="M270 96v-10m0 10 7 4" stroke="#1d1b18" stroke-width="3" stroke-linecap="round"/>
        <rect x="265" y="66" width="10" height="7" rx="2" fill="#ffd36b" stroke="#1d1b18" stroke-width="3"/>
      </g>
      <g class="stuff">
        <circle cx="256" cy="92" r="14" fill="#c9ced6" stroke="#1d1b18" stroke-width="3.5"/>
        <path d="M282 78h20c0 14-6 22-10 26-4-4-10-12-10-26z" fill="#ff9ac1" stroke="#1d1b18" stroke-width="3.5" stroke-linejoin="round"/>
      </g>
      <path class="front" d="M232 100h76v40h-76z" fill="#5b7fd6"/>
      <path class="front" d="M232 100v40h76V100" fill="none" stroke="#1d1b18" stroke-width="4"/>
    </svg>`,
    css: `.f-watch-pocket-fit .pk,.f-watch-pocket-fit .front{opacity:0;transition:opacity .4s}
.f-watch-pocket-fit:not([data-step="0"]) .pk,.f-watch-pocket-fit:not([data-step="0"]) .front{opacity:1}
.f-watch-pocket-fit .fx-watch{transform:translate(-150px,40px);transition:transform .8s cubic-bezier(.4,1.4,.6,1),opacity .4s}
.f-watch-pocket-fit[data-step="0"] .fx-watch{animation:f-watch-pocket-fit-swing 1.8s ease-in-out infinite}
.f-watch-pocket-fit[data-step="1"] .fx-watch{transform:translate(0,4px)}
.f-watch-pocket-fit[data-step="2"] .fx-watch{transform:translate(0,4px);opacity:0}
.f-watch-pocket-fit .stuff{opacity:0;transform:translateY(20px);transition:transform .5s cubic-bezier(.3,1.6,.5,1) .2s,opacity .3s .2s}
.f-watch-pocket-fit[data-step="2"] .stuff{opacity:1;transform:none}
@keyframes f-watch-pocket-fit-swing{0%,100%{transform:translate(-150px,40px) rotate(0)}50%{transform:translate(-146px,40px) rotate(4deg)}}`
  },

  'save-icon-ghost': {
    steps: [
      'A 3.5-inch floppy disk held 1.44 megabytes, and files travelled on it.',
      'Apple’s iMac dropped the floppy drive in 1998, and others followed.',
      'The disk shape lived on as the button for “save”.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A floppy disk that fades away and lives on as a small save button in a toolbar">
      <g class="disk">
        <rect x="40" y="30" width="160" height="160" rx="12" fill="#5b7fd6" stroke="#1d1b18" stroke-width="4"/>
        <rect x="76" y="30" width="88" height="56" rx="4" fill="#c9ced6" stroke="#1d1b18" stroke-width="4"/>
        <rect x="134" y="40" width="20" height="38" rx="3" fill="#5b7fd6" stroke="#1d1b18" stroke-width="3"/>
        <rect x="66" y="112" width="108" height="78" rx="6" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
        <text x="120" y="160" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-size="22" font-weight="700" fill="#1d1b18">1.44 MB</text>
      </g>
      <g class="gone"><path d="M44 34l152 152" stroke="#ff5a3c" stroke-width="7" stroke-linecap="round"/></g>
      <g class="bar">
        <rect x="236" y="76" width="140" height="68" rx="14" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
        <g class="fx-btn"><rect x="248" y="86" width="48" height="48" rx="10" fill="#ffd36b" stroke="#1d1b18" stroke-width="3.5"/>
          <rect x="258" y="96" width="28" height="28" rx="3" fill="#5b7fd6" stroke="#1d1b18" stroke-width="3"/>
          <rect x="265" y="96" width="14" height="9" fill="#c9ced6" stroke="#1d1b18" stroke-width="2.5"/>
          <rect x="263" y="111" width="18" height="13" fill="#fff" stroke="#1d1b18" stroke-width="2.5"/></g>
        <text x="306" y="117" font-family="DM Sans, system-ui, sans-serif" font-size="19" font-weight="700" fill="#1d1b18">Save</text>
        <path class="cur" d="M286 126l0 26 7-7 5 11 6-3-5-10 10 0z" fill="#fff" stroke="#1d1b18" stroke-width="3" stroke-linejoin="round"/>
      </g>
    </svg>`,
    css: `.f-save-icon-ghost .disk{transform-box:fill-box;transform-origin:center;transition:opacity .5s,transform .6s cubic-bezier(.4,1.3,.6,1)}
.f-save-icon-ghost[data-step="0"] .disk{transform:translateX(80px)}
.f-save-icon-ghost[data-step="1"] .disk{opacity:.45;transform:translateX(80px)}
.f-save-icon-ghost[data-step="2"] .disk{opacity:.25;transform:scale(.8)}
.f-save-icon-ghost .gone{opacity:0;transform:translateX(80px);transition:opacity .3s}
.f-save-icon-ghost[data-step="1"] .gone{opacity:1}
.f-save-icon-ghost .bar{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.3);transition:opacity .3s,transform .5s cubic-bezier(.3,1.6,.5,1)}
.f-save-icon-ghost[data-step="2"] .bar{opacity:1;transform:scale(1)}
.f-save-icon-ghost .fx-btn{transform-box:fill-box;transform-origin:center}
.f-save-icon-ghost[data-step="2"] .fx-btn{animation:f-save-icon-ghost-click 1.4s ease-in-out .6s infinite}
@keyframes f-save-icon-ghost-click{0%,70%,100%{transform:scale(1)}80%{transform:scale(.88)}}`
  }
});

Object.assign(window.FIGS, {
  'golf-dimples-wake': {
    steps: [
      'Air peels off a smooth ball early and leaves a wide, draggy wake.',
      'Dimples keep the air hugging the ball longer, so the wake shrinks.',
      'Backspin on a dimpled ball adds lift, so it stays up longer.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="Air flowing past a golf ball: a wide wake behind a smooth ball, a narrow wake behind a dimpled one, then backspin adding lift">
      <g stroke="#1d1b18" stroke-width="3" stroke-linecap="round" fill="none" opacity=".55">
        ${[40, 64, 156, 180].map(y => `<path d="M14 ${y}h70"/><path d="M74 ${y - 5}l10 5-10 5"/>`).join('')}
      </g>
      <path class="wk wk0" d="M150 62C230 40 300 22 392 14V206C300 198 230 180 150 158Z" fill="#c9ced6" opacity=".7"/>
      <path class="wk wk1" d="M184 78C250 86 320 92 392 94V126C320 128 250 134 184 142Z" fill="#c9ced6" opacity=".7"/>
      <g class="sw" fill="none" stroke="#1d1b18" stroke-width="3" stroke-linecap="round" opacity=".5">
        <path class="sw0" d="M240 70c10-14 28-6 20 6M300 150c10-14 28-6 20 6M330 60c10-14 28-6 20 6M260 120c10-14 28-6 20 6"/>
        <path class="sw1" d="M260 104c8-10 22-4 16 4M330 112c8-10 22-4 16 4"/>
      </g>
      <g class="fx-ball">
        <circle cx="150" cy="110" r="50" fill="#ffffff" stroke="#1d1b18" stroke-width="4"/>
        <g class="dim" fill="#c9ced6">${[[130, 80], [154, 74], [176, 86], [118, 104], [142, 100], [166, 108], [186, 114], [126, 130], [150, 126], [174, 136], [140, 150], [162, 152], [112, 126], [134, 76]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="5" style="transition-delay:${i * 0.04}s"/>`).join('')}</g>
      </g>
      <g class="spin" fill="none" stroke="#ff5a3c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M184 51A68 68 0 0 1 184 169"/><path d="M200 169L184 169L192 155"/>
      </g>
      <g class="lift"><path d="M150 52V18" stroke="#8cc56a" stroke-width="7" stroke-linecap="round"/><path d="M136 30l14-16 14 16" fill="none" stroke="#8cc56a" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="172" y="32" font-family="DM Sans, system-ui, sans-serif" font-size="16" font-weight="700" fill="#1d1b18">lift</text></g>
    </svg>`,
    css: `.f-golf-dimples-wake .wk,.f-golf-dimples-wake .sw0,.f-golf-dimples-wake .sw1{transition:opacity .6s}
.f-golf-dimples-wake .wk1,.f-golf-dimples-wake .sw1{opacity:0}
.f-golf-dimples-wake:not([data-step="0"]) .wk0,.f-golf-dimples-wake:not([data-step="0"]) .sw0{opacity:0}
.f-golf-dimples-wake:not([data-step="0"]) .wk1{opacity:.7}
.f-golf-dimples-wake:not([data-step="0"]) .sw1{opacity:1}
.f-golf-dimples-wake .sw{animation:f-golf-dimples-wake-sw 1.6s ease-in-out infinite alternate}
@keyframes f-golf-dimples-wake-sw{to{transform:translateX(8px)}}
.f-golf-dimples-wake .dim circle{transform-box:fill-box;transform-origin:center;transform:scale(0);transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.f-golf-dimples-wake:not([data-step="0"]) .dim circle{transform:scale(1)}
.f-golf-dimples-wake .spin,.f-golf-dimples-wake .lift{opacity:0;transition:opacity .4s,transform .6s cubic-bezier(.3,1.5,.5,1)}
.f-golf-dimples-wake .lift{transform:translateY(16px)}
.f-golf-dimples-wake[data-step="2"] .spin,.f-golf-dimples-wake[data-step="2"] .lift{opacity:1;transform:none}
.f-golf-dimples-wake .fx-ball{transform-box:fill-box;transform-origin:center}
.f-golf-dimples-wake[data-step="2"] .fx-ball{animation:f-golf-dimples-wake-rot 2.4s linear infinite}
@keyframes f-golf-dimples-wake-rot{to{transform:rotate(360deg)}}`
  },

  'window-hole-panes': {
    steps: [
      'A plane window has three panes: outer, middle and an inner scratch pane.',
      'A tiny hole in the middle pane lets cabin air into the gap behind it.',
      'With the pressure matched, the outer pane takes the load and the middle one waits as a spare.',
      'The hole also lets moisture out, so the gap doesn’t fog up.'
    ],
    svg: `<svg viewBox="0 0 400 240" role="img" aria-label="Cross-section of an airplane window with outer, middle and inner panes and a breather hole near the bottom of the middle pane">
      <rect x="0" y="0" width="128" height="240" fill="#5b7fd6" opacity=".18"/>
      <g font-family="DM Sans, system-ui, sans-serif" font-size="16" font-weight="700" fill="#1d1b18">
        <text x="14" y="30">outside</text><text x="318" y="30">cabin</text>
      </g>
      <g class="fog" fill="#ffffff" stroke="#1d1b18" stroke-width="1.5">${[[156, 70], [168, 104], [150, 132], [164, 150], [154, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>
      <g class="fx-air" fill="#8cc56a" stroke="#1d1b18" stroke-width="2">${[0, 1, 2].map(i => `<circle r="6" style="animation-delay:${i * 0.5}s"/>`).join('')}</g>
      <g stroke="#1d1b18" stroke-width="4">
        <rect class="outer" x="128" y="40" width="16" height="170" rx="6" fill="#ffffff"/>
        <path class="mid" d="M184 40h12v138h-12zM184 192h12v18h-12z" fill="#ffffff" stroke-linejoin="round"/>
        <rect x="244" y="40" width="10" height="170" rx="5" fill="#ffffff"/>
      </g>
      <g class="lab" font-family="DM Sans, system-ui, sans-serif" font-size="15" font-weight="700" fill="#1d1b18" text-anchor="middle">
        <text x="136" y="232">outer</text><text x="190" y="232">middle</text><text x="249" y="232">inner</text>
      </g>
      <g class="ring"><circle cx="190" cy="185" r="15" fill="none" stroke="#ff5a3c" stroke-width="4"/></g>
      <g class="push" fill="#ff5a3c">${[70, 110, 150].map(y => `<path d="M180 ${y - 4}h-16v-8l-16 12 16 12v-8h16z"/>`).join('')}</g>
      <text class="spare" x="190" y="30" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-size="15" font-weight="700" fill="#1d1b18">spare</text>
    </svg>`,
    css: `.f-window-hole-panes .ring,.f-window-hole-panes .fx-air,.f-window-hole-panes .push,.f-window-hole-panes .spare{opacity:0;transition:opacity .45s}
.f-window-hole-panes[data-step="1"] .ring,.f-window-hole-panes[data-step="3"] .ring,.f-window-hole-panes[data-step="1"] .fx-air{opacity:1}
.f-window-hole-panes .ring{transform-box:fill-box;transform-origin:center;animation:f-window-hole-panes-pulse 1.2s ease-in-out infinite alternate}
@keyframes f-window-hole-panes-pulse{to{transform:scale(1.25)}}
.f-window-hole-panes .fx-air circle{offset-path:path('M224 185H190L164 158');animation:f-window-hole-panes-air 1.5s linear infinite}
@keyframes f-window-hole-panes-air{from{offset-distance:0%}to{offset-distance:100%}}
.f-window-hole-panes[data-step="2"] .push,.f-window-hole-panes[data-step="2"] .spare{opacity:1}
.f-window-hole-panes .push path{transform-box:fill-box;transform-origin:right center;transform:scaleX(.4);transition:transform .6s cubic-bezier(.3,1.4,.5,1)}
.f-window-hole-panes[data-step="2"] .push path{transform:scaleX(1)}
.f-window-hole-panes .outer{transition:fill .4s}
.f-window-hole-panes[data-step="2"] .outer{fill:#ffd36b}
.f-window-hole-panes .fog circle{opacity:0;transition:opacity .4s,transform .9s ease-in}
.f-window-hole-panes[data-step="0"] .fog circle{opacity:.9}
.f-window-hole-panes[data-step="3"] .fog circle{opacity:0;transform:translate(60px,60px)}`
  },

  'at-sign-ledger': {
    steps: [
      'Merchants wrote @ for “at the rate of”: 12 apples @ 10¢.',
      'It sat on typewriters and early computer keyboards, rarely used.',
      'In 1971 Ray Tomlinson used it to join a person to their machine: user at host.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="The @ sign in a merchant's ledger, then on a keyboard key, then joining a user name to a host name">
      <g class="p0">
        <rect x="20" y="40" width="360" height="140" rx="10" fill="#ffffff" stroke="#1d1b18" stroke-width="4"/>
        <path d="M20 150h360M44 40v140" stroke="#ff9ac1" stroke-width="2"/>
        <g font-family="DM Sans, system-ui, sans-serif" font-size="26" font-weight="700" fill="#1d1b18">
          <text x="166" y="124" text-anchor="end">12 apples</text><text x="236" y="124">10¢</text>
        </g>
      </g>
      <g class="p1" stroke="#1d1b18" stroke-width="4">
        ${[[30, 'Q'], [96, '!'], [252, '#'], [318, '$']].map(([x, l]) => `<rect x="${x}" y="80" width="52" height="52" rx="10" fill="#ffffff"/><text x="${x + 26}" y="113" stroke="none" fill="#1d1b18" font-family="DM Sans, system-ui, sans-serif" font-size="20" font-weight="700" text-anchor="middle">${l}</text>`).join('')}
        <rect class="key" x="160" y="66" width="80" height="80" rx="14" fill="#ffd36b"/>
      </g>
      <g class="p2" font-family="DM Sans, system-ui, sans-serif" font-weight="700" text-anchor="middle">
        <rect x="26" y="78" width="118" height="54" rx="27" fill="#5b7fd6" stroke="#1d1b18" stroke-width="4"/>
        <rect x="256" y="78" width="118" height="54" rx="27" fill="#8cc56a" stroke="#1d1b18" stroke-width="4"/>
        <text x="85" y="113" font-size="22" fill="#ffffff">user</text><text x="315" y="113" font-size="22" fill="#1d1b18">host</text>
        <text x="200" y="172" font-size="16" fill="#1d1b18">this user, at that machine</text>
      </g>
      <text class="at" x="200" y="124" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-size="56" font-weight="700" fill="#ff5a3c">@</text>
    </svg>`,
    css: `.f-at-sign-ledger .p0,.f-at-sign-ledger .p1,.f-at-sign-ledger .p2{opacity:0;transition:opacity .5s}
.f-at-sign-ledger[data-step="0"] .p0,.f-at-sign-ledger[data-step="1"] .p1,.f-at-sign-ledger[data-step="2"] .p2{opacity:1}
.f-at-sign-ledger .at{transform-box:fill-box;transform-origin:center;transition:fill .4s}
.f-at-sign-ledger[data-step="1"] .at{fill:#1d1b18}
.f-at-sign-ledger[data-step="0"] .at,.f-at-sign-ledger[data-step="1"] .at,.f-at-sign-ledger[data-step="2"] .at{animation:f-at-sign-ledger-pop .5s cubic-bezier(.3,1.6,.5,1)}
.f-at-sign-ledger[data-step="1"] .at{animation-name:f-at-sign-ledger-pop2}
@keyframes f-at-sign-ledger-pop{from{transform:scale(.3) rotate(-90deg)}}
@keyframes f-at-sign-ledger-pop2{from{transform:scale(.3) rotate(-90deg)}}
.f-at-sign-ledger .p2 rect{transform-box:fill-box;transform-origin:center;transition:transform .5s cubic-bezier(.3,1.5,.5,1)}
.f-at-sign-ledger:not([data-step="2"]) .p2 rect{transform:scale(.6)}`
  },

  'ykk-zipper-inhouse': {
    steps: [
      'YKK smelts its own brass for the teeth.',
      'It weaves and dyes its own zipper tape.',
      'And it builds the machines that put it all together.'
    ],
    svg: `<svg viewBox="0 0 400 200" role="img" aria-label="A zipper built up in stages: brass teeth, then fabric tape, then a machine gear turning as the slider closes it">
      <g class="tape" stroke="#1d1b18" stroke-width="4">
        <rect class="t1" x="20" y="56" width="300" height="36" rx="6" fill="#5b7fd6"/>
        <rect class="t2" x="20" y="108" width="300" height="36" rx="6" fill="#5b7fd6"/>
      </g>
      <g class="teeth" fill="#ffd36b" stroke="#1d1b18" stroke-width="2.5">
        ${Array.from({ length: 14 }, (_, i) => `<rect x="${32 + i * 20}" y="${i % 2 ? 100 : 84}" width="12" height="16" rx="3" style="animation-delay:${i * 0.05}s"/>`).join('')}
      </g>
      <g class="fx-slider">
        <rect x="22" y="74" width="40" height="52" rx="10" fill="#c9ced6" stroke="#1d1b18" stroke-width="4"/>
        <rect x="-2" y="88" width="30" height="24" rx="8" fill="#ffffff" stroke="#1d1b18" stroke-width="3"/>
        <text x="13" y="105" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-size="11" font-weight="800" fill="#1d1b18">YKK</text>
      </g>
      <g class="gear"><g class="gs">
        <circle cx="358" cy="100" r="22" fill="#c9ced6" stroke="#1d1b18" stroke-width="4"/>
        ${Array.from({ length: 8 }, (_, i) => `<rect x="352" y="68" width="12" height="12" rx="2" fill="#c9ced6" stroke="#1d1b18" stroke-width="3" transform="rotate(${i * 45} 358 100)"/>`).join('')}
        <circle cx="358" cy="100" r="8" fill="#ffffff" stroke="#1d1b18" stroke-width="3"/>
      </g></g>
      <g font-family="DM Sans, system-ui, sans-serif" font-size="16" font-weight="700" fill="#1d1b18" text-anchor="middle">
        <text class="l0" x="170" y="178">brass</text><text class="l1" x="170" y="178">tape</text><text class="l2" x="170" y="178">machines</text>
      </g>
    </svg>`,
    css: `.f-ykk-zipper-inhouse .teeth rect{transform-box:fill-box;transform-origin:center;animation:f-ykk-zipper-inhouse-pop .4s cubic-bezier(.3,1.6,.5,1) backwards}
@keyframes f-ykk-zipper-inhouse-pop{from{transform:scale(0)}}
.f-ykk-zipper-inhouse .t1,.f-ykk-zipper-inhouse .t2{transition:transform .6s cubic-bezier(.3,1.3,.5,1),opacity .4s;opacity:0}
.f-ykk-zipper-inhouse .t1{transform:translateY(-40px)}
.f-ykk-zipper-inhouse .t2{transform:translateY(40px)}
.f-ykk-zipper-inhouse:not([data-step="0"]) .t1,.f-ykk-zipper-inhouse:not([data-step="0"]) .t2{opacity:1;transform:none}
.f-ykk-zipper-inhouse .fx-slider,.f-ykk-zipper-inhouse .gear{opacity:0;transition:opacity .4s,transform 1.4s ease-in-out}
.f-ykk-zipper-inhouse[data-step="2"] .fx-slider{opacity:1;transform:translateX(232px)}
.f-ykk-zipper-inhouse[data-step="2"] .gear{opacity:1}
.f-ykk-zipper-inhouse .gs{transform-box:fill-box;transform-origin:center;animation:f-ykk-zipper-inhouse-spin 3s linear infinite}
@keyframes f-ykk-zipper-inhouse-spin{to{transform:rotate(360deg)}}
.f-ykk-zipper-inhouse .l0,.f-ykk-zipper-inhouse .l1,.f-ykk-zipper-inhouse .l2{opacity:0;transition:opacity .4s}
.f-ykk-zipper-inhouse[data-step="0"] .l0,.f-ykk-zipper-inhouse[data-step="1"] .l1,.f-ykk-zipper-inhouse[data-step="2"] .l2{opacity:1}`
  },

  'bubble-wrap-wall': {
    steps: [
      'In 1957 two plastic shower curtains were sealed together with air trapped between.',
      'The bumpy sheet was pitched as textured wallpaper. Nobody bought it.',
      'Wrapped around IBM’s new computers, it kept them safe in shipping.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="Two plastic sheets sealed into bubble wrap, shown as wallpaper, then wrapped around a computer cabinet">
      <g class="wall">
        <rect x="20" y="16" width="360" height="176" rx="8" fill="#ffffff" opacity=".5"/>
        <rect x="20" y="182" width="360" height="14" fill="#ffd36b" stroke="#1d1b18" stroke-width="3"/>
      </g>
      <g class="sheet">
        <rect class="s1" x="40" y="60" width="320" height="100" rx="10" fill="#5b7fd6" fill-opacity=".18" stroke="#1d1b18" stroke-width="3"/>
        <g class="fx-bub" fill="#ffffff" fill-opacity=".85" stroke="#1d1b18" stroke-width="2.5">
          ${Array.from({ length: 24 }, (_, i) => `<circle cx="${70 + (i % 8) * 37 + (Math.floor(i / 8) % 2) * 18}" cy="${80 + Math.floor(i / 8) * 30}" r="11" style="animation-delay:${(0.3 + (i % 8) * 0.05 + Math.floor(i / 8) * 0.1).toFixed(2)}s"/>`).join('')}
        </g>
      </g>
      <g class="wall">
        <rect x="150" y="50" width="100" height="74" rx="4" fill="#ff9ac1" stroke="#1d1b18" stroke-width="4"/>
        <path d="M162 112l26-30 20 22 12-12 18 20z" fill="#8cc56a" stroke="#1d1b18" stroke-width="3" stroke-linejoin="round"/>
      </g>
      <g class="box">
        <rect x="134" y="54" width="132" height="122" rx="10" fill="#c9ced6" stroke="#1d1b18" stroke-width="4"/>
        <circle cx="172" cy="96" r="18" fill="#ffffff" stroke="#1d1b18" stroke-width="3"/><circle cx="228" cy="96" r="18" fill="#ffffff" stroke="#1d1b18" stroke-width="3"/>
        <rect x="154" y="134" width="92" height="20" rx="4" fill="#1d1b18"/>
        <g class="fx-wrap" fill="#ffffff" fill-opacity=".85" stroke="#1d1b18" stroke-width="2.5">
          ${Array.from({ length: 20 }, (_, i) => { const a = i / 20 * Math.PI * 2; return `<circle cx="${(200 + Math.cos(a) * 92).toFixed(1)}" cy="${(115 + Math.sin(a) * 82).toFixed(1)}" r="12" style="animation-delay:${(0.2 + i * 0.04).toFixed(2)}s"/>`; }).join('')}
        </g>
      </g>
    </svg>`,
    css: `.f-bubble-wrap-wall .s1{transition:transform .6s}
.f-bubble-wrap-wall .fx-bub circle,.f-bubble-wrap-wall .fx-wrap circle{transform-box:fill-box;transform-origin:center}
.f-bubble-wrap-wall[data-step="0"] .fx-bub circle{animation:f-bubble-wrap-wall-inflate .5s cubic-bezier(.3,1.6,.5,1) backwards}
@keyframes f-bubble-wrap-wall-inflate{from{transform:scale(0)}}
.f-bubble-wrap-wall .wall,.f-bubble-wrap-wall .box,.f-bubble-wrap-wall .sheet{transition:opacity .5s,transform .6s cubic-bezier(.3,1.3,.5,1)}
.f-bubble-wrap-wall .wall,.f-bubble-wrap-wall .box{opacity:0}
.f-bubble-wrap-wall[data-step="1"] .wall{opacity:1}
.f-bubble-wrap-wall[data-step="1"] .sheet{opacity:.75}
.f-bubble-wrap-wall[data-step="2"] .sheet{opacity:0;transform:scale(.8)}
.f-bubble-wrap-wall[data-step="2"] .box{opacity:1}
.f-bubble-wrap-wall[data-step="2"] .fx-wrap circle{animation:f-bubble-wrap-wall-inflate .45s cubic-bezier(.3,1.6,.5,1) backwards}`
  },

  'power-symbol-merge': {
    steps: [
      'Switches are marked with a line for on and a circle for off.',
      'Put the line inside the circle and you get one button that toggles on and off.',
      'Break the circle and let the line poke through: that’s standby.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A line for on and a circle for off combine into the on-off symbol, then the circle opens to make the standby symbol">
      <circle class="ring" cx="200" cy="110" r="50" fill="none" stroke="#5b7fd6" stroke-width="14" stroke-linecap="round"/>
      <line class="bar" x1="200" y1="76" x2="200" y2="144" stroke="#ff5a3c" stroke-width="14" stroke-linecap="round"/>
      <g font-family="DM Sans, system-ui, sans-serif" font-size="18" font-weight="700" fill="#1d1b18" text-anchor="middle">
        <g class="l0"><text x="90" y="200">on</text><text x="310" y="200">off</text></g>
        <text class="l1" x="200" y="200">on / off</text>
        <text class="l2" x="200" y="200">standby</text>
      </g>
    </svg>`,
    css: `.f-power-symbol-merge .bar,.f-power-symbol-merge .ring{transition:transform .8s cubic-bezier(.4,1.3,.5,1),stroke-dasharray .7s .5s}
.f-power-symbol-merge .ring{stroke-dasharray:314 0}
.f-power-symbol-merge[data-step="0"] .bar{transform:translateX(-110px)}
.f-power-symbol-merge[data-step="0"] .ring{transform:translate(110px,0) rotate(-90deg);transform-origin:200px 110px}
.f-power-symbol-merge .ring{transform-origin:200px 110px;transform:rotate(-90deg)}
.f-power-symbol-merge[data-step="2"] .bar{transform:translateY(-32px)}
.f-power-symbol-merge[data-step="2"] .ring{stroke-dasharray:250 64;stroke-dashoffset:-32}
.f-power-symbol-merge .l0,.f-power-symbol-merge .l1,.f-power-symbol-merge .l2{opacity:0;transition:opacity .4s .3s}
.f-power-symbol-merge[data-step="0"] .l0,.f-power-symbol-merge[data-step="1"] .l1,.f-power-symbol-merge[data-step="2"] .l2{opacity:1}`
  }
});

Object.assign(window.FIGS, {
  'ok-word-initials': {
    steps: [
      'In 1839 Boston papers had a fad for misspelling phrases on purpose.',
      'So “all correct” was written as “oll korrect”.',
      'Then the joke was shortened to its initials: O.K.',
      'In 1840 Van Buren’s supporters said it stood for Old Kinderhook.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="The phrase all correct is misspelled oll korrect, shortened to O.K., then turned into a campaign badge for Old Kinderhook">
      <g font-family="DM Sans, system-ui, sans-serif" font-weight="700" fill="#1d1b18" text-anchor="middle">
        <rect x="70" y="24" width="260" height="58" rx="14" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
        <text class="w0" x="200" y="64" font-size="30">all correct</text>
        <text class="w1" x="200" y="64" font-size="30"><tspan fill="#ff5a3c">o</tspan>ll <tspan fill="#ff5a3c">k</tspan>orrect</text>
        <text class="w2" x="200" y="64" font-size="26"><tspan fill="#ff5a3c">O</tspan>ld <tspan fill="#ff5a3c">K</tspan>inderhook</text>
        <g class="ok">
          <circle class="badge" cx="200" cy="148" r="50" fill="#ffd36b" stroke="#1d1b18" stroke-width="5"/>
          <text x="200" y="162" font-size="38" fill="#ff5a3c">O.K.</text>
        </g>
        <path class="rib" d="M178 194l-10 22 14-6 8 12 6-24zM222 194l10 22-14-6-8 12-6-24z" fill="#5b7fd6" stroke="#1d1b18" stroke-width="3" stroke-linejoin="round"/>
      </g>
    </svg>`,
    css: `.f-ok-word-initials .w0,.f-ok-word-initials .w1,.f-ok-word-initials .w2{transition:opacity .35s}
.f-ok-word-initials .w1,.f-ok-word-initials .w2{opacity:0}
.f-ok-word-initials[data-step="1"] .w0,.f-ok-word-initials[data-step="2"] .w0,.f-ok-word-initials[data-step="3"] .w0{opacity:0}
.f-ok-word-initials[data-step="1"] .w1,.f-ok-word-initials[data-step="2"] .w1,.f-ok-word-initials[data-step="3"] .w2{opacity:1}
.f-ok-word-initials .ok,.f-ok-word-initials .rib{transform-box:fill-box;transform-origin:center;transform:scale(0);transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.f-ok-word-initials[data-step="2"] .ok,.f-ok-word-initials[data-step="3"] .ok,.f-ok-word-initials[data-step="3"] .rib{transform:scale(1)}
.f-ok-word-initials .badge{fill-opacity:0;stroke-opacity:0;transition:fill-opacity .3s,stroke-opacity .3s}
.f-ok-word-initials[data-step="3"] .badge{fill-opacity:1;stroke-opacity:1}`
  },

  'velcro-hooks': {
    steps: [
      'One strip has stiff hooks, like a burr. The other has soft loops.',
      'Press them together and the hooks catch in the loops.',
      'Pull, and the loops stretch but the hooks hold on.',
      'Pull hard and they let go, ready to stick again.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A strip of hooks pressed into a strip of loops, holding, then pulled apart">
      <g class="fx-top">
        <rect x="40" y="24" width="320" height="22" rx="8" fill="#5b7fd6" stroke="#1d1b18" stroke-width="4"/>
        <g fill="none" stroke="#1d1b18" stroke-width="4" stroke-linecap="round">
          ${Array.from({ length: 8 }, (_, i) => `<path d="M${66 + i * 38} 46v42a9 9 0 0 1-18 0"/>`).join('')}
        </g>
      </g>
      <g class="loops" fill="none" stroke="#ff5a3c" stroke-width="4" stroke-linecap="round">
        ${Array.from({ length: 8 }, (_, i) => `<path d="M${50 + i * 38} 174c-4-58 30-58 26 0"/>`).join('')}
      </g>
      <rect x="40" y="172" width="320" height="22" rx="8" fill="#ff9ac1" stroke="#1d1b18" stroke-width="4"/>
      <text class="rip" x="200" y="126" font-family="DM Sans, system-ui, sans-serif" font-size="22" font-weight="700" fill="#1d1b18" text-anchor="middle">rrrip!</text>
    </svg>`,
    css: `.f-velcro-hooks .fx-top{transition:transform .5s cubic-bezier(.5,0,.3,1.4)}
.f-velcro-hooks[data-step="1"] .fx-top{transform:translateY(52px)}
.f-velcro-hooks[data-step="2"] .fx-top{transform:translateY(38px)}
.f-velcro-hooks[data-step="3"] .fx-top{transform:translateY(-2px) rotate(-3deg)}
.f-velcro-hooks .rip{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.4);transition:opacity .3s,transform .4s cubic-bezier(.3,1.6,.5,1)}
.f-velcro-hooks[data-step="3"] .rip{opacity:1;transform:scale(1)}
.f-velcro-hooks .loops{transform-box:fill-box;transform-origin:50% 100%;transition:transform .5s cubic-bezier(.5,0,.3,1.4)}
.f-velcro-hooks[data-step="2"] .loops{transform:scaleY(1.2)}`
  },

  'post-it-peel': {
    steps: [
      'Silver’s glue was made of tiny sticky spheres.',
      'Pressed down, only the spheres touch the page, so it holds lightly.',
      'It peels off cleanly and can stick again.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A yellow note with tiny glue spheres underneath sticks lightly to a page and peels off cleanly">
      <rect x="30" y="160" width="340" height="30" rx="8" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
      <g class="note">
        <g class="dots" fill="#ff9ac1" stroke="#1d1b18" stroke-width="2.5">
          ${Array.from({ length: 9 }, (_, i) => `<circle cx="${108 + i * 23}" cy="${i % 2 ? 99 : 101}" r="${i % 3 ? 7 : 9}"/>`).join('')}
        </g>
        <rect x="92" y="54" width="216" height="38" rx="6" fill="#ffd36b" stroke="#1d1b18" stroke-width="4"/>
        <path d="M112 68h120M112 80h80" stroke="#1d1b18" stroke-width="3" stroke-linecap="round" opacity=".35"/>
      </g>
    </svg>`,
    css: `.f-post-it-peel .note{transform-box:fill-box;transform-origin:100% 100%;transition:transform .6s cubic-bezier(.4,0,.2,1)}
.f-post-it-peel[data-step="1"] .note{transform:translateY(50px)}
.f-post-it-peel[data-step="2"] .note{transform:translate(10px,8px) rotate(-14deg)}`
  },

  'corn-flakes-rollers': {
    steps: [
      'The brothers boiled wheat, meaning to roll it into sheets of dough.',
      'One batch was left sitting out and went stale.',
      'Through the rollers, each grain came out as a thin flake.',
      'Toasted, the flakes turned crisp.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="Boiled wheat grains go stale, pass through two rollers and come out as flakes, which are then toasted">
      <path d="M24 150h120" stroke="#1d1b18" stroke-width="4" stroke-linecap="round"/>
      <g class="grains" stroke="#1d1b18" stroke-width="3">
        ${[[44, 136], [70, 138], [96, 136], [122, 138], [57, 118], [83, 120], [109, 118], [70, 100], [96, 102]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="8"/>`).join('')}
      </g>
      <g class="clock" stroke="#1d1b18" stroke-width="4" stroke-linecap="round">
        <circle cx="84" cy="48" r="24" fill="#fff"/><path d="M84 34v14l10 7" fill="none"/>
      </g>
      ${[[200, 76], [200, 144]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><g class="rol r${i}">
        <circle r="33" fill="#c9ced6" stroke="#1d1b18" stroke-width="4"/>
        <path d="M-22 0h44M0-22v44" stroke="#1d1b18" stroke-width="4" stroke-linecap="round"/>
      </g></g>`).join('')}
      <g class="fx-flakes" stroke="#1d1b18" stroke-width="3" stroke-linejoin="round">
        ${[[266, 96, 10], [312, 82, -18], [352, 104, 24], [284, 136, -8], [332, 128, 14], [300, 170, 30], [350, 160, -24]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M-17-3q6-9 18-6t15 7q-3 9-17 8t-16-9z"/>`).join('')}
      </g>
      <g class="heat" fill="none" stroke="#ff5a3c" stroke-width="4" stroke-linecap="round">
        <path d="M282 56q-6-8 0-16t0-16M316 52q-6-8 0-16t0-16M350 56q-6-8 0-16t0-16"/>
      </g>
    </svg>`,
    css: `.f-corn-flakes-rollers .grains ellipse{fill:#ffe9a8;transition:fill .5s,transform .5s,opacity .4s;transform-box:fill-box;transform-origin:center}
.f-corn-flakes-rollers[data-step="1"] .grains ellipse{fill:#e2b85c;transform:scale(.85)}
.f-corn-flakes-rollers[data-step="2"] .grains,.f-corn-flakes-rollers[data-step="3"] .grains{opacity:0;transition:opacity .4s}
.f-corn-flakes-rollers .clock{transform-box:fill-box;transform-origin:center;transform:scale(0);transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.f-corn-flakes-rollers[data-step="1"] .clock{transform:scale(1)}
.f-corn-flakes-rollers .fx-flakes path{fill:#e2b85c;opacity:0;transition:opacity .4s,fill .6s}
.f-corn-flakes-rollers[data-step="2"] .fx-flakes path,.f-corn-flakes-rollers[data-step="3"] .fx-flakes path{opacity:1}
.f-corn-flakes-rollers[data-step="3"] .fx-flakes path{fill:#ff9a4a}
${[1, 2, 3, 4, 5, 6, 7].map(n => `.f-corn-flakes-rollers[data-step="2"] .fx-flakes path:nth-child(${n}){transition-delay:${n * 90}ms}`).join('\n')}
.f-corn-flakes-rollers[data-step="2"] .r0{animation:f-corn-flakes-rollers-spin 1.2s linear infinite}
.f-corn-flakes-rollers[data-step="2"] .r1{animation:f-corn-flakes-rollers-spin 1.2s linear infinite reverse}
@keyframes f-corn-flakes-rollers-spin{to{transform:rotate(360deg)}}
.f-corn-flakes-rollers .heat{opacity:0;transition:opacity .4s}
.f-corn-flakes-rollers[data-step="3"] .heat{opacity:1;animation:f-corn-flakes-rollers-rise 1.4s ease-in-out infinite alternate}
@keyframes f-corn-flakes-rollers-rise{to{transform:translateY(-6px)}}`
  },

  'hollywood-sign-land': {
    steps: [
      'In 1923 the sign went up to sell homes in Hollywoodland.',
      'At night its bulbs flashed HOLLY, then WOOD, then LAND.',
      'In 1949 the repair deal said LAND had to come down.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="The HOLLYWOODLAND sign on a hill, flashing in three parts at night, then losing the letters LAND">
      <rect class="night" width="400" height="220" fill="#2b2a4a"/>
      <path d="M-10 230V160q90-44 200-40t220 6V230z" fill="#b9d98f" stroke="#1d1b18" stroke-width="4"/>
      <g font-family="DM Sans, system-ui, sans-serif" font-weight="700" font-size="34" font-weight="800" text-anchor="middle" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round" paint-order="stroke">
        ${(() => { const W = { H: 26, O: 28, L: 20, Y: 25, W: 35, D: 26, A: 26, N: 26 }; let x = 14; return [['g1', 'HOLLY'], ['g2', 'WOOD'], ['g3', 'LAND']].map(([c, w]) => `<g class="${c}">${[...w].map(l => { const t = `<text x="${x + W[l] / 2}" y="122">${l}</text>`; x += W[l] + 3.4; return t; }).join('')}</g>`).join(''); })()}
      </g>
    </svg>`,
    css: `.f-hollywood-sign-land .night{opacity:0;transition:opacity .5s}
.f-hollywood-sign-land[data-step="1"] .night{opacity:1}
.f-hollywood-sign-land text{fill:#fff;transition:fill .3s}
.f-hollywood-sign-land[data-step="1"] text{fill:#5a5870}
.f-hollywood-sign-land[data-step="1"] .g1 text{animation:f-hollywood-sign-land-a 3.2s steps(1) infinite}
.f-hollywood-sign-land[data-step="1"] .g2 text{animation:f-hollywood-sign-land-b 3.2s steps(1) infinite}
.f-hollywood-sign-land[data-step="1"] .g3 text{animation:f-hollywood-sign-land-c 3.2s steps(1) infinite}
@keyframes f-hollywood-sign-land-a{0%,75%{fill:#ffd36b}25%{fill:#5a5870}}
@keyframes f-hollywood-sign-land-b{0%,50%{fill:#5a5870}25%,75%{fill:#ffd36b}}
@keyframes f-hollywood-sign-land-c{0%,25%{fill:#5a5870}50%,75%{fill:#ffd36b}}
.f-hollywood-sign-land .g3 text{transform-box:fill-box;transform-origin:center;transition:transform .7s cubic-bezier(.5,-.4,.8,.6),opacity .7s}
.f-hollywood-sign-land[data-step="2"] .g3 text{transform:translateY(90px) rotate(40deg);opacity:0}
${[1, 2, 3, 4].map(n => `.f-hollywood-sign-land[data-step="2"] .g3 text:nth-child(${n}){transition-delay:${n * 110}ms}`).join('\n')}`
  },

  'slinky-walk': (() => {
    const N = 12, ring = i => `.f-slinky-walk .r${i}`;
    const stack = (x, y, flip) => i => [x, y - (flip ? N - 1 - i : i) * 4.5, 0];
    const arc = (x0, y0, x1, y1, H) => i => {
      const t = i / (N - 1), x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t - H * Math.sin(Math.PI * t);
      const a = Math.atan2(y1 - y0 - H * Math.PI * Math.cos(Math.PI * t), x1 - x0) * 180 / Math.PI + 90;
      return [x, y, a];
    };
    const states = [stack(100, 83), arc(100, 83, 210, 134, 70), stack(210, 134, true), arc(210, 134, 320, 184, 70)];
    const tf = ([x, y, a]) => `transform:translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${a.toFixed(0)}deg)`;
    return {
      steps: [
        'A coiled spring rests at the edge of a step.',
        'Its top coils tip over and reach for the step below.',
        'The rest follow, and it lands flipped end over end.',
        'Then it does it again, walking itself down.'
      ],
      svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A spring on a staircase tips its coils over the edge, lands on the step below and keeps walking down">
        <path d="M0 90h130v50h110v50h170" fill="none" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
        <path d="M0 92h128v50h110v50h162v40H0z" fill="#fff" opacity=".55"/>
        <g fill="#c9ced6" stroke="#1d1b18" stroke-width="3">${Array.from({ length: N }, (_, i) => `<ellipse class="r${i}" rx="24" ry="7"/>`).join('')}</g>
      </svg>`,
      css: states.map((s, k) => Array.from({ length: N }, (_, i) => `.f-slinky-walk[data-step="${k}"] .r${i}{${tf(s(i))}}`).join('\n')).join('\n') +
        `\n.f-slinky-walk ellipse{transition:transform .7s cubic-bezier(.4,0,.2,1)}\n` +
        Array.from({ length: N }, (_, i) => `${ring(i)}{transition-delay:${(N - 1 - i) * 35}ms}`).join('\n')
    };
  })()
});

Object.assign(window.FIGS, {
  'barcode-stretch': {
    steps: [
      'Woodland had learned Morse code: short dots and long dashes.',
      'On the beach, he pulled the marks downward with his fingers.',
      'Dots became narrow lines and dashes wide ones: a barcode.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A row of Morse dots and dashes stretched downward into narrow and wide bars">
      <path d="M0 196q100-14 200 0t200 0v24H0z" fill="#f2cf7a"/>
      <rect class="fx-tag" x="30" y="26" width="340" height="150" rx="12" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
      <g fill="#1d1b18">${(x => [0, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1].map(d => { const w = d ? 26 : 9, r = `<rect class="mk" x="${x}" y="40" width="${w}" height="12" rx="1.5"/>`; x += w + 14; return r; }).join(''))(42)}</g>
      <g class="pull" fill="none" stroke="#ff5a3c" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        ${[90, 200, 310].map(x => `<path d="M${x - 9} 118l9 9 9-9M${x} 104v22"/>`).join('')}
      </g>
      <g class="lab" font-family="DM Sans, system-ui, sans-serif" font-size="16" font-weight="700" fill="#1d1b18" text-anchor="middle">
        <path d="M42 184h9M222 184h26" stroke="#1d1b18" stroke-width="3"/><text x="52" y="207">narrow</text><text x="235" y="207">wide</text>
      </g>
    </svg>`,
    css: `.f-barcode-stretch .mk{transform-box:fill-box;transform-origin:top;transition:transform .7s cubic-bezier(.3,1.3,.5,1)}
.f-barcode-stretch[data-step="1"] .mk{transform:scaleY(5)}
.f-barcode-stretch[data-step="2"] .mk{transform:scaleY(10.5)}
.f-barcode-stretch .fx-tag,.f-barcode-stretch .lab{opacity:0;transition:opacity .4s .3s}
.f-barcode-stretch[data-step="2"] .fx-tag,.f-barcode-stretch[data-step="2"] .lab{opacity:1}
.f-barcode-stretch .pull{opacity:0;transition:opacity .3s}
.f-barcode-stretch[data-step="1"] .pull{opacity:1;animation:f-barcode-stretch-tug .9s ease-in-out infinite}
@keyframes f-barcode-stretch-tug{50%{transform:translateY(8px)}}`
  },
  'super-soaker-pressure': {
    steps: [
      'The tank holds water with a pocket of air on top.',
      'Each pump stroke squeezes that air tighter, building pressure.',
      'Pull the trigger and the squeezed air drives out a jet of water.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A water tank with an air pocket being pumped up, then firing a jet of water">
      <path d="M60 186h80M210 172h46" stroke="#1d1b18" stroke-width="12" stroke-linecap="round"/>
      <path d="M60 186h80M210 172h46" stroke="#c9ced6" stroke-width="5" stroke-linecap="round"/>
      <g class="handle"><rect x="50" y="34" width="40" height="12" rx="6" fill="#ff5a3c" stroke="#1d1b18" stroke-width="4"/><rect x="65" y="44" width="10" height="56" fill="#c9ced6" stroke="#1d1b18" stroke-width="3"/></g>
      <rect x="46" y="96" width="48" height="96" rx="12" fill="#ffd36b" stroke="#1d1b18" stroke-width="4"/>
      <rect x="134" y="28" width="86" height="164" rx="24" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
      <rect class="water" x="140" y="110" width="74" height="76" rx="18" fill="#5b7fd6" opacity=".85"/>
      <g fill="#c9ced6" stroke="#1d1b18" stroke-width="2">
        ${[[160, 60], [194, 54], [176, 86], [204, 92]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join('')}
        ${[[150, 44], [172, 46], [212, 70], [150, 76], [188, 70], [166, 100], [196, 104], [148, 96]].map(([x, y]) => `<circle class="extra" cx="${x}" cy="${y}" r="5"/>`).join('')}
      </g>
      <rect x="256" y="162" width="14" height="20" rx="4" fill="#ffd36b" stroke="#1d1b18" stroke-width="3"/>
      <path class="ssjet" d="M276 170q70-36 116-10" fill="none" stroke="#5b7fd6" stroke-width="10" stroke-linecap="round"/>
      <g class="drops" fill="#5b7fd6"><circle cx="372" cy="182" r="5"/><circle cx="388" cy="196" r="4"/></g>
    </svg>`,
    css: `.f-super-soaker-pressure .handle{transition:transform .5s cubic-bezier(.3,1.4,.5,1)}
.f-super-soaker-pressure[data-step="1"] .handle{animation:f-super-soaker-pressure-pump .8s ease-in-out 2;transform:translateY(40px)}
@keyframes f-super-soaker-pressure-pump{0%,100%{transform:translateY(40px)}50%{transform:translateY(0)}}
.f-super-soaker-pressure .extra{transform-box:fill-box;transform-origin:center;transform:scale(0);transition:transform .4s cubic-bezier(.3,1.6,.5,1)}
.f-super-soaker-pressure[data-step="1"] .extra{transform:scale(1)}
.f-super-soaker-pressure .water{transform-box:fill-box;transform-origin:bottom;transition:transform .8s}
.f-super-soaker-pressure[data-step="2"] .water{transform:scaleY(.5)}
.f-super-soaker-pressure .ssjet{stroke-dasharray:150;stroke-dashoffset:150;transition:stroke-dashoffset .5s ease-out}
.f-super-soaker-pressure[data-step="2"] .ssjet{stroke-dashoffset:0}
.f-super-soaker-pressure .drops{opacity:0;transition:opacity .3s .4s}
.f-super-soaker-pressure[data-step="2"] .drops{opacity:1}`
  },
  'computer-bug-relay': {
    steps: [
      'A relay is a switch: when its contacts touch, current flows.',
      'A moth caught between the contacts kept the circuit from closing.',
      'The operators taped it into the logbook as the “first actual case of bug being found.”'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A relay switch blocked by a moth, then the moth taped into a logbook">
      <g class="relay">
        <path class="wire" d="M20 158h140M250 143h56" fill="none" stroke="#1d1b18" stroke-width="4"/>
        <path class="amps" d="M20 158h140M250 143h56" fill="none" stroke="#ffd36b" stroke-width="4" stroke-dasharray="6 14"/>
        <rect x="140" y="150" width="56" height="16" rx="4" fill="#c9ced6" stroke="#1d1b18" stroke-width="4"/>
        <g class="arm"><rect x="146" y="136" width="110" height="14" rx="5" fill="#c9ced6" stroke="#1d1b18" stroke-width="4"/><circle cx="250" cy="143" r="7" fill="#1d1b18"/></g>
        <g class="moth"><path d="M170 136q-24-20-30 0q4 12 30 2zM170 136q24-20 30 0q-4 12-30 2z" fill="#c9ad86" stroke="#1d1b18" stroke-width="3" stroke-linejoin="round"/><ellipse cx="170" cy="137" rx="4" ry="10" transform="rotate(90 170 137)" fill="#6b5640"/></g>
        <circle class="lamp" cx="334" cy="143" r="26" fill="#ffd36b" stroke="#1d1b18" stroke-width="4"/>
        <g class="fx-rays" stroke="#ff5a3c" stroke-width="5" stroke-linecap="round"><path d="M334 101v-14M368 113l10-10M300 113l-10-10"/></g>
      </g>
      <g class="log">
        <rect x="40" y="16" width="320" height="188" rx="8" fill="#fffdf6" stroke="#1d1b18" stroke-width="4"/>
        <path d="M58 168h284M58 186h284" stroke="#d6e2f5" stroke-width="2"/>
        <path d="M200 92q-44-40-58-4q-4 24 28 28q-24 8-14 24q12 12 44-28zM200 92q44-40 58-4q4 24-28 28q24 8 14 24q-12 12-44-28z" fill="#c9ad86" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
        <ellipse cx="200" cy="104" rx="7" ry="26" fill="#6b5640" stroke="#1d1b18" stroke-width="3"/>
        <rect x="150" y="112" width="100" height="18" rx="3" fill="#ffe59a" opacity=".8" transform="rotate(-6 200 121)"/>
        <text x="200" y="182" text-anchor="middle" font-family="DM Sans, system-ui, sans-serif" font-style="italic" font-size="16" fill="#1d1b18">First actual case of bug being found.</text>
      </g>
    </svg>`,
    css: `.f-computer-bug-relay .relay,.f-computer-bug-relay .log{transition:opacity .45s,transform .45s}
.f-computer-bug-relay .log{opacity:0;transform:translateY(16px)}
.f-computer-bug-relay[data-step="2"] .log{opacity:1;transform:none}
.f-computer-bug-relay[data-step="2"] .relay{opacity:0}
.f-computer-bug-relay .arm{transform-box:fill-box;transform-origin:92% 50%;transition:transform .5s cubic-bezier(.3,1.5,.5,1)}
.f-computer-bug-relay[data-step="1"] .arm{transform:rotate(14deg)}
.f-computer-bug-relay .moth{transform-box:fill-box;transform-origin:center;transform:translate(-120px,-90px) scale(0);transition:transform .7s cubic-bezier(.3,1.2,.5,1)}
.f-computer-bug-relay[data-step="1"] .moth{transform:translate(0,2px) scale(1)}
.f-computer-bug-relay .lamp{transition:fill .4s}
.f-computer-bug-relay:not([data-step="0"]) .lamp{fill:#fff}
.f-computer-bug-relay .fx-rays,.f-computer-bug-relay .amps{transition:opacity .3s}
.f-computer-bug-relay:not([data-step="0"]) .fx-rays,.f-computer-bug-relay:not([data-step="0"]) .amps{opacity:0}
.f-computer-bug-relay[data-step="0"] .amps{animation:f-computer-bug-relay-flow .8s linear infinite}
@keyframes f-computer-bug-relay-flow{to{stroke-dashoffset:-20}}`
  },
  'microwave-jostle': {
    steps: [
      'A magnetron sends out microwaves, whose field flips billions of times a second.',
      'Water and other molecules in food twist back and forth to follow it.',
      'All that jostling turns into heat, enough to soften a candy bar.'
    ],
    svg: `<svg viewBox="0 0 400 210" role="img" aria-label="A magnetron beaming microwaves at a candy bar, with a close-up of molecules twisting and heating">
      <rect x="18" y="128" width="72" height="62" rx="10" fill="#c9ced6" stroke="#1d1b18" stroke-width="4"/>
      <path d="M30 144h48M30 158h48M30 172h48" stroke="#1d1b18" stroke-width="3" stroke-linecap="round"/>
      <path class="wave" d="M96 163${Array.from({ length: 4 }, () => 'q6.5-14 13 0t13 0').join('')}" fill="none" stroke="#ff5a3c" stroke-width="4" stroke-linecap="round"/>
      <g class="bar"><rect x="202" y="150" width="76" height="28" rx="6" fill="#ff5a3c" stroke="#1d1b18" stroke-width="4"/><rect x="228" y="150" width="22" height="28" fill="#fff" stroke="#1d1b18" stroke-width="3"/></g>
      <path class="mwdrip" d="M210 176q0 18 7 18t7-18" fill="#6b4128" stroke="#1d1b18" stroke-width="2.5"/>
      <path d="M266 150l20-26" stroke="#1d1b18" stroke-width="3" stroke-dasharray="4 5"/>
      <circle class="zoom" cx="318" cy="80" r="66" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
      ${[[292, 50, 20], [340, 46, 140], [318, 84, 250], [282, 104, 80], [352, 104, 200], [318, 124, 320]].map(([x, y, r], i) => `<g transform="translate(${x} ${y}) rotate(${r})"><g class="m" style="animation-delay:-${i * 0.07}s"><circle cx="-9" cy="10" r="6" fill="#fff" stroke="#1d1b18" stroke-width="2.5"/><circle cx="9" cy="10" r="6" fill="#fff" stroke="#1d1b18" stroke-width="2.5"/><circle r="10" fill="#5b7fd6" stroke="#1d1b18" stroke-width="2.5"/></g></g>`).join('')}
      <g class="spin" fill="none" stroke="#ff5a3c" stroke-width="3.5" stroke-linecap="round"><path d="M268 64a24 24 0 0 1 8-32M370 88a24 24 0 0 1-6 34M290 140a24 24 0 0 1-22-24"/></g>
      <g class="heat" fill="none" stroke="#ff5a3c" stroke-width="4" stroke-linecap="round"><path d="M220 140q-6-8 0-16t0-16M240 140q-6-8 0-16t0-16M260 140q-6-8 0-16t0-16"/></g>
    </svg>`,
    css: `.f-microwave-jostle .wave{stroke-dasharray:8 6;animation:f-microwave-jostle-flow .6s linear infinite}
@keyframes f-microwave-jostle-flow{to{stroke-dashoffset:-14}}
.f-microwave-jostle .m{transform-box:fill-box;transform-origin:50% 30%}
.f-microwave-jostle[data-step="1"] .m{animation:f-microwave-jostle-twist .32s ease-in-out infinite alternate}
.f-microwave-jostle[data-step="2"] .m{animation:f-microwave-jostle-twist .14s ease-in-out infinite alternate}
@keyframes f-microwave-jostle-twist{from{transform:rotate(-35deg)}to{transform:rotate(35deg)}}
.f-microwave-jostle .zoom{transition:fill .6s}
.f-microwave-jostle[data-step="2"] .zoom{fill:#ffe1c4}
.f-microwave-jostle .spin{opacity:0;transition:opacity .3s}
.f-microwave-jostle:not([data-step="0"]) .spin{opacity:1}
.f-microwave-jostle .heat{opacity:0;transition:opacity .4s}
.f-microwave-jostle[data-step="2"] .heat{opacity:1}
.f-microwave-jostle .bar{transform-box:fill-box;transform-origin:bottom;transition:transform .6s}
.f-microwave-jostle[data-step="2"] .bar{transform:skewX(-6deg) scaleY(.9)}
.f-microwave-jostle .mwdrip{transform-box:fill-box;transform-origin:top;transform:scaleY(0);transition:transform .5s .3s}
.f-microwave-jostle[data-step="2"] .mwdrip{transform:scaleY(1)}`
  },
  'popsicle-overnight': {
    steps: [
      'As Epperson told it, he left a cup of flavoured water out with the stick still in it.',
      'That night was cold enough to freeze it solid.',
      'In the morning he pulled out a frozen drink on a stick.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A cup of flavoured water with a stirring stick freezes overnight and is pulled out as an ice pop">
      <rect x="20" y="194" width="360" height="16" rx="4" fill="#e8c79a" stroke="#1d1b18" stroke-width="4"/>
      <g class="fx-moon"><circle cx="70" cy="56" r="24" fill="#fff" stroke="#1d1b18" stroke-width="4"/><circle cx="82" cy="48" r="20" fill="#cdeedd"/></g>
      <g class="fx-sun"><circle cx="70" cy="56" r="20" fill="#ffd36b" stroke="#1d1b18" stroke-width="4"/><path d="M70 22v-8M70 98v-8M36 56h-8M112 56h-8M46 32l-6-6M94 80l6 6M94 32l6-6M46 80l-6 6" stroke="#1d1b18" stroke-width="4" stroke-linecap="round"/></g>
      <g class="pop">
        <rect x="194" y="90" width="12" height="94" rx="6" fill="#e8c79a" stroke="#1d1b18" stroke-width="3"/>
        <path class="ice" d="M156 132h88l-5 54h-78z" fill="#ff7a8a" stroke="#1d1b18" stroke-width="3" stroke-linejoin="round"/>
        <g class="frost" stroke="#fff" stroke-width="3" stroke-linecap="round"><path d="M176 146v12M170 152h12M222 160v12M216 166h12M200 176v-1"/></g>
      </g>
      <path d="M148 112h104l-10 80h-84z" fill="#fff" fill-opacity=".35" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
      <rect x="318" y="40" width="20" height="128" rx="10" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
      <rect class="merc" x="324" y="60" width="8" height="110" fill="#ff5a3c"/>
      <circle cx="328" cy="172" r="16" fill="#ff5a3c" stroke="#1d1b18" stroke-width="4"/>
      <path d="M340 132h12" stroke="#5b7fd6" stroke-width="4" stroke-linecap="round"/>
      <text x="356" y="138" font-family="DM Sans, system-ui, sans-serif" font-size="15" font-weight="700" fill="#1d1b18">0°C</text>
    </svg>`,
    css: `.f-popsicle-overnight .fx-moon,.f-popsicle-overnight .fx-sun{transform-box:fill-box;transform-origin:center;transform:scale(0);transition:transform .45s cubic-bezier(.3,1.6,.5,1)}
.f-popsicle-overnight[data-step="1"] .fx-moon,.f-popsicle-overnight[data-step="2"] .fx-sun{transform:scale(1)}
.f-popsicle-overnight .merc{transform-box:fill-box;transform-origin:bottom;transition:transform .9s}
.f-popsicle-overnight[data-step="1"] .merc{transform:scaleY(.28)}
.f-popsicle-overnight[data-step="2"] .merc{transform:scaleY(.5)}
.f-popsicle-overnight .ice{transition:fill .8s}
.f-popsicle-overnight:not([data-step="0"]) .ice{fill:#ffb3be}
.f-popsicle-overnight .frost{opacity:0;transition:opacity .5s .4s}
.f-popsicle-overnight:not([data-step="0"]) .frost{opacity:1}
.f-popsicle-overnight .pop{transition:transform .8s cubic-bezier(.3,1.3,.5,1)}
.f-popsicle-overnight[data-step="2"] .pop{transform:translateY(-78px)}`
  },
  'chocolate-chip-cookie-chips': {
    steps: [
      'Wakefield started with a bar of semi-sweet chocolate.',
      'She chopped it into small bits, she said with an ice pick.',
      'Baked into a brown sugar dough, the bits stayed as soft chunks.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A chocolate bar broken into bits that end up as chips in a cookie">
      <circle class="dough" cx="200" cy="112" r="94" fill="#e0a35c" stroke="#1d1b18" stroke-width="5"/>
      <g class="pick"><rect x="292" y="22" width="22" height="50" rx="9" fill="#ff5a3c" stroke="#1d1b18" stroke-width="4" transform="rotate(30 303 47)"/><path d="M290 70l-26 46" stroke="#1d1b18" stroke-width="5" stroke-linecap="round"/></g>
      <g fill="#6b4128" stroke="#1d1b18" stroke-width="3">${Array.from({ length: 8 }, (_, i) => {
        const c = i % 4, r = i >> 2, cx = 149 + c * 34, cy = 82 + r * 30;
        const s = [[-40, -32], [-14, -40], [16, -36], [44, -30], [-44, 28], [-10, 38], [20, 34], [46, 26]][i];
        const t = [[148, 72], [214, 60], [252, 104], [180, 120], [130, 140], [222, 150], [176, 176], [262, 160]][i];
        return `<rect class="p" x="${cx - 16}" y="${cy - 14}" width="32" height="28" rx="4" style="--sx:${s[0]}px;--sy:${s[1]}px;--sr:${i * 47 % 90 - 45}deg;--tx:${t[0] - cx}px;--ty:${t[1] - cy}px"/>`;
      }).join('')}</g>
    </svg>`,
    css: `.f-chocolate-chip-cookie-chips .p{transform-box:fill-box;transform-origin:center;transition:transform .6s cubic-bezier(.3,1.3,.5,1)}
.f-chocolate-chip-cookie-chips[data-step="1"] .p{transform:translate(var(--sx),var(--sy)) rotate(var(--sr)) scale(.55)}
.f-chocolate-chip-cookie-chips[data-step="2"] .p{transform:translate(var(--tx),var(--ty)) rotate(var(--sr)) scale(.45)}
.f-chocolate-chip-cookie-chips .dough{transform-box:fill-box;transform-origin:center;transform:scale(0);transition:transform .5s cubic-bezier(.3,1.4,.5,1)}
.f-chocolate-chip-cookie-chips[data-step="2"] .dough{transform:scale(1)}
.f-chocolate-chip-cookie-chips .pick{opacity:0;transition:opacity .3s}
.f-chocolate-chip-cookie-chips[data-step="1"] .pick{opacity:1;animation:f-chocolate-chip-cookie-chips-jab .5s ease-in-out 3}
@keyframes f-chocolate-chip-cookie-chips-jab{50%{transform:translate(-10px,16px)}}`
  },
  'tennis-ball-screen': {
    steps: [
      'Lawn tennis was first played with white or black balls.',
      'In 1972 yellow joined the rules, because viewers could see it better.',
      'Wimbledon stayed with white, which the grass stained green, until 1986.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A television showing a tennis court, beside a ball that changes from white to yellow, then to white stained with green">
      <path d="M92 34L70 10M116 34l22-24" stroke="#1d1b18" stroke-width="5" stroke-linecap="round"/>
      <rect x="20" y="32" width="216" height="160" rx="18" fill="#e08a4a" stroke="#1d1b18" stroke-width="5"/>
      <rect x="36" y="48" width="150" height="128" rx="14" fill="#7fb95e" stroke="#1d1b18" stroke-width="4"/>
      <path d="M52 164l20-100h78l20 100M44 126h134" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
      <path d="M40 110h142" stroke="#1d1b18" stroke-width="4"/>
      <g fill="#fff" stroke="#1d1b18" stroke-width="3"><circle cx="211" cy="72" r="10"/><circle cx="211" cy="104" r="10"/></g>
      <path d="M202 136h18M202 148h18M202 160h18" stroke="#1d1b18" stroke-width="3" stroke-linecap="round"/>
      <path d="M50 192v12M206 192v12" stroke="#1d1b18" stroke-width="6" stroke-linecap="round"/>
      <circle class="fx-small fx-felt" cx="80" cy="88" r="7" stroke="#1d1b18" stroke-width="2"/>
      <circle class="fx-felt" cx="318" cy="112" r="58" stroke="#1d1b18" stroke-width="5"/>
      <g class="fx-stain" fill="#7fb95e"><path d="M284 86q14-16 28-6 8 12-8 18-18 8-20-12zM326 130q20-10 28 4 0 18-18 18-18-4-10-22z"/><circle cx="296" cy="136" r="8"/><circle cx="346" cy="92" r="7"/></g>
      <path class="fx-seam" d="M282 68q34 42 2 90M356 68q-36 42-4 90" fill="none" stroke-width="6" stroke-linecap="round"/>
    </svg>`,
    css: `.f-tennis-ball-screen .fx-felt{fill:#fff;transition:fill .5s}
.f-tennis-ball-screen .fx-seam{stroke:#c9ced6;transition:stroke .5s}
.f-tennis-ball-screen[data-step="1"] .fx-felt{fill:#e4f04a}
.f-tennis-ball-screen[data-step="1"] .fx-seam{stroke:#fff}
.f-tennis-ball-screen .fx-stain{opacity:0;transition:opacity .5s}
.f-tennis-ball-screen[data-step="2"] .fx-stain{opacity:.75}
.f-tennis-ball-screen[data-step="2"] .fx-small{fill:#d5e8c8}
.f-tennis-ball-screen .fx-small{animation:f-tennis-ball-screen-rally 1.8s ease-in-out infinite alternate}
@keyframes f-tennis-ball-screen-rally{50%{transform:translate(34px,-14px)}100%{transform:translate(62px,62px)}}`
  },
  'stop-sign-colors': {
    steps: [
      'The first, in Detroit in 1915, was a white square with black letters.',
      'From the 1920s most were yellow octagons. Red faded, and was hard to see at night.',
      'In 1954, with red finishes that lasted, the standard became red.'
    ],
    svg: `<svg viewBox="0 0 400 230" role="img" aria-label="A stop sign changing from a white square to a yellow octagon to a red octagon">
      <rect x="192" y="160" width="16" height="62" fill="#c9ced6" stroke="#1d1b18" stroke-width="4"/>
      ${[
        ['a', 'M134 24h132v132H134z', '#fff', '#1d1b18'],
        ['b', 'M171 18h58l43 43v58l-43 43h-58l-43-43V61z', '#ffd36b', '#1d1b18'],
        ['c', 'M171 18h58l43 43v58l-43 43h-58l-43-43V61z', '#ff5a3c', '#fff']
      ].map(([k, d, bg, ink]) => `<g class="fx-s fx-${k}"><path d="${d}" fill="${bg}" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/><text x="200" y="104" text-anchor="middle" font-family="DM Sans, Arial, sans-serif" font-size="40" font-weight="700" textLength="106" lengthAdjust="spacingAndGlyphs" fill="${ink}">STOP</text></g>`).join('')}
      <path d="M52 200h112M236 200h112" stroke="#1d1b18" stroke-width="4" stroke-linecap="round"/>
      <g font-family="DM Sans, system-ui, sans-serif" font-size="18" font-weight="700" fill="#1d1b18" text-anchor="middle">${[['a', 60, '1915'], ['b', 60, '1920s'], ['c', 60, '1954']].map(([k, x, t]) => `<text class="fx-y fx-y${k}" x="${x}" y="96">${t}</text>`).join('')}</g>
    </svg>`,
    css: `.f-stop-sign-colors .fx-s{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.7) rotate(-20deg);transition:transform .5s cubic-bezier(.3,1.5,.5,1),opacity .25s}
.f-stop-sign-colors .fx-y{opacity:0;transition:opacity .3s}
.f-stop-sign-colors[data-step="0"] .fx-a,.f-stop-sign-colors[data-step="1"] .fx-b,.f-stop-sign-colors[data-step="2"] .fx-c{opacity:1;transform:none}
.f-stop-sign-colors[data-step="0"] .fx-ya,.f-stop-sign-colors[data-step="1"] .fx-yb,.f-stop-sign-colors[data-step="2"] .fx-yc{opacity:1}`
  },
  'bluetooth-runes': {
    steps: [
      'Hagall is the rune for H.',
      'Bjarkan is the rune for B.',
      'Lay one over the other and you have the logo.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="The runes for H and B sliding together to form the Bluetooth logo">
      <rect class="fx-badge" x="140" y="14" width="120" height="192" rx="58" fill="#4f8dff" stroke="#1d1b18" stroke-width="5"/>
      <g fill="none" stroke-width="13" stroke-linecap="round" stroke-linejoin="round">
        <path class="fx-h" d="M200 44v132M164 80l72 60M164 140l72-60"/>
        <path class="fx-b" d="M200 44v132l36-36-36-30 36-30z"/>
      </g>
      <g font-family="DM Sans, system-ui, sans-serif" font-size="22" font-weight="700" fill="#1d1b18" text-anchor="middle"><text class="fx-lh" x="100" y="212">H</text><text class="fx-lb" x="300" y="212">B</text></g>
    </svg>`,
    css: `.f-bluetooth-runes .fx-h,.f-bluetooth-runes .fx-b{stroke:#1d1b18;transition:transform .7s cubic-bezier(.3,1.2,.5,1),opacity .3s,stroke .4s}
.f-bluetooth-runes .fx-h{transform:translateX(-100px)}
.f-bluetooth-runes .fx-b{transform:translateX(100px)}
.f-bluetooth-runes[data-step="0"] .fx-b,.f-bluetooth-runes[data-step="0"] .fx-lb{opacity:.12}
.f-bluetooth-runes .fx-lh,.f-bluetooth-runes .fx-lb{transition:opacity .3s}
.f-bluetooth-runes[data-step="2"] .fx-h,.f-bluetooth-runes[data-step="2"] .fx-b{transform:none;stroke:#fff}
.f-bluetooth-runes[data-step="2"] .fx-lh,.f-bluetooth-runes[data-step="2"] .fx-lb{opacity:0}
.f-bluetooth-runes .fx-badge{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.6);transition:transform .5s .2s cubic-bezier(.3,1.5,.5,1),opacity .3s .2s}
.f-bluetooth-runes[data-step="2"] .fx-badge{opacity:1;transform:none}`
  },
  'ketchup-bottle': {
    steps: [
      'The first kê-tsiap was a sauce made from fermented fish.',
      'British cooks imitated it with things like mushrooms and walnuts.',
      'In 1812 a recipe was published with tomatoes.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A bottle whose sauce changes from fish to mushroom to tomato">
      <path d="M40 204h320" stroke="#1d1b18" stroke-width="5" stroke-linecap="round"/>
      <path class="fx-sauce" d="M256 78v14q0 12 12 22 12 12 12 30v44q0 14-14 14h-56q-14 0-14-14v-44q0-18 12-30 12-10 12-22V78z" stroke="none"/>
      <path d="M220 44h36v48q0 12 12 22 12 12 12 30v44q0 14-14 14h-56q-14 0-14-14v-44q0-18 12-30 12-10 12-22z" fill="none" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
      <rect x="214" y="18" width="48" height="28" rx="7" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
      <path d="M208 150q2-12 10-18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6"/>
      <path d="M150 122h28m-9-9 9 9-9 9" fill="none" stroke="#1d1b18" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
      <g class="fx-i fx-i0" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"><path d="M108 122l28-22v44zM36 122q36-42 82 0-46 42-82 0z" fill="#5b7fd6"/><circle cx="58" cy="116" r="4" fill="#1d1b18" stroke="none"/><path d="M78 108q9 14 0 28" fill="none" stroke-linecap="round"/></g>
      <g class="fx-i fx-i1" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"><path d="M70 122h28l4 42q-18 10-36 0z" fill="#fff4dd"/><path d="M36 124q0-46 48-46t48 46q-48 12-96 0z" fill="#b98a5e"/><g fill="#fff4dd" stroke="none"><circle cx="68" cy="100" r="6"/><circle cx="96" cy="94" r="7"/><circle cx="110" cy="112" r="4"/></g></g>
      <g class="fx-i fx-i2" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"><path d="M84 94q46-20 50 26 0 44-50 44t-50-44q4-46 50-26z" fill="#ff5a3c"/><path d="M84 96l-24-8 16-4 2-14 10 12 18-6-8 14z" fill="#8cc56a"/><path d="M50 118q2-12 10-14" fill="none" stroke="#ff9a86" stroke-width="5" stroke-linecap="round"/></g>
    </svg>`,
    css: `.f-ketchup-bottle .fx-sauce{fill:#c98a3a;transition:fill .7s}
.f-ketchup-bottle[data-step="1"] .fx-sauce{fill:#5b3a24}
.f-ketchup-bottle[data-step="2"] .fx-sauce{fill:#e2402a}
.f-ketchup-bottle .fx-i{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.4);transition:transform .45s cubic-bezier(.3,1.6,.5,1),opacity .25s}
.f-ketchup-bottle[data-step="0"] .fx-i0,.f-ketchup-bottle[data-step="1"] .fx-i1,.f-ketchup-bottle[data-step="2"] .fx-i2{opacity:1;transform:none}`
  },
  'bullet-train-boom': {
    steps: [
      'A fast train pushes a wave of air through a tunnel, and it leaves with a boom.',
      'A kingfisher dives from air into water and hardly makes a splash.',
      'A nose shaped like its beak slips into the tunnel more gently.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A blunt train causing a boom at a tunnel exit, a kingfisher diving into water, and a long-nosed train with only a small wave">
      <g class="fx-rail">
        <path d="M14 182h372" stroke="#1d1b18" stroke-width="5" stroke-linecap="round"/>
        <g class="fx-t fx-blunt"><path d="M-60 118h118q34 0 34 34v26H-60z" fill="#fff" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/><path d="M-58 158H90v18H-58z" fill="#5b7fd6"/><path d="M62 128q18 2 20 20H62z" fill="#1d1b18"/></g>
        <g class="fx-t fx-beak"><path d="M-60 118h60q50 2 112 48 6 10-6 12H-60z" fill="#fff" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/><path d="M-58 158H98l8 8q4 10-4 10H-58z" fill="#5b7fd6"/><path d="M12 126q20 4 38 18H18q-6 0-6-6z" fill="#1d1b18"/></g>
        <path d="M150 182V98q0-22 22-22h100q22 0 22 22v84z" fill="#8cc56a" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round"/>
        <path d="M150 182v-58q0-14 12-14t12 14v58z" fill="#1d1b18"/>
        <g class="fx-boom" fill="none" stroke="#ff5a3c" stroke-width="7" stroke-linecap="round"><path d="M312 116q16 24 0 48"/><path d="M332 102q28 38 0 76"/><path d="M352 88q40 52 0 100"/></g>
        <path class="fx-hush" d="M312 126q10 16 0 32" fill="none" stroke="#5b7fd6" stroke-width="5" stroke-linecap="round"/>
      </g>
      <g class="fx-bird">
        <path d="M30 138q20-12 42 0t42 0 42 0 42 0 42 0 42 0 42 0 42 0v72H30z" fill="#8ec5ff" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
        <g class="fx-dive"><g transform="translate(200 82) rotate(58)">
          <path d="M-52-8l-30-12 6 20-8 16 32-8z" fill="#4f8dff" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-58 0q20-32 62-24 28 4 32 24-8 22-34 24-42 2-60-24z" fill="#4f8dff" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-40 10q30 6 62-2 2 14-22 16-28 0-40-14z" fill="#ff9a4a"/>
          <path d="M34-10L92 2 34 12z" fill="#1d1b18" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="20" cy="-8" r="4" fill="#1d1b18"/>
        </g></g>
        <path class="fx-drops" d="M222 126l-6-12M262 126l6-12" stroke="#1d1b18" stroke-width="4" stroke-linecap="round"/>
      </g>
    </svg>`,
    css: `.f-bullet-train-boom .fx-rail,.f-bullet-train-boom .fx-bird,.f-bullet-train-boom .fx-t{transition:opacity .35s}
.f-bullet-train-boom .fx-bird,.f-bullet-train-boom .fx-beak,.f-bullet-train-boom .fx-hush{opacity:0}
.f-bullet-train-boom[data-step="1"] .fx-rail{opacity:0}
.f-bullet-train-boom[data-step="1"] .fx-bird{opacity:1}
.f-bullet-train-boom[data-step="2"] .fx-blunt,.f-bullet-train-boom[data-step="2"] .fx-boom{opacity:0}
.f-bullet-train-boom[data-step="2"] .fx-beak{opacity:1}
.f-bullet-train-boom .fx-boom path{animation:f-bullet-train-boom-out 1.2s ease-out infinite}
.f-bullet-train-boom .fx-boom path:nth-child(2){animation-delay:.15s}
.f-bullet-train-boom .fx-boom path:nth-child(3){animation-delay:.3s}
.f-bullet-train-boom[data-step="2"] .fx-hush{opacity:.8}
.f-bullet-train-boom .fx-dive{transform:translate(-44px,-70px)}
.f-bullet-train-boom[data-step="1"] .fx-dive{transform:none;transition:transform .6s .2s ease-in}
.f-bullet-train-boom .fx-drops{opacity:0}
.f-bullet-train-boom[data-step="1"] .fx-drops{opacity:1;transition:opacity .2s .8s}
@keyframes f-bullet-train-boom-out{0%{opacity:.2;transform:translateX(-8px)}40%{opacity:1}100%{opacity:.2;transform:translateX(6px)}}`
  },
  'play-doh-soot': {
    steps: [
      'Coal fires left a layer of soot on the wallpaper.',
      'Wiping a lump of soft dough over it lifted the soot off.',
      'Once homes gave up coal, the dough went to children instead.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="Sooty wallpaper wiped clean by a lump of dough, which is then shaped into a snail">
      <defs><clipPath id="pd-wall"><rect x="40" y="18" width="320" height="160" rx="10"/></clipPath></defs>
      <rect x="40" y="18" width="320" height="160" rx="10" fill="#fff4dd"/>
      <g clip-path="url(#pd-wall)">
        <g stroke="#cdeedd" stroke-width="18">${[60, 110, 160, 210, 260, 310, 360].map(x => `<path d="M${x} 10v180"/>`).join('')}</g>
        <g fill="#ff9ac1" stroke="#1d1b18" stroke-width="2.5">${[[85, 50], [185, 50], [285, 50], [135, 98], [235, 98], [335, 98], [85, 146], [185, 146], [285, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9"/>`).join('')}</g>
        <rect class="fx-soot" x="40" y="18" width="320" height="160" fill="#4a453f" opacity=".62"/>
      </g>
      <rect x="40" y="18" width="320" height="160" rx="10" fill="none" stroke="#1d1b18" stroke-width="5"/>
      <path d="M20 204h360" stroke="#1d1b18" stroke-width="5" stroke-linecap="round"/>
      <path class="fx-lump" d="M40 100q-4-34 28-34 30-4 32 30 2 34-28 34-30 2-32-30z" fill="#ffe1a8" stroke="#1d1b18" stroke-width="5"/>
      <g class="fx-toy" stroke="#1d1b18" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
        <path d="M138 200q-8-18 12-18h86q14 0 14-18v-22q0-16 16-16t16 16v30q0 28-28 28z" fill="#ffd36b"/>
        <path d="M260 128l-6-18M272 128l8-18" fill="none"/>
        <circle cx="192" cy="146" r="42" fill="#ff5a3c"/>
        <path d="M192 146q10-10 16 4 0 18-20 18-24-4-20-28 8-22 32-18" fill="none"/>
        <circle cx="268" cy="146" r="2.5" fill="#1d1b18"/>
      </g>
    </svg>`,
    css: `.f-play-doh-soot .fx-soot{transform-box:fill-box;transform-origin:right;transition:transform 1.3s ease-in-out}
.f-play-doh-soot:not([data-step="0"]) .fx-soot{transform:scaleX(0)}
.f-play-doh-soot .fx-lump{opacity:0;transform:translateX(-30px);transition:transform 1.3s ease-in-out,opacity .2s}
.f-play-doh-soot[data-step="1"] .fx-lump{opacity:1;transform:translateX(262px)}
.f-play-doh-soot[data-step="2"] .fx-lump{transform:translateX(262px)}
.f-play-doh-soot .fx-toy{opacity:0;transform-box:fill-box;transform-origin:bottom;transform:scale(.3);transition:transform .5s cubic-bezier(.3,1.6,.5,1),opacity .2s}
.f-play-doh-soot[data-step="2"] .fx-toy{opacity:1;transform:none}`
  },
  'upside-down-light-flip': {
    steps: [
      'The new light had red above green, like any other.',
      'The story goes that local boys kept breaking the red lens with stones.',
      'The city gave in and put green on top.'
    ],
    svg: `<svg viewBox="0 0 400 230" role="img" aria-label="A traffic light with red on top, a stone breaking the red lens, then the light turned over so green is on top">
      <path d="M60 16h280M200 16v14" stroke="#1d1b18" stroke-width="5" stroke-linecap="round"/>
      <g class="fx-light">
        <rect x="158" y="28" width="84" height="186" rx="20" fill="#ffd36b" stroke="#1d1b18" stroke-width="5"/>
        <circle cx="200" cy="64" r="21" fill="#ff5a3c" stroke="#1d1b18" stroke-width="4"/>
        <circle cx="200" cy="121" r="21" fill="#ffb03a" stroke="#1d1b18" stroke-width="4"/>
        <circle cx="200" cy="178" r="21" fill="#5fae45" stroke="#1d1b18" stroke-width="4"/>
        <g class="fx-crack"><circle cx="200" cy="64" r="21" fill="#7a2b22" stroke="#1d1b18" stroke-width="4"/><path d="M200 64l-14-12M200 64l4-19M200 64l19-4M200 64l10 16M200 64l-15 11" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
      </g>
      <path class="fx-stone" d="M54 176l14-10 16 6 2 16-14 10-16-6z" fill="#c9ced6" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"/>
      <g class="fx-luck" fill="#8cc56a" stroke="#1d1b18" stroke-width="4" stroke-linejoin="round"><path d="M322 128q4 28-10 46" fill="none" stroke-width="6" stroke-linecap="round"/><path d="M322 124q-28-15-20-31 10-13 20 2 10-15 20-2 8 16-20 31z"/><path d="M322 124q-15 28-31 20-13-10 2-20-15-10-2-20 16-8 31 20z"/><path d="M322 124q15 28 31 20 13-10-2-20 15-10 2-20-16-8-31 20z"/></g>
    </svg>`,
    css: `.f-upside-down-light-flip .fx-light{transform-box:fill-box;transform-origin:center;transition:transform .9s cubic-bezier(.4,1.4,.5,1)}
.f-upside-down-light-flip[data-step="2"] .fx-light{transform:rotate(180deg)}
.f-upside-down-light-flip .fx-crack{opacity:0}
.f-upside-down-light-flip[data-step="1"] .fx-crack{opacity:1;transition:opacity .1s .45s}
.f-upside-down-light-flip[data-step="1"] .fx-stone{animation:f-upside-down-light-flip-throw 1s ease-out forwards}
.f-upside-down-light-flip[data-step="2"] .fx-stone{opacity:0}
.f-upside-down-light-flip .fx-luck{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(0);transition:transform .5s .4s cubic-bezier(.3,1.6,.5,1),opacity .2s .4s}
.f-upside-down-light-flip[data-step="2"] .fx-luck{opacity:1;transform:none}
@keyframes f-upside-down-light-flip-throw{45%{transform:translate(100px,-116px)}100%{transform:translate(52px,14px)}}`
  },
  'smiley-tilt': {
    steps: [
      'Take a colon, a hyphen and a closing bracket.',
      'Give them a quarter turn and they make a face.',
      'Swap the bracket and it frowns. That one was for serious messages.'
    ],
    svg: `<svg viewBox="0 0 400 220" role="img" aria-label="A colon, hyphen and bracket turning a quarter turn to become a smiling face, then a frowning one">
      <circle class="fx-head" cx="200" cy="110" r="92" fill="#ffd36b" stroke="#1d1b18" stroke-width="5"/>
      <g class="fx-type">
        <g fill="#1d1b18"><circle cx="152" cy="88" r="11"/><circle cx="152" cy="132" r="11"/></g>
        <path d="M184 110h26" stroke="#1d1b18" stroke-width="13" stroke-linecap="round"/>
        <path class="fx-joy" d="M236 68q34 42 0 84" fill="none" stroke="#1d1b18" stroke-width="13" stroke-linecap="round"/>
        <path class="fx-sad" d="M252 68q-34 42 0 84" fill="none" stroke="#1d1b18" stroke-width="13" stroke-linecap="round"/>
      </g>
    </svg>`,
    css: `.f-smiley-tilt .fx-type{transform-origin:200px 110px;transition:transform .7s cubic-bezier(.3,1.4,.5,1)}
.f-smiley-tilt:not([data-step="0"]) .fx-type{transform:rotate(90deg)}
.f-smiley-tilt .fx-head{opacity:0;transform-box:fill-box;transform-origin:center;transform:scale(.5);transition:transform .5s .2s cubic-bezier(.3,1.5,.5,1),opacity .3s .2s}
.f-smiley-tilt:not([data-step="0"]) .fx-head{opacity:1;transform:none}
.f-smiley-tilt .fx-joy,.f-smiley-tilt .fx-sad{transition:opacity .25s}
.f-smiley-tilt .fx-sad,.f-smiley-tilt[data-step="2"] .fx-joy{opacity:0}
.f-smiley-tilt[data-step="2"] .fx-sad{opacity:1}`
  },
  'bendy-straw-folds': {
    steps: [
      'Friedman slid a screw into a straight paper straw.',
      'He wound floss around the paper to press it into the threads.',
      'With the screw out, the creased paper could bend without closing the tube.'
    ],
    svg: `<svg viewBox="0 0 400 200" role="img" aria-label="A cutaway of a paper straw with a screw inside, then the empty straw bending at the creases">
      <g stroke="#1d1b18" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">
        <path d="M51 92h136v32H51z" fill="#fff"/>
        <g class="fx-straight"><path d="M187 92h141v32H187" fill="#fff"/>
          <path d="M179 108l20-10h135v20H199z" fill="#9baac0"/><rect x="334" y="86" width="13" height="44" rx="4" fill="#9baac0"/>
          <path d="M209 99l-8 18m22-18-8 18m22-18-8 18m22-18-8 18" stroke-width="3"/>
          <path class="fx-floss" d="M175 53q14 4 20 36l-4 37q4 7 9 0l7-37q4-8 7 0l-6 37q4 7 9 0l7-37q4-8 7 0l-6 37q4 7 9 0l7-37q4-8 7 0l-6 37q-1 20 17 25" stroke="#3973b7" fill="none"/></g>
        <g class="fx-bent"><path d="M185 92q22 0 41-15l77-56 18 25-78 58q-24 20-58 20" fill="#fff"/>
          <path d="M193 92l1 31m6-32 5 30m2-32 8 30m-1-32 11 28m-4-32 14 26m-7-30 16 24" stroke="#ff5a3c" stroke-width="3"/></g>
      </g>
    </svg>`,
    css: `.f-bendy-straw-folds .fx-bent,.f-bendy-straw-folds .fx-floss,.f-bendy-straw-folds[data-step="2"] .fx-straight{opacity:0}
.f-bendy-straw-folds[data-step="1"] .fx-floss,.f-bendy-straw-folds[data-step="2"] .fx-bent{opacity:1}`
  },
  'referee-cards-signal': {
    steps: [
      'Aston borrowed amber for a yellow card: the player gets a caution.',
      'Red became the signal that the player must leave the pitch.'
    ],
    svg: `<svg viewBox="0 0 400 208" role="img" aria-label="A traffic light and a referee’s card change together from amber and yellow to red">
      <g stroke="#1d1b18" stroke-linejoin="round" stroke-width="4">
        <rect x="80" y="13" width="79" height="182" rx="17" fill="#353942"/>
        <g fill="#696d76"><circle class="fx-red" cx="120" cy="50" r="23"/><circle class="fx-amber" cx="120" cy="104" r="23"/><circle cx="120" cy="158" r="23"/></g>
        <path d="M175 104h38m-11-11 11 11-11 11" fill="none" stroke-linecap="round"/>
        <rect class="fx-card" x="234" y="45" width="87" height="121" rx="7" transform="rotate(7 277 105)" fill="#ffd36b"/>
      </g>
    </svg>`,
    css: `.f-referee-cards-signal[data-step="0"] .fx-amber{fill:#ffd36b}
.f-referee-cards-signal[data-step="1"] .fx-red,.f-referee-cards-signal[data-step="1"] .fx-card{fill:#ff5a3c}`
  },
  'penny-black-sheet': {
    steps: [
      'The stamp at the top left of the sheet reads A A.',
      'Move one place to the right and only the second letter changes.',
      'Move one place down and the first letter changes instead.'
    ],
    svg: `<svg viewBox="0 0 400 216" role="img" aria-label="The first two rows and three columns of a sheet, with a frame moving from A A to A B to B B">
      <g font-family="DM Sans, system-ui, sans-serif" font-weight="700" font-size="18" fill="#fff4d9" text-anchor="middle">
        ${['A','B'].flatMap((row,r) => ['A','B','C'].map((col,c) => `<g transform="translate(${74+c*84} ${12+r*96})">
          <rect width="84" height="96" fill="#fff4d9"/><rect x="4" y="4" width="76" height="88" fill="#383632"/>
          <path d="M21 65q15-4 13-14l-8-2 1-7-5-3 6-10q1-15 15-17 18-2 20 19 7 13-4 15l-5 1q-3 10 6 17z"/>
          <text x="15" y="86">${row}</text><text x="69" y="86">${col}</text></g>`)).join('')}
      </g>
      <rect class="fx-frame" x="74" y="12" width="84" height="96" rx="4" stroke="#ff5a3c" stroke-width="6" fill="none"/>
    </svg>`,
    css: `.f-penny-black-sheet .fx-frame{transition:transform .4s}
.f-penny-black-sheet[data-step="1"] .fx-frame{transform:translateX(84px)}
.f-penny-black-sheet[data-step="2"] .fx-frame{transform:translate(84px,96px)}`
  },
  'tactile-paving-patterns': {
    steps: ['The long ribs run in the direction of the path.', 'At the crossing, a patch of dots warns that the path meets the road.'],
    svg: `<svg viewBox="0 0 400 204" role="img" aria-label="A cane tip moves from ribbed paving to a patch of dots before the road">
      <g stroke="#1d1b18" stroke-linejoin="round" stroke-width="4">
        <rect x="22" y="76" width="288" height="104" rx="4" fill="#ffd36b"/><path d="M211 76v104"/>
        ${[91,119,147].map(y=>`<rect x="34" y="${y}" width="165" height="13" rx="6" fill="#ffeaa0" stroke-width="3"/>`).join('')}
        ${Array.from({length:9},(_,i)=>`<circle cx="${231+(i%3)*30}" cy="${97+Math.floor(i/3)*30}" r="7" stroke-width="3" fill="#ffeaa0"/>`).join('')}
        <path d="M310 62h67v130h-67z" fill="#626770"/><path d="M336 78h41m-41 28h41m-41 28h41m-41 28h41" stroke="#fff" stroke-width="12"/>
        <g class="fx-cane"><path d="M154 16l7 7-69 95-8-6z" fill="#fff"/><path d="M105 88l8 6-21 24-8-6z" fill="#ff5a3c"/><circle cx="86" cy="117" r="7" fill="#383632"/></g>
      </g>
    </svg>`,
    css: `.f-tactile-paving-patterns .fx-cane{transition:transform .5s}
.f-tactile-paving-patterns[data-step="1"] .fx-cane{transform:translateX(172px)}`
  },
  'letter-case-trays': {
    steps: ['To set “Cat”, the printer reaches up for the capital C.', 'The small a comes from the lower case.', 'The t comes from the lower case too.'],
    svg: `<svg viewBox="0 0 400 208" role="img" aria-label="A frame picks C from an upper tray and a and t from a lower tray as the printed word Cat appears">
      <g stroke="#1d1b18" stroke-width="4" stroke-linejoin="round" fill="#e5bb88"><rect x="30" y="31" width="174" height="56" rx="4"/><rect x="30" y="118" width="174" height="56" rx="4"/><path d="M88 31v56m58-56v56m-58 31v56m58-56v56"/></g>
      <g font-family="Georgia,serif" text-anchor="middle" font-size="33" fill="#1d1b18">
        ${[['A','B','C'],['a','t','e']].map((row,r)=>row.map((l,c)=>`<text x="${59+c*58}" y="${70+r*87}">${l}</text>`).join('')).join('')}
      </g>
      <rect class="fx-pick" x="148" y="33" width="54" height="52" rx="3" fill="none" stroke="#af351d" stroke-width="5"/>
      <rect x="232" y="61" width="143" height="84" rx="5" fill="#fff" stroke="#1d1b18" stroke-width="4"/>
      <text x="252" y="119" font-family="Georgia,serif" font-size="48" fill="#1d1b18">C<tspan class="fx-a">a</tspan><tspan class="fx-t">t</tspan></text>
    </svg>`,
    css: `.f-letter-case-trays .fx-pick{transition:transform .4s}
.f-letter-case-trays[data-step="1"] .fx-pick{transform:translate(-116px,87px)}
.f-letter-case-trays[data-step="2"] .fx-pick{transform:translate(-58px,87px)}
.f-letter-case-trays[data-step="0"] .fx-a,.f-letter-case-trays:not([data-step="2"]) .fx-t{opacity:0}`
  },
  'granny-smith-graft': {
    steps: ['The grower takes a shoot from the apple tree they want to copy.', 'The shoot is joined to a rooted tree so the two can grow together.', 'When the grafted shoot bears apples, they are the same variety as the original.'],
    svg: `<svg viewBox="0 0 400 216" role="img" aria-label="A leafy shoot joins a rooted stem and later bears a green apple">
      <g stroke="#1d1b18" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path d="M186 126l17-13 1 57 25 21-32-12-24 16 12-22-19 3 20-14z" fill="#ae764c"/>
        <g class="fx-shoot"><path d="M186 126l17-13-1-31 21-27-6-5-17 19-8-33-8 3 8 43z" fill="#9d6b46"/>
          <path d="M193 70q-29 1-39-26 32-1 39 26zm8 12q15-25 40-16-11 22-40 16z" fill="#8cc56a"/></g>
        <path class="fx-tie" d="M184 121l22 3m-22 3 22 3" stroke="#f9f0d2" stroke-width="5"/>
        <g class="fx-fruit"><path d="M218 55q19-21 44-15l-1 14" fill="none"/>
          <path d="M260 54c-26-14-41 9-28 34 6 12 14 19 23 15l7-1c13 6 24-9 28-22 6-22-11-38-30-26z" fill="#a4d85e"/></g>
        <path d="M146 169h27m44 0h39" stroke="#765640"/>
      </g>
    </svg>`,
    css: `.f-granny-smith-graft .fx-shoot{transition:transform .5s}
.f-granny-smith-graft[data-step="0"] .fx-shoot{transform:translate(42px,-22px)}
.f-granny-smith-graft[data-step="0"] .fx-tie,.f-granny-smith-graft:not([data-step="2"]) .fx-fruit{opacity:0}`
  }
});
