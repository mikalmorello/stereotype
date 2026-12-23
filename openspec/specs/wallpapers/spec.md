# wallpapers Specification

## Purpose

Backdrops behind profile photos.

## Requirements

### Requirement: Wallpaper backdrop
Each face SHALL sit on a repeating wallpaper pattern, the same one everywhere that person appears, without altering the face.

#### Scenario: Opening a face
- **WHEN** a visitor opens a face from the wall
- **THEN** the profile shows the same pattern and colors

### Requirement: Choosing a wallpaper
A profile SHALL be able to name its pattern and colorway, and one that names neither SHALL still get both.

#### Scenario: Adding a person
- **WHEN** a profile is added without a wallpaper
- **THEN** it appears with one

#### Scenario: Misspelled choice
- **WHEN** a profile names a pattern or colorway that does not exist
- **THEN** the build fails and says which
