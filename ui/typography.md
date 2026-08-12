# Typography

### UI-TYPE-001 — Type from tokens

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Typography |
| **Source** | Carbon / Material type roles practice |

**Requirement:** UI text sizes/weights/line-heights MUST use design tokens (or the system type scale), not random px values.

**Bad:** `font-size: 13.5px` inline on one card.

**Good:** `--font-size-sm` / role token.

**Validation:**
- Token usage in code/inspect
### UI-TYPE-002 — Readable body measure

| | |
|---|---|
| **Severity** | `SHOULD` |
| **Category** | Typography |
| **Source** | Typography usability research |

**Requirement:** Long-form reading SHOULD keep a comfortable line length (roughly 45–75 characters where practical).

**Bad:** Full-bleed 200-char lines of body text.

**Good:** Constrained content width for articles/help.

**Validation:**
- Measure check on reading views
