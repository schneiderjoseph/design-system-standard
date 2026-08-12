# Contrast

### A11Y-CNT-001 — Text contrast AA

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Contrast |
| **Source** | WCAG 1.4.3 |

**Requirement:** Normal text MUST meet WCAG AA contrast (4.5:1); large text 3:1.

**Bad:** Light gray on white body text.

**Good:** Token pairs verified with contrast tool.

**Validation:**
- Contrast check on tokens + samples
### A11Y-CNT-002 — UI component contrast

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Contrast |
| **Source** | WCAG 1.4.11 |

**Requirement:** Meaningful non-text UI (icons, boundaries of inputs/buttons where required) MUST meet 3:1 against adjacent colors.

**Bad:** Pale input border invisible against background.

**Good:** Border/token meets 3:1.

**Validation:**
- Non-text contrast check
