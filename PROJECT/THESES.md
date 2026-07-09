# Theses (PTE-lite)

Falsifiable principles every page must honor. If evidence breaks one, update it here.

- **T1 — One page, one intent.** Each page targets exactly one primary long-tail keyword + location.
  *Falsified if* two pages compete for the same query (cannibalization) — the competitor's mistake.
- **T2 — Semantic, honest structure.** One H1, ordered H2/H3, numbers are not headings, no duplicate blocks,
  no contradictory stats. *Falsified if* an accessibility/heading audit flags skipped levels or dup H-tags.
- **T3 — Schema on everything.** Every page emits valid JSON-LD (Plumber/Service/Breadcrumb/FAQ as fits).
  *Falsified if* Rich Results Test errors.
- **T4 — Motion is enhancement, never a barrier.** All animation degrades gracefully and is disabled under
  `prefers-reduced-motion`; content is fully usable with JS off. *Falsified if* any content requires motion/JS to read.
- **T5 — Speed is a feature.** Pure static output, compressed images, minimal JS, no heavy libraries.
  *Falsified if* Lighthouse Performance < 95 on a core page.
- **T6 — Depth, not flatness.** Containers are rounded and read as 3D (shadows/gradient/blur) — deliberately
  beyond the competitor's flat squares — while staying professional (no gimmicks).
- **T7 — NAP is sacred.** Name/address/phone are byte-identical everywhere and in schema. *Falsified if* any
  mismatch (hurts local ranking + trust).
- **T8 — Safe deploys only.** Never replace the live lead-generating site without a verified backup and a
  staging review. *Falsified if* a change goes to web root without a downloaded backup existing.
