# Forms

### UX-FORM-001 — Persistent accessible labels

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Forms |
| **Source** | WCAG 1.3.1, 3.3.2; GOV.UK forms |

**Requirement:** Every field MUST have a persistent accessible label. Placeholder-only labeling is forbidden.

**Bad:** `placeholder="Email"` with no `<label>`.

**Good:** Visible label associated via `for`/`id` or wrapping; placeholder optional hint only.

**Validation:**
- Label visible when field filled
- Accessible name in a11y tree
### UX-FORM-002 — Errors next to fields + summary when many

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Forms |
| **Source** | WCAG 3.3.1, 3.3.3; GOV.UK error patterns |

**Requirement:** Validation errors MUST identify the field, describe the problem, and how to fix it.

**Bad:** Toast: ‘Invalid form’.

**Good:** Inline error + focus move to first error; summary for long forms.

**Validation:**
- Error text specific
- Focus management
### UX-FORM-003 — Required fields indicated

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Forms |
| **Source** | WCAG 1.4.1; GOV.UK |

**Requirement:** Required fields MUST be indicated in text (not color alone).

**Bad:** Red asterisk only, unexplained.

**Good:** ‘Required’ in legend/label text (asterisk OK if explained once).

**Validation:**
- Required not color-only
