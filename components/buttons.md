# Buttons

### CMP-BTN-001 — Button hierarchy

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Buttons |
| **Source** | GOV.UK / Carbon button guidance |

**Requirement:** A view MUST NOT present multiple primary buttons of equal weight for competing actions.

**Bad:** Three filled primary buttons in one toolbar.

**Good:** One primary; others secondary/tertiary/ghost.

**Validation:**
- Visual hierarchy review
### CMP-BTN-002 — Disabled explains why when critical

| | |
|---|---|
| **Severity** | `SHOULD` |
| **Category** | Buttons |
| **Source** | Usability practice |

**Requirement:** If a primary action is disabled, the UI SHOULD explain how to enable it.

**Bad:** Gray Save with no hint.

**Good:** Inline hint: ‘Complete required fields to save’.

**Validation:**
- Disabled-state review
