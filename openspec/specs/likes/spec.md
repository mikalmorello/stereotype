# likes Specification

## Purpose

Curated likes that lead from person to person.

## Requirements

### Requirement: Follow likes
A profile SHALL show the faces of the published people it likes, each linking to their profile.

#### Scenario: Diving deeper
- **WHEN** a visitor picks a liked face
- **THEN** that profile opens and shows whom they like

### Requirement: Valid likes
The build SHALL fail when a like names an unknown profile, itself or a duplicate.

#### Scenario: Bad slug
- **WHEN** a likes list names a profile that does not exist
- **THEN** the build fails
