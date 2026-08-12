# Focus

### A11Y-FOCUS-001 — Visible focus

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Focus |
| **Source** | WCAG 2.4.7, 2.4.13 (enhanced) |

**Requirement:** Keyboard-operable controls MUST show a visible focus indicator (`:focus-visible` or equivalent).

**Bad:** `outline: none` with no replacement.

**Good:** High-contrast focus ring meeting target/contrast guidance.

**Validation:**
- Keyboard tab through page
### A11Y-FOCUS-002 — Focus restoration

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Focus |
| **Source** | APG dialog pattern |

**Requirement:** When a dialog/drawer closes, focus MUST return to a sensible origin control.

**Bad:** Focus dumped on `<body>`.

**Good:** Restore to opener.

**Validation:**
- Open/close dialog test
