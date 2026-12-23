# site-shell Specification

## Purpose

Routing, direct links and deployment of the static site.

## Requirements

### Requirement: Direct links open
Every in-app address SHALL open the matching page when loaded directly.

#### Scenario: Opening a profile link
- **WHEN** a visitor loads `/p/lantern-otter` under the site's base address
- **THEN** the profile page for `lantern-otter` is shown

#### Scenario: Unknown address
- **WHEN** a visitor loads an address with no page
- **THEN** a not-found page with a link to the wall is shown

### Requirement: Movable base address
The site SHALL take its base address from a single build setting.

#### Scenario: Custom domain
- **WHEN** the Pages configuration changes to a custom domain and the site is redeployed
- **THEN** pages and assets load without any code change

### Requirement: Automated build and deploy
The site SHALL deploy on every push to main, and pull requests SHALL be build-checked.

#### Scenario: Push to main
- **WHEN** a commit lands on main
- **THEN** the site is built and published to GitHub Pages

### Requirement: Forgiving links
Links within the site SHALL work regardless of capitals, extra slashes, spaces or stray punctuation.

#### Scenario: Capitals
- **WHEN** a visitor opens `/P/Odette/`
- **THEN** they see that profile and the address reads `/p/lantern-otter`
