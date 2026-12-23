## ADDED Requirements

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
