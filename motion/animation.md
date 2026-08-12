# Motion

### MOT-001 — Respect reduced motion

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Motion |
| **Source** | WCAG 2.3.3 |

**Requirement:** Non-essential motion MUST respect `prefers-reduced-motion`.

**Bad:** Large parallax with no reduce path.

**Good:** Instant state change or minimal opacity fade when reduced.

**Validation:**
- OS reduce-motion test
### MOT-002 — Motion has a job

| | |
|---|---|
| **Severity** | `SHOULD` |
| **Category** | Motion |
| **Source** | Material motion principles (adapt) |

**Requirement:** Animation SHOULD communicate state/hierarchy, not only decoration.

**Bad:** Infinite bouncing logos.

**Good:** Short transition on nav/drawer open.

**Validation:**
- Design review
