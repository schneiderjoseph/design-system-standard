# Changelog

## 0.2.0 — 2026-08-12

### Added

- Official `rules/` registry with YAML frontmatter (unique IDs, severity, status, sources, validation)
- `schema/` (rule, token, component, checklist, waiver)
- `compliance/` (REQUIREMENTS, TRACEABILITY, COVERAGE, WAIVERS)
- Rule lifecycle (`rules/LIFECYCLE.md`)
- `VERSION` with standard / rule_schema / token_schema versions
- Platforms, interaction methods, states, data-display, localization
- Expanded accessibility topics; anti-patterns library
- AI review protocol + compliance output format + prompts
- Design-system health rubric; ADRs; richer templates
- CI: `npm run validate` (rules + internal links)
- Issue templates for new-rule / rule-change / bug
- References: Primer, Figma SDS, Storybook

### Changed

- `REFERENCE-SOURCES.md` wording: operational reference stack (not “OWASP for design”)
- `AGENTS.md` cites rule IDs and DESIGN REVIEW format

## 0.1.0 — 2026-08-12

- Initial scaffold
