# patterns Specification

## Purpose

Swappable background patterns shown while music plays.

## Requirements

### Requirement: Pattern while playing
A profile SHALL show a subtle repeating pattern behind its content only while music plays, never over the face.

#### Scenario: Play and pause
- **WHEN** the visitor plays and then pauses
- **THEN** the pattern fades in, moves, then fades out

### Requirement: Selectable pattern
Each profile SHALL be able to name a pattern, with a default when it does not, and the build SHALL fail on an unknown name.

#### Scenario: Choosing
- **WHEN** a profile sets `pattern` to `ripples`
- **THEN** that pattern is used on its page
