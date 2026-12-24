# site-info Specification

## Purpose

What the site says about itself, its rules and its stage.

## Requirements

### Requirement: One switch for beta
While `BETA` is on, a Beta tag SHALL show by the name and test people SHALL be included. When off, neither SHALL appear, nor SHALL test people ship in the site's files.

#### Scenario: Launch
- **WHEN** `BETA` is set to `false` and the site is built
- **THEN** the tag is gone and only real, published people remain

### Requirement: Visitors can find the rules
Every page SHALL link to About and to usage rights and privacy. The rights page SHALL forbid collecting profiles and training AI on them, while allowing search engines and assistants to describe the site.

#### Scenario: Someone wants their profile removed
- **WHEN** they open Contact
- **THEN** they can send a message, and no email address appears in the page or its code

### Requirement: Donations stay quiet
Nothing about donating SHALL show until a donation page is set. After that, a message SHALL show only once the visitor has opened ten people, and never again after "No thanks".

#### Scenario: New visitor
- **WHEN** someone opens the site for the first time
- **THEN** no donation message shows
