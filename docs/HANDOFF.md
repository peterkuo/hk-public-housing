# HANDOFF — hk-public-housing

- **Status**: `PUBLISHED_LEGACY_UPGRADED` (published repo `peterkuo/hk-public-housing`, upgraded to `calculator-kit v1.2` / `v003`, defaulting to 2026/27 HKHA PRH limits)
- **Updated**: `2026-12-31`
- **Version**: `v003`
- **Shell**: `calculator-kit v1.2` / locked `v1.1.0-shell` (`SHELL_VERIFIED: true`)
- **Law Spec**: [LAW-SPEC.md](LAW-SPEC.md) — `R0-VERIFIED` (`check-law-spec.mjs --require-r0-verified` PASS)
- **Test Profile**: [tools/test-profile.json](../tools/test-profile.json) (`R219 confirmed v003`)
- **Hard Gates**: All 8/8 gates verified via `run-all-gates.mjs hk-public-housing`
- **Independent Jury 2.2 Audit**: **98 / 100 PASS** (R1, 0 P0, 0 P1, 2 minor P2)

## Summary of 2026/27 Statutory Fix & v1.2 Upgrade
- Fixed `OUTDATED_YEAR` statutory discrepancy: `scheduleYear` now defaults to `2026-27` (HKHA PRH limits effective 1 April 2026 for 1–10+ person households), with optional `2025-26` historical comparison.
- Migrated to single-source-of-truth `tools/calculator-kit/descriptor.json` compiled via `compile-calc.mjs` + 34 independent hand-calculated Oracles (`tools/oracles/compact.json` → `index.json` + `r230-probes.json`).
- Preserved 18-locale `tools/directory-names.json`, `LICENSE`, and `.github/workflows/verify.yml`.
