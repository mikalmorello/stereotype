## MODIFIED Requirements

### Requirement: Photos or drawn faces
The site SHALL show photos or drawn faces according to one setting in the code, photos by default, with no control for visitors.

#### Scenario: Drawn faces set
- **WHEN** the setting is on
- **THEN** everyone with a drawn face shows it, with its own colors, and the rest keep their photo

#### Scenario: Photo fails
- **WHEN** a photo fails to load and the person has a drawn face
- **THEN** the drawn face is shown instead
