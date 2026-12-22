# site-shell Specification

## Purpose

TBD - created by archiving change add-initial-scaffold. Update Purpose after archive.

## Requirements

### Requirement: Direct links open
Every in-app address SHALL open the matching page when loaded directly.

#### Scenario: Opening a profile link
- **WHEN** a visitor loads `/p/odette` under the site's base address
- **THEN** the profile page for `odette` is shown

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
