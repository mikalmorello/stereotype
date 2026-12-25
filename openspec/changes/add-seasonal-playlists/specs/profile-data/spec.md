## ADDED Requirements

### Requirement: Several playlists per person
A person SHALL be able to keep more than one playlist and choose which one their profile shows. Each playlist SHALL have its own picture of the person, shown with it.

#### Scenario: Swapping for the season
- **WHEN** a person switches to another of their playlists
- **THEN** their profile shows that playlist and its picture

#### Scenario: Returning to a saved playlist
- **WHEN** a visitor saved a person while on one playlist and opens them from their saved people
- **THEN** the profile opens on that playlist

#### Scenario: No playlist named
- **WHEN** a visitor opens a person without choosing a playlist
- **THEN** the default playlist and its picture show, as on the wall

#### Scenario: Saved playlist was deleted
- **WHEN** a visitor opens a saved entry whose playlist is gone
- **THEN** the person's default playlist shows

### Requirement: Managing playlists
A person SHALL be able to create and delete playlists and set which one is the default.

#### Scenario: Changing the default
- **WHEN** a person sets another playlist as default
- **THEN** the wall shows that playlist's picture
