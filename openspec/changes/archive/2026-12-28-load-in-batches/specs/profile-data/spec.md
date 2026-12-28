## ADDED Requirements

### Requirement: People arrive in batches
The site SHALL read people from the database 24 at a time, and SHALL read someone outside those batches only when a link, a save or a like calls for them.

#### Scenario: Asking for more
- **WHEN** the visitor uses Load more, or steps near the end of those loaded
- **THEN** the next batch is read, with nobody repeated

#### Scenario: Direct link
- **WHEN** a visitor opens the link of someone not in the first batch
- **THEN** that person is shown
