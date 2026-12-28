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

### Requirement: Readable links that say nothing personal
A profile's link SHALL be two words from a hand-picked list, with a number only when the pair is taken, and SHALL NOT use the person's name or details.

#### Scenario: New profile
- **WHEN** a link is generated
- **THEN** it is an unused pair such as `lantern-otter`

#### Scenario: Name used as a link
- **WHEN** a profile's slug is not made from the list
- **THEN** the build fails and names the profile

### Requirement: No AI photos
The build SHALL fail when a stock photo was uploaded in August 2022 or later, when realistic AI images became common.

#### Scenario: Recent stock photo
- **WHEN** a test user's stock photo is newer than that
- **THEN** the build fails and names the profile

### Requirement: Whole head in the frame
A person SHALL be published only if their whole head, including hair and any hat, is inside the picture.

#### Scenario: Cropped head
- **WHEN** the top or back of a head is cut off
- **THEN** that person is not published

### Requirement: Public access is read only
Visitors SHALL be able to read published profiles and SHALL NOT be able to write anything or read names.

#### Scenario: Visitor reads
- **WHEN** a visitor asks for profiles
- **THEN** they get published ones only, without names

#### Scenario: Visitor writes
- **WHEN** a visitor tries to change a profile
- **THEN** it is refused

### Requirement: The site survives a database outage
The site SHALL show the built-in profiles when the database cannot be reached.

#### Scenario: Database down
- **WHEN** the database does not answer
- **THEN** the wall still shows people

### Requirement: People arrive in batches
The site SHALL read people from the database 24 at a time, and SHALL read someone outside those batches only when a link, a save or a like calls for them.

#### Scenario: Asking for more
- **WHEN** the visitor uses Load more, or steps near the end of those loaded
- **THEN** the next batch is read, with nobody repeated

#### Scenario: Direct link
- **WHEN** a visitor opens the link of someone not in the first batch
- **THEN** that person is shown
