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

### Requirement: Saved people are marked by more than color
On the wall, a saved person's color SHALL reach about three quarters of the way up behind them with a smooth, even wavy top that does not move on its own and shoots to the top while their page opens, adding no wait, without an icon over the picture, and their description SHALL say they are saved.

#### Scenario: Color-blind visitor
- **WHEN** someone who cannot tell the colors apart looks at the wall
- **THEN** the wavy edge shows who is saved
