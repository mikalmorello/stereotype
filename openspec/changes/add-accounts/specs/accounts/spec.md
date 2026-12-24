## ADDED Requirements

### Requirement: Own account only
A person signed in with Google SHALL be able to create, read, change and delete their own account record, and nobody else's. It SHALL hold only a playlist link and a bio of at most 100 characters.

#### Scenario: Someone else's record
- **WHEN** a signed-in person asks for another person's record
- **THEN** the database refuses

### Requirement: A working public playlist
The playlist SHALL be checked with SoundCloud before it can be saved, with a hint and help beside the field and a plain message when the link is wrong.

#### Scenario: A single song
- **WHEN** the link is to one song
- **THEN** the person is told to paste a playlist link and cannot save

### Requirement: Leaving
A person SHALL be able to delete their account after confirming, which removes the record and the sign-in.

#### Scenario: Deleting
- **WHEN** the person confirms
- **THEN** they are signed out and told the account was deleted
