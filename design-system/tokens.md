# Design tokens

## Layers

```text
Primitive  (blue.600, space.4)
    ↓
Semantic   (color.primary, color.text.muted, space.section)
    ↓
Component  (button.primary.bg)  — use sparingly
```

## Rules

### DS-TOK-001 — Git is source of truth for tokens

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Tokens |
| **Source** | DTCG + engineering practice |

**Requirement:** Token definitions MUST live in version control (JSON/YAML compatible with DTCG where practical). Penpot imports/exports — it does not replace Git.

**Bad:** Colors only exist inside a closed design file.

**Good:** `tokens/*.json` in repo; Penpot synced from them.

**Validation:**
- tokens path exists
- CI can lint tokens
### DS-TOK-002 — No raw primitives in components

| | |
|---|---|
| **Severity** | `SHOULD` |
| **Category** | Tokens |
| **Source** | Carbon theming practice |

**Requirement:** App components SHOULD reference semantic tokens, not primitives.

**Bad:** `color.blue.600` in Button.

**Good:** `color.primary` / `button.primary.bg`.

**Validation:**
- token reference review
