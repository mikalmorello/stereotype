# Animation rules

Applied; the owner is still reviewing the feel. Full list of current animations, sources and the walk-through:
https://claude.ai/artifact/7D3LGwAQNVc7JG981aMrpp

## Rules
- One thing travels on a page change. Text fades. Buttons, tags and glows come after it lands.
- Nothing replays on arrival: saved color, hearts and patterns animate only on the person's own action.
- What flies must match what lands: same crop, same shape, nothing trimmed at the end.
- Animate transform and opacity, not layout or paint. No large blur filters.
- Leaving is quicker than arriving. Most motion under 300 ms; 400 ms only for a picture crossing the screen.
- Respect reduced motion (`[data-motion='off']`).
- Check by filming slowed down (desktop and phone sizes), then on a real phone. Say what is unverified.

## Shared timing
Defined at the top of `src/index.scss`; use these, not new numbers.
- `--quick` 150 ms (presses, small fades), `--leave` 200 ms (going away, crossfades), `--standard` 300 ms (arriving), `--travel` 400 ms (crossing the screen).
- `--ease` arrive `cubic-bezier(0, 0, 0.2, 1)`, `--exit` `cubic-bezier(0.4, 0, 1, 1)`, `--move` `cubic-bezier(0.4, 0, 0.2, 1)`.

Between people: fade out (`--leave`), then fade in (`--standard`, after 160 ms). Opacity only, nothing moves.

Deliberate exceptions: saving someone (700 ms flood and wave, floating hearts), playing loops, loading tiles.
