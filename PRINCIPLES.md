# Principles

## Design hierarchy

```text
FOUNDATION (tokens, a11y baseline)
   ↓
UX (jobs, flows, IA)
   ↓
UI (visual system)
   ↓
COMPONENTS
   ↓
PATTERNS
   ↓
SCREENS
   ↓
VALIDATION (checklists + a11y + handoff)
```

A pretty button does not fix a broken flow.

## Non-negotiable comparisons

```text
Clear > Clever
Consistent > Novel (unless novelty is the product)
Accessible > Decorative
System tokens > One-off values
States complete > Happy-path only
Evidence > Opinion
```

## Complexity must be earned

Do not add:

- Extra navigation modes
- Custom components that duplicate system ones
- Motion that does not communicate state
- Color tokens “for branding experiments” without a product need

**Use when justified. Document the decision.**

## Every new token / component is a liability

Before adding:

| Question | Why |
|---|---|
| Does an existing token/component cover this? | Drift |
| What states are required? | Incomplete UI |
| Keyboard / name / contrast? | A11y debt |
| Will apps share it? | Design-system scope |
| Can it be expressed with tokens only? | Prefer tokens over new components |

## Authoritative sources over taste

When taste conflicts with WCAG / APG / adopted system rules, **standards win**.
See [`REFERENCE-SOURCES.md`](REFERENCE-SOURCES.md).
