# Information architecture

### UX-IA-001 — Navigation mirrors user mental model

| | |
|---|---|
| **Severity** | `SHOULD` |
| **Category** | IA |
| **Source** | NN/g IA research practice; GOV.UK service patterns |

**Requirement:** Top-level nav labels SHOULD match user tasks/objects, not internal org charts.

**Bad:** Nav: ‘Module A / Module B’ from engineering.

**Good:** Nav: task/object names users recognize.

**Validation:**
- Card sort or label review
- Findability walkthrough
### UX-IA-002 — Depth with breadcrumbs or equivalent

| | |
|---|---|
| **Severity** | `SHOULD` |
| **Category** | IA |
| **Source** | GOV.UK / common product patterns |

**Requirement:** Hierarchies deeper than two levels SHOULD provide orientation (breadcrumbs, clear titles, back).

**Bad:** Deep page with only a logo home link.

**Good:** Title + breadcrumb or explicit back to parent context.

**Validation:**
- Orientation test on deep pages
