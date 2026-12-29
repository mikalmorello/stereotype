# Animation rules

Proposed, waiting on the owner's review. Full list of current animations, sources and the walk-through:
https://claude.ai/artifact/7D3LGwAQNVc7JG981aMrpp

## Follow now
- One thing travels on a page change. Text fades. Buttons, tags and glows come after it lands.
- Nothing replays on arrival: saved color, hearts and patterns animate only on the person's own action.
- What flies must match what lands: same crop, same shape, nothing trimmed at the end.
- Animate transform and opacity, not layout or paint. No large blur filters.
- Leaving is quicker than arriving. Most motion under 300 ms; 400 ms only for a picture crossing the screen.
- Respect reduced motion (`[data-motion='off']`).
- Check by filming slowed down (desktop and phone sizes), then on a real phone. Say what is unverified.

## Proposed, not yet applied
Quick 150 ms, standard 300 ms, leave 200 ms, travel 400 ms.
Arrive `cubic-bezier(0, 0, 0.2, 1)`, leave `cubic-bezier(0.4, 0, 1, 1)`, move `cubic-bezier(0.4, 0, 0.2, 1)`.
