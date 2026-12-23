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
While music plays the wall SHALL move subtly and mark whose music it is, unless reduced motion is requested.

#### Scenario: Browsing while listening
- **WHEN** the visitor is on the wall with music playing
- **THEN** the faces breathe gently and the playing face carries a marker
