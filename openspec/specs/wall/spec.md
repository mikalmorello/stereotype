# wall Specification

## Purpose
How visitors find people.

## Requirements

### Requirement: Load more
The wall and the saved list SHALL show 24 people at first and 24 more each time the visitor asks.

#### Scenario: More people than fit
- **WHEN** a list holds more people than are showing
- **THEN** a Load more button follows the last face, and using it adds the next people in the same order

#### Scenario: Nothing left
- **WHEN** everyone in the list is showing
- **THEN** there is no button

#### Scenario: Returning from a profile
- **WHEN** the visitor goes back to the list
- **THEN** the people already loaded are still there, including the one they were viewing
