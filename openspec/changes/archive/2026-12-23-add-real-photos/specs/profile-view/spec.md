## ADDED Requirements

### Requirement: Test profiles are labelled
A test user's profile page SHALL show a small "Test profile" tag on the picture.

#### Scenario: Opening a test user
- **WHEN** a visitor opens a profile whose role is `test`
- **THEN** the tag is shown; other roles have no tag

### Requirement: Photos or drawn faces
Visitors SHALL be able to switch the whole site between photos and drawn faces, and the choice SHALL be kept on the device.

#### Scenario: Animated on
- **WHEN** the visitor presses Animated on the wall
- **THEN** everyone with a drawn face shows it, with its own colors, and the rest keep their photo

#### Scenario: Photo cannot load
- **WHEN** a photo fails to load and the person has a drawn face
- **THEN** the drawn face is shown instead

### Requirement: Stock photos only for test users
The build SHALL fail when a profile that is not a test user has a stock photo.

#### Scenario: Stock photo on a real user
- **WHEN** a `user` or `admin` has an `unsplash/` photo
- **THEN** the build fails and names the profile
