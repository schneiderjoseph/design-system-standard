# Tables

### CMP-TBL-001 — Header cells

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Tables |
| **Source** | WCAG 1.3.1 |

**Requirement:** Data tables MUST use proper header cells (`<th>` / equivalent roles) associated with data.

**Bad:** Bold first row of `<td>` only.

**Good:** `<th scope="col">` (or row headers when needed).

**Validation:**
- SR table reading
- markup review
### CMP-TBL-002 — Row actions usable

| | |
|---|---|
| **Severity** | `SHOULD` |
| **Category** | Tables |
| **Source** | design-system-standard + frontend audit practice |

**Requirement:** Row actions SHOULD remain usable at common widths (no unusable overflow-only actions without an alternative).

**Bad:** Six icon actions crushed on mobile with no menu.

**Good:** Overflow menu or responsive action pattern.

**Validation:**
- Mobile width check
