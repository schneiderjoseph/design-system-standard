---
id: STATE-004
title: Unsaved changes
severity: SHOULD
status: active
domain: states
source:
  - NN/g
applies_to:
  - forms
success_criteria:
  []
requirement: >
  Views with unsaved edits SHOULD warn before destructive navigation.
validation:
  automated: false
  manual: true
exceptions: documented-only
---

# STATE-004 — Unsaved changes

**Requirement:** Views with unsaved edits SHOULD warn before destructive navigation.

**Bad:** Back discards form silently.

**Good:** Leave without saving? confirm.

## Validation

- Design or engineering review

## Lifecycle

- Status: `active`
- Exceptions: `documented-only`
