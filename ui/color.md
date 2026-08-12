# Color

### UI-COLOR-001 — Semantic tokens over raw hex in UI code

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Color |
| **Source** | Design tokens / Carbon themes |

**Requirement:** Product UI MUST consume semantic tokens (`color.text.primary`, `color.danger`, …), not scattered raw hex (except in token definitions).

**Bad:** `#ff3b30` hard-coded in 12 components.

**Good:** Components reference `danger` / `primary` tokens.

**Validation:**
- grep for hex in components
- token file is SSOT
### UI-COLOR-002 — Not color alone

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Color |
| **Source** | WCAG 1.4.1 |

**Requirement:** Status and meaning MUST NOT be conveyed by color alone.

**Bad:** Red/green dots only for status.

**Good:** Color + text/icon/pattern.

**Validation:**
- Status legend review
