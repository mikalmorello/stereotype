# accessibility Specification

## Purpose

The important parts of the site work for everyone.

## Requirements

### Requirement: Animations can be turned off
Every page SHALL offer a switch that turns all of the site's own animations off or on, remembered on that device. Until it is used, the device's reduced motion setting SHALL decide.

#### Scenario: Turning animations off
- **WHEN** the visitor presses "Turn off animations"
- **THEN** nothing on the site moves, on this and later visits, whatever the device setting is

### Requirement: Page changes are announced
Each page SHALL have its own title. When a page change removes the focused element, focus SHALL move to the new page; when focus is kept, the person now showing SHALL be described.

#### Scenario: Stepping to the next person
- **WHEN** a screen reader user activates "Next person"
- **THEN** focus stays there and the new person's photo description and bio are read out

### Requirement: The essentials work without sight or a mouse
Browsing, saving, playing and closing the player SHALL work by keyboard, with a focus ring visible on every background. What is playing and who is saved SHALL be conveyed in text. Decoration SHALL be hidden from screen readers.

#### Scenario: Reaching the player
- **WHEN** a keyboard user tabs into a page with a player
- **THEN** a shortcut takes them to it without passing every face
