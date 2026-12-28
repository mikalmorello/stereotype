## ADDED Requirements

### Requirement: Broken playlists are hidden
A profile whose playlist no longer works SHALL be hidden, not deleted, until it works again.

#### Scenario: Playlist removed
- **WHEN** a link fails several checks in a row
- **THEN** the person is not shown

#### Scenario: Playlist restored
- **WHEN** the link works again
- **THEN** the person is shown again
