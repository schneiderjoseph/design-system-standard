# design-system-standard

**v0.2.0** — Operational UX / UI / accessibility / design-system standard for humans and AI agents.

Companion to [`production-app-standard`](https://github.com/schneiderjoseph/production-app-standard).

```text
REFERENCE → PRINCIPLE → RULE → SCHEMA → CHECKLIST → VALIDATION → AI REVIEW → PENPOT → IMPLEMENTATION → CI
```

There is no single “OWASP for design”. This repo is an **operational standard** derived from WCAG/ARIA, UX research, and proven design systems — not an international norms body.

## Pillars (v0.2)

1. **Rules** — `rules/**` with stable IDs + YAML frontmatter  
2. **Traceability** — `compliance/`  
3. **Accessibility** — WCAG-mapped MUST rules  
4. **Tokens / components** — `design-system/` + DS-* rules  
5. **AI enforcement** — `AGENTS.md` + `ai/`  
6. **Automated validation** — `schema/` + `npm run validate` + CI  

## Quick start

```bash
npm run validate
```

1. [`AGENTS.md`](AGENTS.md)  
2. [`rules/README.md`](rules/README.md)  
3. [`compliance/TRACEABILITY.md`](compliance/TRACEABILITY.md)  
4. [`REFERENCE-SOURCES.md`](REFERENCE-SOURCES.md)  

## Map

```text
rules/            machine-readable rule registry
schema/           JSON Schema (rule, token, waiver, …)
compliance/       requirements, traceability, coverage, waivers
platforms/        web · mobile · tablet · desktop
interaction/      mouse · keyboard · touch · …
states/           loading · empty · error · offline · …
data-display/     tables · currency · dates · …
localization/     i18n · rtl · …
anti-patterns/    what AI/humans must avoid
ai/               review protocol + compliance format
health/           maturity / scoring rubric
decisions/        ADRs
```

## Severity

`MUST` · `SHOULD` · `MAY` · `MUST NOT`

## Versioning

See [`VERSION`](VERSION) and [`CHANGELOG.md`](CHANGELOG.md).

```text
standard_version: 0.2.0
rule_schema_version: 1
token_schema_version: 1
```

## License

MIT — [`LICENSE`](LICENSE).
