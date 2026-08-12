# Usability

### UX-001 — One primary action per view

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Usability |
| **Source** | NN/g heuristics (aesthetic & minimalist; recognition) |

**Requirement:** Each primary view MUST expose a clear primary action (or explicitly be read-only).

**Bad:** Three equally weighted CTAs competing in the header.

**Good:** One primary CTA; secondary actions visually quieter.

**Validation:**
- Visual hierarchy review
- Task success in moderated test or heuristic review
### UX-002 — System status visible

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Usability |
| **Source** | NN/g H1 |

**Requirement:** After user-initiated actions that take noticeable time or change data, the UI MUST show progress or confirmation.

**Bad:** Save with no toast/spinner/inline confirmation.

**Good:** Pending state + success/error outcome.

**Validation:**
- Loading/success/error states present
- No silent failures
