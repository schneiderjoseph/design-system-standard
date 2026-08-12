# Authoritative sources (“OWASP stack” for design)

There is **no single OWASP of design**. This standard uses a layered reference stack.
We **interpret** these sources operationally — we do not republish them verbatim.

## Hierarchy

```text
LEVEL 1 — NORMATIVE
  W3C WCAG 2.2
  W3C WAI-ARIA + APG (Authoring Practices Guide)

LEVEL 2 — UX RESEARCH / GUIDELINES
  Nielsen Norman Group (heuristics, usability research)

LEVEL 3 — PROVEN DESIGN SYSTEMS
  GOV.UK Design System
  U.S. Web Design System (USWDS)
  IBM Carbon
  Material Design
  Atlassian Design System

LEVEL 4 — EMERGING WEB STANDARDS
  OpenUI
  W3C Design Tokens (DTCG) format
```

## How to use

| Need | Start here |
|---|---|
| Conformance / legal a11y bar | WCAG 2.2 |
| Component keyboard behavior | WAI-ARIA APG |
| Usability heuristics | NN/g 10 heuristics |
| Forms, errors, service patterns | GOV.UK / USWDS |
| Enterprise product density | Carbon / Atlassian |
| Motion / mobile patterns | Material (adapt, don’t copy brand) |
| Native control future | OpenUI |
| Token file format | DTCG / Penpot token export |

## Links (primary)

- [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [WAI-ARIA](https://www.w3.org/TR/wai-aria/)
- [ARIA Authoring Practices Guide](https://www.w3.org/WAI/ARIA/apg/)
- [NN/g 10 Usability Heuristics](https://www.nngroup.com/articles/ten-usability-heuristics/)
- [GOV.UK Design System](https://design-system.service.gov.uk/)
- [USWDS](https://designsystem.digital.gov/)
- [IBM Carbon](https://carbondesignsystem.com/)
- [Material Design](https://m3.material.io/)
- [Atlassian Design System](https://atlassian.design/)
- [OpenUI](https://open-ui.org/)
- [Design Tokens Format Module](https://www.w3.org/community/design-tokens/)

Detailed notes: [`references/`](references/).
