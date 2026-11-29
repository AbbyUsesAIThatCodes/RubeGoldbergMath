# Build Identity

| Surface | Location |
| --- | --- |
| Version and codename | `release.json` (0.1.0, codename `Unassigned` as an explicit placeholder) |
| Ordinal allocator | `scripts/build-identity.mjs`; tracked ledger `build/ledger.json`, lock and backup in `.build-state/` |
| Full ID | `<version>_<codename>_<scope>_build-<NNN>_<UTC>_g<12-char revision>[_dirty-<fingerprint>]_<target>` |
| Console | `BUILD START` / `BUILD SUCCESS` / `BUILD FAILED` lines; the game logs `THE GREAT CONTRAPTION <id>` |
| UI | Footer **Build Details** dialog; `<meta name="build-id">` |
| Manifest | `build-manifest.json` in each build |
| Student logs | Each log records the build ID it was saved from |
| Pages | `deployment/payload.json` and `LOCAL_VALIDATION.json` name the exact build that may be published |

Scopes: `local-<name>` for local builds (default `local-abigail`), `release` for Pages payloads, `local-ci-<run>-<attempt>` in CI, `pr-N` only after syncing the ledger. Every attempt keeps its ordinal, including failures. Do not reset the ledger.
