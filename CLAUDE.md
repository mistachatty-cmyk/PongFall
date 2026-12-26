<!-- LOK-DEPLOYMENT-APPROVAL:START -->
## Deployment approval - read on every visit

Eric's current rule (2026-11-29), for every AI: build and test, then ask for confirmation before deploying the finished batch. Read [DEPLOYMENT_POLICY.md](DEPLOYMENT_POLICY.md) before work and again before publishing. No production/preview deployments, promotions, release tags or publishing workflows without fresh, explicit approval for this batch. Earlier permission does not carry forward. "Continue", "push" and "merge" do not mean "deploy". Coordinate updates as a group; keep automatic deployments off. This rule supersedes older shipping instructions. This policy-only rollout authorizes GitHub notes/guards, not an app deployment.
<!-- LOK-DEPLOYMENT-APPROVAL:END -->

# CLAUDE.md

PongFall: Pong in a constantly falling arena with glass sides, eyes in the walls, and tears. Part of the LOK ecosystem
(sibling of 616 Survivor and Kinetic Souls). Full plan: this file's "Plan" section; LOK platform contract lives in
`Lok-EcoSystsem/LokToken EcoSystem/LOK_PLATFORMS.md`.

## Commands
`pnpm dev` · `pnpm typecheck` · `pnpm test` (globs `src/**/*.test.ts`, new tests are picked up automatically) · `pnpm build`.
Query params: `?mode=classic|timed|solo-fall|sandbox&diff=chill|casual|sharp|relentless&mods=thin-glass,fast-ball,gale,low-gravity,heavy-sway&arenas=0|1|3|5&target=14&time=120`.

## Rules
- **Never use the word "signal"** anywhere (copy, ids, comments, docs). Use beacon, pulse, relay, static, frequency.
- Game rules are **data**: add a mode in `src/sim/data/modes.ts`, a modifier in `src/sim/data/modifiers.ts`, a tuning knob in `src/sim/tuning.ts`. Don't hardcode numbers in `world.ts`.
- **Determinism is load-bearing** (leaderboards re-simulate replays server-side). `src/sim/` is pure: fixed step (`FIXED_DT`), seeded `rng`, no `Math.random`, no wall-clock, no DOM. All player input goes through `issue(world, command)` so it is tick-stamped and logged. Render-only state (camera, eye look) must never feed back into the sim.
- **Any change that alters how a recorded run plays out must bump `SIM_VERSION`** in `src/sim/tuning.ts`. `replay.test.ts` guards determinism.
- Sandbox is never ranked and never pays LokTokens (`ModeDef.ranked`).
- Player-facing text goes to `src/locales/en.json` via the i18n bridge once added (see 616's `CLAUDE.md`); never edit other language files by hand.
- The vendored LOK SDK (`lib/lok-universe`, when added) is never edited here; change `Lok-EcoSystsem/universe-sdk` and sync.
- Every update bumps the version in `src/changelog.ts` (`0.1.0` -> `0.1.1`, middle number after 9; never reuse a version).

- **Difficulty is data** (`src/sim/data/difficulty.ts`): NPC tiers plus how gently the player starts (Chill is the default). Part of `GameResult`/`Replay`; leaderboards must be per difficulty.
- **Audio never feeds the sim.** `src/audio/` reads `world.events` (via `core/createPongFall.ts`) and plays procedural WebAudio recipes from `cues.ts` (pure data, tested). Add a sound = a row in `CUES` + an event mapping in `cueForEvent`.
- Render-only effects (`render/eyes.ts` `Fx`: background-eye reactions, splats, wind drift) live in the renderer and must stay out of the sim.

- **Shader fog is render-only** (`render/fogGL.ts`): it must fall back to the Canvas blob fog (`fog.ts`) when WebGL is missing or slow (done automatically in `core/createPongFall.ts`). Don't make gameplay depend on it.
- **The pinball paddle (tear upgrade) and comeback rules are sim rules** (arm physics in `world.ts` `armHit`) (`world.ts`: `powerActive`, `updateComeback`; knobs in `tuning.ts`). The perk is cosmetic only. Glass crack geometry comes from the pure `sim/glass.ts` (own hash, not the gameplay rng).
- Docs to keep current when rules change: `public/rules.html` (player-facing), `docs/GAME_DESIGN.md`, `docs/ATMOSPHERE.md`, `HANDOFF.md`. Designer sketches live in `docs/CONCEPT_SKETCHES.md` (reference only).

- **The carousel is sim code** (`sim/arenas.ts`, own seeded rng `world.srng`); `render/arenas.ts` only draws it. Arena count is part of the replay/result and of leaderboard keys.

## Layout
- `src/sim/` pure simulation, `commands`/`replay`/`result`, `data/` (modes, modifiers), `tuning.ts`.
- `src/core/createPongFall.ts` mount API (`createPongFall(el, {host, mode, ...})` -> pause/resume/reset/destroy/on).
- `src/host/` `Host` interface (identity, onResult, getBest) + standalone host (local high score).
- `src/render/` Canvas2D renderer, reads the sim only (`draw.ts`, `shaft.ts`, `wall.ts`, `fogGL.ts`, `fog.ts`, `eyes.ts`, `glass.ts`, `arenas.ts`, `wind.ts`).
- `src/audio/` procedural WebAudio (`cues.ts` data + `engine.ts`).

## Plan (milestones)
1. Foundation: commands + replay, mount API, Host, mode/modifier registries, tuning (done); pause (done); i18n, touch layout, settings (open).
2. Gameplay: ball ownership, pinball power-up + swipe steal, triple score, NPC arenas, arena physics, shards.
3. Sandbox mode tools (spawn, sliders, presets, rewind).
4. LOK: sign-in (616's `lok-client` pattern, `LokServices` Supabase), `pongfall_runs` tables, `pongfall-submit` replay verifier, `server_only` earn rules paid only by verified runs, leaderboards (SQL is written for the owner to apply; never touch the live project unasked).
5. Embed: postMessage protocol, gsix.online arcade return trip (`?arcade=/games/pongfall`), Vercel deploy, lore/updates exports.

<!-- LOK-BEACON:START (managed by scripts/add-beacon.mjs in Lok-EcoSystsem) -->
**Beacon first (Eric, 2026-12-26, every AI):** before starting work, read `docs/BEACON.md` and make sure there is a place to write notes. If either is missing, set it up from [the template](https://github.com/mistachatty-cmyk/Lok-EcoSystsem/blob/main/docs/templates/BEACON.md) first; it is one short file. When you finish, update the card if something moved and leave a short handoff: done, not checked, open. **Bypass:** skip the setup when Eric says "skip setup", when something live is broken, or when your tool can't write files; do the work and leave one line saying it was skipped and why. Never put Eric's exact words, personal details about anyone, codes, passwords or private links in a repo or a card. Deployment approval and the usage guard still rule. Details: [LOKMESH.md](https://github.com/mistachatty-cmyk/Lok-EcoSystsem/blob/main/docs/LOKMESH.md).
<!-- LOK-BEACON:END -->
