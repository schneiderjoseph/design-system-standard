# Feedback & states

### UX-FB-001 — Complete UI states

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Feedback |
| **Source** | Product UX practice; NN/g H1/H9 |

**Requirement:** Components and key screens MUST define empty, loading, error, and success/populated states where data can be absent or fail.

**Bad:** Blank white area while fetching; crash on error.

**Good:** Skeleton/spinner; empty illustration+CTA; recoverable error.

**Validation:**
- State matrix in review
- No dead ends
