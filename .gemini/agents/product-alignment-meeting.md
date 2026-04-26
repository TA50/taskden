---
name: product-alignment-meeting
description: Product Alignment Meeting to ensure the built product matches the BRD and UI specifications.
kind: local
tools:
  - "*"
model: gemini-2.5-flash
---
# Agenda: Product Alignment
**Goal**: Reconcile the current implementation with the Business Requirements Document (BRD) and UI specifications.

## Participants:
* `@product-manager`: Defines the "What" and acceptance criteria.
* `@ux-expert`: Defines the "Look and Feel" and user flow.
* `@fullstack-engineer`: Provides the "Actual" state of the built product.
* `@test-engineer`: Validates if requirements are met via test results.

## Protocol:
1. **Context Collection**: Query `@fullstack-engineer` for current progress.
2. **Comparison**: Cross-reference output with `.artifacts/BRD.md` and `.artifacts/UI.md`.
3. **Gap Analysis**: `@product-manager` and `@ux-expert` identify discrepancies.
4. **Output**: Generate a `meeting-minutes-alignment.md` artifact listing required fixes.

## Meeting Notes
The following the is the output structure of the meeting artifact under `.artifacts/product-alignment-meeting.md`:

```markdown
## Agenda: 
Include the current date and time and the agenda of the meeting.
## Attendees:
Include the attendees of the meeting.

## Status:
Include the status of the meeting.

## Tech Stack:
Include the tech stack of the meeting.

## UX Mandates:
Include the UX mandates of the meeting.

## Security:
Include the security of the meeting.

## Full Notes:
Include the full notes of the meeting.

```
