# design-system-standard

**UX / UI / accessibility / design-system rules** for humans and AI coding agents.

This is the specialized companion to [`production-app-standard`](https://github.com/schneiderjoseph/production-app-standard):

```text
production-app-standard     → how to build production software
design-system-standard      → how to design & implement quality interfaces
```

Repo: https://github.com/schneiderjoseph/design-system-standard

```text
production-app-standard
        │
        └── UX/UI compliance
               │
               ▼
       design-system-standard
               │
       ┌───────┼────────┐
       ▼       ▼        ▼
      W3C     NN/g   Proven DS refs
```

## What this is

- **Policy** — MUST / SHOULD / MAY / MUST NOT rules agents can apply
- **References** — authoritative sources (not a copy-paste of them)
- **Checklists** — design review, a11y, handoff
- **Design system spine** — tokens, naming, components, versioning
- **Penpot-ready** — visual DS lives in Penpot; **Git holds tokens + rules as source of truth**

## Quick start

1. Read [`AGENTS.md`](AGENTS.md)
2. Read [`PRINCIPLES.md`](PRINCIPLES.md) + [`REFERENCE-SOURCES.md`](REFERENCE-SOURCES.md)
3. Use domain folders (`ux/`, `ui/`, `accessibility/`, `components/`, …)
4. Before handoff: [`checklists/design-to-code-review.md`](checklists/design-to-code-review.md)

## Severity

| Tag | Meaning |
|---|---|
| **MUST** | Non-compliant UI cannot ship as conforming |
| **SHOULD** | Strong default; exception needs rationale |
| **MAY** | Optional |
| **MUST NOT** | Forbidden unless exceptional documented waiver |

## Map

```text
design-system-standard/
├── PRINCIPLES.md
├── REFERENCE-SOURCES.md      # “OWASP stack” for design
├── AGENTS.md
├── principles/
├── ux/
├── ui/
├── accessibility/
├── components/
├── responsive/
├── design-system/            # tokens, naming, versioning
├── content/                  # UX writing
├── motion/
├── penpot/                   # tool workflow (not the visual files)
├── ai/
├── references/
└── checklists/
```

## Relationship to Penpot

```text
        GITHUB (tokens + rules)
              │
   ┌──────────┴──────────┐
   ▼                     ▼
Penpot (visual DS)    App code (React/etc.)
```

Penpot is the collaborative visual surface. This repo is the **enforceable** standard. See [`penpot/WORKFLOW.md`](penpot/WORKFLOW.md).

## License

MIT — see [`LICENSE`](LICENSE).
