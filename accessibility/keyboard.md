# Keyboard

### A11Y-KBD-001 — All functionality via keyboard

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Keyboard |
| **Source** | WCAG 2.1.1 |

**Requirement:** All functionality MUST be operable through a keyboard interface (exceptions per WCAG only).

**Bad:** Drag-only reorder with no keyboard alternative.

**Good:** Keyboard affordance or alternative flow.

**Validation:**
- Tab/Arrow/Enter/Escape pass
### A11Y-KBD-002 — No unexpected keyboard traps

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Keyboard |
| **Source** | WCAG 2.1.2 |

**Requirement:** Focus MUST be able to move away from components unless a modal pattern intentionally traps and provides Escape/close.

**Bad:** Widget eats Tab forever.

**Good:** Trap only in dialogs with clear exit.

**Validation:**
- Keyboard walkthrough
