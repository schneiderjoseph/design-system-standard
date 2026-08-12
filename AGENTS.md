# AGENTS.md — Work contract for UX/UI work

You are designing or implementing user interfaces under **design-system-standard**.
This file is your employment contract for interface work.

Do **not** invent a one-off visual language, skip accessibility, or call a UI “done”
because it “looks fine” in one screenshot.

## Required workflow

```text
BEFORE UI WORK
    ↓
Read AGENTS.md (this file)
    ↓
Read PRINCIPLES.md + REFERENCE-SOURCES.md
    ↓
Read matching domain docs (ux / ui / accessibility / components / …)
    ↓
Check existing tokens & components in the target design system / codebase
    ↓
Design or implement the smallest consistent change
    ↓
Verify states: default · hover · focus · active · disabled · loading · empty · error · success
    ↓
Verify keyboard + visible focus + labels
    ↓
Report what changed + what was NOT verified
```

## Non-negotiable

1. Prefer **existing tokens and components** over new one-offs.
2. Every interactive control needs: accessible name, keyboard path, visible `:focus-visible`.
3. Never use placeholder-only labels.
4. Never ship color-only meaning (pair with text/icon).
5. Never claim WCAG conformance without checking contrast, keyboard, and names.
6. Do not introduce a new color/spacing/type scale without updating tokens + docs.
7. Complexity must be earned: no extra design chrome without a user job.
8. End substantial work with the output contract below.

## Hard stops

- Invisible focus on interactive elements
- Icon-only controls without accessible names
- Forms without persistent labels
- Modals/dialogs without focus trap + Escape + restore focus (when applicable)
- Contrast failures on text/UI chrome for primary reading paths
- Tables of data without proper headers (when implementing)
- “Looks good on my laptop” as the only responsive check

## Severity

Apply `MUST` / `SHOULD` / `MAY` / `MUST NOT` as defined in the README.
`MUST` failures block design→dev handoff and UI merge for conforming products.

## Routing

| Task | Read |
|---|---|
| Usability / flows / forms | `ux/` |
| Visual / type / color / space | `ui/` |
| WCAG / keyboard / ARIA | `accessibility/` |
| Buttons, inputs, dialogs, tables | `components/` |
| Breakpoints / mobile | `responsive/` |
| Tokens / naming | `design-system/` |
| Microcopy / errors | `content/` |
| Motion | `motion/` |
| Penpot / tokens sync | `penpot/` |
| Review gates | `checklists/` |

## Output contract

```text
## Design-system compliance
- Domains touched: ...
- MUST passed: ...
- MUST gaps (blockers): ...
- SHOULD remaining: ...
- Tokens/components reused or added: ...
- States covered: ...
- A11y checks run / NOT run: ...
- Sources consulted (WCAG / APG / …): ...
```

## Production apps

When the target repo also adopts `production-app-standard`, UX/UI work must satisfy **both**
repos. Engineering gates (authz, tests, CI) still apply — pretty UI does not waive them.
