# now-playing Specification

## Purpose

Playback that carries on across pages.

## Requirements

### Requirement: Music carries on
Playback SHALL continue when the visitor leaves the profile, until they start another profile's music or close the player.

#### Scenario: Back to the wall
- **WHEN** music is playing and the visitor returns to the wall
- **THEN** it keeps playing in a corner player with play, pause and close

#### Scenario: Another person
- **WHEN** the visitor starts music on a different profile
- **THEN** the earlier music stops

### Requirement: Wall shows playback
While music plays the wall SHALL mark whose music it is with a slow color change behind that person, unless reduced motion is requested. Faces SHALL NOT move. The playing song SHALL be marked with the same bold color, never a fixed red.

#### Scenario: Browsing while listening
- **WHEN** the visitor is on the wall with music playing
- **THEN** every face stays still, and the playing face carries a marker while its background color swells and settles
