# profile-view Specification

## Purpose

The profile page and its player.

## Requirements

### Requirement: Profile page
A profile SHALL show the photo, the blurb if any and the playlist player, and SHALL NOT show the name.

#### Scenario: Opening a face
- **WHEN** a visitor picks a face
- **THEN** that profile opens at its own link

#### Scenario: Keyboard
- **WHEN** the visitor presses the left, right or Escape key
- **THEN** they move to the previous or next person, or back to the wall
