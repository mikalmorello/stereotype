## ADDED Requirements

### Requirement: No AI photos
The build SHALL fail when a stock photo was uploaded in August 2022 or later, when realistic AI images became common.

#### Scenario: Recent stock photo
- **WHEN** a test user's stock photo is newer than that
- **THEN** the build fails and names the profile
