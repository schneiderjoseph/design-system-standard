# Error prevention & recovery

### UX-ERR-001 — Confirm irreversible actions

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Errors |
| **Source** | NN/g H3/H5; GOV.UK |

**Requirement:** Destructive/irreversible actions MUST require confirmation or undo.

**Bad:** Delete permanently on single click.

**Good:** Confirm dialog with consequence stated, or toast undo window.

**Validation:**
- Destructive path reviewed
### UX-ERR-002 — Human-readable errors

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Errors |
| **Source** | production-app-standard + WCAG 3.3.3 spirit |

**Requirement:** User-facing errors MUST NOT expose stack traces, SQL, or internal codes as the only message.

**Bad:** `PQXZ_99 constraint violation`.

**Good:** Plain language + optional reference id for support.

**Validation:**
- Copy review
- No raw exceptions in UI
