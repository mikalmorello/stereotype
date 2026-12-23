## Why
The site should be fun to use, with interactions that feel like one family: subtle, never jarring.

## What Changes
- Every interaction point is listed below, with what it does now and what could improve
- Shared timing: quick (0.15s) for presses, standard (0.3s) for hovers and color, slow (0.6s) for page changes
- Built 2026-12-23; the table below records the state before

Assessed from the code on 2026-12-23, not yet by trying it on a phone.

| Interaction | Now | Could improve |
| --- | --- | --- |
| First load | Blank page while the database answers, up to 2.5s | A quiet loading wall of color tiles that the faces fade into |
| Photos arriving | Pop in over the backdrop color | Short fade |
| Wall tile: hover, focus | Zoom and warmer backdrop | Keep |
| Wall tile: tap | Nothing until the page changes | Small press-in |
| Tile to profile and back | Face grows into the portrait | Keep |
| Keepers / Everyone button | No hover or press | Match the profile buttons |
| Keepers count | Number swaps | Small bump when it changes |
| Keep | Color floods from behind, button presses | Keep; add a little heart pop |
| Back to the wall | Grid icon comes apart | Keep; it sets the tone |
| Previous / next | Arrow buttons and keys | Swipe on phones |
| Play, close player | No hover or press | Same press as other buttons |
| Track rows | Color changes abruptly | Ease the color |
| Spotify player loading | Empty space | Quiet placeholder in the person's color |
| Corner player appearing, closing | Instant | Slide up and down |
| "They like" faces | Warmer backdrop | Same press-in as the wall |
| Test profile tag | Explanation only on mouse hover | Tap to show it |
| Music playing | Pattern, glow, color swell behind the playing face | Keep; do not add more motion on top |
| Empty keepers, page not found | Plain text | A small illustration |
| Reduced motion | Motion off | Keep; apply to everything added |
