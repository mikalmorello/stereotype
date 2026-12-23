# profile-view Specification

## Purpose

The profile page and its player.

## Requirements

### Requirement: Profile page
A profile SHALL show the photo, the blurb if any and the playlist player, and SHALL NOT show the name.

#### Scenario: Opening a face
- **WHEN** a visitor picks a face
- **THEN** that profile opens at its own link

#### Scenario: Keyboard
- **WHEN** the visitor presses the left, right or Escape key
- **THEN** they move to the previous or next person, or back to the wall

### Requirement: Test profiles are labelled
A test user's profile page SHALL show a small "Test profile" tag on the picture.

#### Scenario: Opening a test user
- **WHEN** a visitor opens a profile whose role is `test`
- **THEN** the tag is shown; other roles have no tag

### Requirement: Photos or drawn faces
The site SHALL show photos or drawn faces according to one setting in the code, photos by default, with no control for visitors.

#### Scenario: Drawn faces set
- **WHEN** the setting is on
- **THEN** everyone with a drawn face shows it, with its own colors, and the rest keep their photo

#### Scenario: Photo fails
- **WHEN** a photo fails to load and the person has a drawn face
- **THEN** the drawn face is shown instead

### Requirement: Stock photos only for test users
The build SHALL fail when a profile that is not a test user has a stock photo.

#### Scenario: Stock photo on a real user
- **WHEN** a `user` or `admin` has an `unsplash/` photo
- **THEN** the build fails and names the profile

### Requirement: Photos stand on the site's backdrop
Test users' photos SHALL have their background removed and SHALL stand on a color from the site's coordinated set.

#### Scenario: Viewing a face
- **WHEN** a photo is shown
- **THEN** only the person is visible, on the site's backdrop
