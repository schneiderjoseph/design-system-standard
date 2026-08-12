# Mobile

### RSP-MOB-001 — Touch targets

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Responsive |
| **Source** | WCAG 2.5.8 (+ platform conventions) |

**Requirement:** Pointer targets MUST meet minimum size guidance (WCAG 2.5.8 Target Size AA: 24×24 CSS px minimum; prefer 44×44 for primary touch UIs).

**Bad:** 16×16 icon hit area.

**Good:** Adequate padding/hit slop.

**Validation:**
- Mobile tap test
### RSP-MOB-002 — No horizontal scrolling for core tasks

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Responsive |
| **Source** | WCAG 1.4.10 Reflow spirit |

**Requirement:** Core flows MUST be usable without horizontal page scrolling at 320 CSS px width (except intentional overflow regions like wide tables with an accessible alternative).

**Bad:** Broken layout forcing x-scroll for login.

**Good:** Stacked layout / responsive shell.

**Validation:**
- 320px viewport test
