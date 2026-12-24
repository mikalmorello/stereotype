## Why
Everything that matters on the site should work with a keyboard and a screen reader, and anyone should be able to turn the motion off.

## What Changes
- A switch in the footer turns all animations off or on. Until it is used, the device's reduced motion setting decides
- Each page has its own title; moving between pages moves focus, or describes the person now showing
- Keyboard shortcuts past the faces to the player; focus rings that show on dark buttons too
- The playing song and playlist lists are exposed to screen readers
- Darker playing row, so its text passes contrast on every color
- Photo descriptions no longer mention backgrounds that were cut out

Hearts, patterns and other decoration stay hidden from screen readers.

## Capabilities
### New Capabilities
- `accessibility`

### Modified Capabilities

## Impact
Layout, pages, player, styles and `src/lib/motion.js`. Descriptions need `node scripts/push-profiles.js`.
