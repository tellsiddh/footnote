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
  }
});
