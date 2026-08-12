# Navigation

### UX-NAV-001 — Current location indicated

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Navigation |
| **Source** | WCAG 2.4.8 (AAA helpful) + usability practice; treat as MUST for product chrome |

**Requirement:** Primary navigation MUST indicate the current section/page.

**Bad:** All nav items look identical while on a child page.

**Good:** Active state on current section; page `<title>` / `h1` align.

**Validation:**
- Active state visible
- Document title matches
### UX-NAV-002 — Skip to content

| | |
|---|---|
| **Severity** | `MUST` |
| **Category** | Navigation |
| **Source** | WCAG 2.4.1 Bypass Blocks |

**Requirement:** Sites/apps with repeated chrome MUST provide a skip link or equivalent landmark bypass.

**Bad:** 100 tabs through the mega-nav every page load.

**Good:** Skip link or landmark structure that works with SR/keyboard.

**Validation:**
- Keyboard: first focus reaches skip or main
