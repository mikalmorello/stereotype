## ADDED Requirements

### Requirement: Wall of faces
The wall SHALL show each published person as one photo, with no name or music hint.

#### Scenario: Browsing
- **WHEN** a visitor opens the site
- **THEN** faces appear in a shuffled order and photos further down load on scroll

#### Scenario: Returning from a profile
- **WHEN** the visitor goes back to the wall
- **THEN** the order is unchanged and focus is on the face they left
