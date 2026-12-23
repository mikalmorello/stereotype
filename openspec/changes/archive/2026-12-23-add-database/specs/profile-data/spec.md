## ADDED Requirements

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
