## ADDED Requirements

### Requirement: Readable links that say nothing personal
A profile's link SHALL be two words from a hand-picked list, with a number only when the pair is taken, and SHALL NOT use the person's name or details.

#### Scenario: New profile
- **WHEN** a link is generated
- **THEN** it is an unused pair such as `lantern-otter`

#### Scenario: Name used as a link
- **WHEN** a profile's slug is not made from the list
- **THEN** the build fails and names the profile
