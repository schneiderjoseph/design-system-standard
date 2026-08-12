# Spacing

### UI-SPACE-001 — Spacing scale

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Spacing |
| **Source** | Carbon spacing; Material layout |

**Requirement:** Spacing MUST use the system scale (e.g. 4/8-based tokens), not arbitrary values.

**Bad:** `margin: 13px 7px`.

**Good:** `space.3` / `--space-3`.

**Validation:**
- Inspect spacing tokens
