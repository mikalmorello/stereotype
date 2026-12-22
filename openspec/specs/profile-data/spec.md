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
