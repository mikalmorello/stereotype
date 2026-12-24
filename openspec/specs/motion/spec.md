# motion Specification

## Purpose

One family of interactions and loading states.

## Requirements

### Requirement: Interactions work as one family
Every interaction SHALL give feedback that shares timing and style with the rest, without competing for attention.

#### Scenario: New interaction
- **WHEN** an interaction or loading state is added or changed
- **THEN** it is checked against the others and respects reduced motion

### Requirement: The menu opens pages in place
The menu SHALL cover the whole screen. Choosing a page SHALL change the address and hand over smoothly without a reload; on pages headed by that word, the word SHALL travel into the heading. With animations off, the page SHALL change at once.

#### Scenario: Opening About
- **WHEN** the visitor picks About in the menu
- **THEN** the address becomes `/about` and the word moves up to become the page's heading
