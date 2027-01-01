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

### Requirement: A private photo
With photo upload on, a new account SHALL need a photo for its playlist. The site SHALL shrink it before sending, and it SHALL be at most 300 KB, kept with the default playlist it goes with (one playlist for now), readable only by its owner and an admin, and removed with the account.

#### Scenario: Someone else's photo
- **WHEN** anyone else asks for it
- **THEN** the database refuses

### Requirement: The active playlist's picture
Wherever a person is shown, their picture SHALL be the one that goes with their active playlist. With one playlist, that is the default.

#### Scenario: On the wall
- **WHEN** an approved person appears on the wall
- **THEN** their default playlist's picture is shown

### Requirement: Review by an admin
An admin SHALL be able to see every account's photo, playlist and bio at `/review`, and approve, hide or delete each. Nobody else SHALL see that page or the list. An admin SHALL NOT be able to change what someone wrote, and nobody can become an admin from the site.

#### Scenario: Approving
- **WHEN** the admin approves an account
- **THEN** the decision is kept with exactly what was looked at, and they appear on the wall

#### Scenario: Edited after approval
- **WHEN** a person changes their photo, playlist or bio after a decision
- **THEN** their account is waiting again, and the wall keeps showing what was approved until the next decision

#### Scenario: Deleting
- **WHEN** the admin deletes an account after confirming
- **THEN** its photo, playlist, bio and decision are removed; the Google sign-in itself stays until removed in the Firebase console

#### Scenario: Anyone else
- **WHEN** someone who is not an admin opens `/review`
- **THEN** they see the missing page, and the database refuses the list

### Requirement: Approved people on the wall
An approved person SHALL appear on the wall and have a page like everyone else, with a two-word link not built from anything about them, their bio and their SoundCloud playlist. Nothing public SHALL lead back to their account.

#### Scenario: Hidden later
- **WHEN** the admin hides them
- **THEN** their page and picture are removed, and approving them again gives back the same link

#### Scenario: Leaving
- **WHEN** they delete their account
- **THEN** their page and picture go with it

### Requirement: Backgrounds cut out before approval
The approval page SHALL cut the person out of their photo in the admin's own browser, free and without sending the photo anywhere, and SHALL show the result, on the color it will have, before it can be approved. The photo they sent SHALL NOT be made public.

#### Scenario: No person found
- **WHEN** no face can be found in the photo
- **THEN** the page says so and the account cannot be approved
