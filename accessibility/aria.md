# ARIA & APG

Primary source: [ARIA APG](https://www.w3.org/WAI/ARIA/apg/).

### A11Y-ARIA-001 — Accessible name

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | ARIA |
| **Source** | WCAG 4.1.2; APG |

**Requirement:** Interactive components MUST expose an accessible name.

**Bad:** Unlabeled custom div button.

**Good:** Native `<button>` text or `aria-label` when icon-only.

**Validation:**
- a11y tree
- axe name/role
### A11Y-ARIA-002 — Follow APG keyboard pattern

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | ARIA |
| **Source** | WAI-ARIA APG |

**Requirement:** Composite widgets (tabs, menu, combobox, dialog, etc.) MUST follow the applicable APG keyboard interaction unless a documented exception exists.

**Bad:** Tabs only clickable; no arrow keys when role=tablist.

**Good:** Implement APG pattern for that widget.

**Validation:**
- Keyboard test vs APG
### A11Y-ARIA-003 — No ARIA when native works

| | |
|---|---|
| **Severity** | `SHOULD` |
| **Category** | ARIA |
| **Source** | APG ‘No ARIA is better than bad ARIA’ |

**Requirement:** Prefer native elements (`button`, `a`, `input`) over ARIA roles on divs.

**Bad:** `div role=button` for primary actions.

**Good:** `<button type="button">`.

**Validation:**
- Code review
