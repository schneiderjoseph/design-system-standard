# Dialogs / modals

### CMP-DLG-001 — Dialog accessibility pattern

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Dialogs |
| **Source** | APG Dialog (Modal) |

**Requirement:** Modal dialogs MUST: label the dialog, trap focus, close on Escape, restore focus, and inert background content.

**Bad:** Div overlay, focus escapes to page, no Escape.

**Good:** APG-compliant dialog component.

**Validation:**
- Keyboard + SR smoke test
