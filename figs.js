window.FIGS = {
  'tittle-minims': {
    steps: [
      'In medieval script, “minimum” was fifteen near-identical strokes.',
      'Scribes added a slanted flick above each i so it stood out.',
      'Printing type rounded the flick into a dot: the tittle.'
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
