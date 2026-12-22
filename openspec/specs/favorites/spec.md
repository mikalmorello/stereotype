# favorites Specification

## Purpose

Saving profiles on this device.

## Requirements

### Requirement: Save on this device
A visitor SHALL be able to save and unsave a profile without an account, and saves SHALL persist in that browser.

#### Scenario: Returning visitor
- **WHEN** a visitor saves a face and reloads the site
- **THEN** it is still saved

### Requirement: Saved view
The site SHALL list everyone saved and SHALL NOT distort any face to mark it.

#### Scenario: Viewing saves
- **WHEN** a visitor opens the saved view
- **THEN** only saved profiles appear, or a note that nothing is saved yet
