# profile-data Specification

## Purpose

Profile data, its validation and which profiles appear.

## Requirements

### Requirement: Validated profile data
The build SHALL fail when a profile is invalid.

#### Scenario: Bad entry
- **WHEN** a slug repeats, a required field is missing, a blurb exceeds 100 characters or a playlist link is not Spotify
- **THEN** the build fails and names the profile

### Requirement: Only published profiles appear
The site SHALL show only profiles marked as published.

#### Scenario: Unpublished profile
- **WHEN** a profile has `published` set to false
- **THEN** it is not on the wall and its link shows not-found

### Requirement: Profile roles
Every profile SHALL have a role of `user`, `admin` or `test`, and the build SHALL fail otherwise.

#### Scenario: Missing or unknown role
- **WHEN** a profile has no role or one that is not listed
- **THEN** the build fails and names the profile

### Requirement: Test users can be turned off
One setting SHALL remove every test user from the site without changing the other profiles.

#### Scenario: Test users off
- **WHEN** the setting is off
- **THEN** test users are not on the wall or among likes, and their links show not-found
