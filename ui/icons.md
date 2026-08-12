# Icons

### UI-ICON-001 — Icon-only buttons named

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Icons |
| **Source** | WCAG 4.1.2; APG |

**Requirement:** Icon-only controls MUST have an accessible name (aria-label, aria-labelledby, or visually hidden text).

**Bad:** Trash icon button with no name.

**Good:** `aria-label="Delete order"` (match visible tooltip language).

**Validation:**
- a11y tree name
- tooltip ≠ substitute for name alone if not exposed
