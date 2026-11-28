# Solo Leveling

A long-term personal fitness system for bodyweight training at home. It combines a serious
training log with a conservative progression engine, five development pathways, recovery
journaling and a restrained RPG layer (XP, ranks, milestones, weekly quests).

No gym equipment is required anywhere in the core programme. Wall support and optional household
support are labelled, and optional equipment skills are never required for a level, milestone or
achievement.

---

## What is included

**Five pathways** — upper body, lower body, core & body control, calisthenics skills, and mobility /
posture. Each has its own variation chain, current target, measured best, form/difficulty ratings and
an advisory next step.

**The original programme** — the supplied five-day split is imported exactly (sets, reps, holds,
tempo notes, each-side notes) and remains the default schedule, Monday–Friday, with recovery days on
the weekend.

**Progression engine** (`src/shared/progression.ts`) — rule based and deliberately conservative:

- a variation is recommended only after **three well-rated sessions** that met every target,
  spread across at least four days;
- ratings of form < 4/5 or difficulty > 3/5 block progression;
- two consecutive high-difficulty or low-form sessions, or a sharp volume drop, trigger a **deload**
  recommendation instead;
- recommendations are always advisory. The user can accept, stay, repeat the previous variation,
  choose an easier one, report discomfort (load is reduced) or edit targets.

**Immersive workout mode** — one exercise per screen, technique guide, hold countdown, rest timer,
per-set logging with rep/hold/difficulty/form, pause, modify, skip, cancel (with confirmation) and a
completion report. Every set is written to D1 immediately; an interrupted workout is restored from
stored sets and the local exercise index.

**Dashboard** — level and rank, XP to next level, today's scheduled session, weekly consistency,
streak, pathway progress, weekly quest, recent badges, measured records, upcoming milestones and
recent sessions.

**Analytics** — eight-week session/rep/hold charts, per-pathway measured volume, exercise-specific
history, and clear separation between measured values and subjective ratings. There is no invented
composite fitness score.

**Exercise library** — 100+ movements with starting position, execution, breathing, common mistakes,
safety notes, equipment labels, easier/harder variations and suggested volume. Search and filter by
pathway, type, difficulty and equipment.

**Calendar** — planned/completed/missed/rest days, rescheduled detection, month navigation and a
weekly template editor. Missed sessions are never pushed into recovery days automatically.

**Recovery journal** — energy, sleep, soreness, difficulty, notes and optional measurements. Guidance
is general, not medical. A check-in also opens automatically after a session is completed.

**RPG layer** — XP is awarded server-side once per session (unique D1 event reference) and once per
achievement/challenge, so refreshing or replaying a completion cannot duplicate it. Levels 1–99 with
ranks E → D → C → B → A → S every ten levels.

---

## Stack

- React 19 + TypeScript (Vite) single-page client
- Hono Worker API (`src/worker`) on Cloudflare Workers
- D1 (SQLite) with per-user rows keyed by the authenticated `sub`
- Sign in with Freebuff (`@freebuff/auth`) in production; a clearly labelled loopback preview
  identity in local development only
- No chart library, no CSS framework — hand-built SVG charts and a custom design system

```
src/shared/      domain types, exercise library, programme, progression engine, XP/achievements
src/worker/      auth seam, D1 schema + migrations, metrics/service layer, Hono API
src/client/      React app, pages, design system, charts
tests/           Miniflare + real D1 integration and engine tests
scripts/         dev runner, local API runtime, post-build cleanup
```

---

## Run locally

Requirements: **Bun** (already used for install/tests). Node is not required.

```sh
bun install
bun run dev        # http://127.0.0.1:5173
```

`bun run dev` starts two processes:

1. **Miniflare** (real `workerd`) on `127.0.0.1:8787` with a persisted local D1 database
   (`.wrangler/dev-state`). It bundles the Worker with `Bun.build` and reloads on worker changes.
2. **Vite** on `127.0.0.1:5173`, proxying `/api` and `/auth` to the Worker so browser requests stay
   same-origin.

On a loopback origin without auth configuration the app uses a single labelled local preview
identity. This fallback never applies to a hosted origin or to incomplete sign-in configuration.

Other commands:

```sh
bun test           # Miniflare + D1 integration and progression-engine tests
bun run typecheck  # client and worker TypeScript projects
bun run build      # client + Worker bundle into dist/
```

> Wrangler's own `dev` command requires Node's undici dispatcher and cannot run when only Bun is
> installed; the local API therefore uses Miniflare's programmatic API, which is the same runtime as
> production. `wrangler.dev.jsonc` documents the equivalent bindings.

---

## Data model (D1)

All tables are scoped by `owner_sub`; every read and write binds the authenticated subject.

| Table | Purpose |
| --- | --- |
| `profiles` | display name, creation time |
| `settings` | weekly schedule JSON, weekly goal |
| `sessions` | workout sessions (`active`, `completed`, `cancelled`), duration, XP, summary JSON |
| `set_logs` | one row per set: reps, hold seconds, difficulty, form (unique per session/exercise/set) |
| `skill_states` | current variation and targets per skill, best reps/hold, latest ratings |
| `progression_events` | audit trail of accept/stay/easier/repeat/discomfort/target edits |
| `xp_events` | append-only XP ledger with `UNIQUE(owner_sub, ref)` — the anti-duplication guard |
| `achievements` | unlocked achievement ids and timestamps |
| `journal` | one recovery entry per user per date |
| `measurements` | optional body measurements |

Schema creation is idempotent (`ensureSchema`) and runs before every request; new columns/tables
should be appended deliberately as migrations.

The complete account dataset can be downloaded as JSON from **Settings → Export all data** or
`GET /api/export`.

---

## Security

- Every `/api/*` route except `/api/session` and `/api/health` requires authentication.
- Mutations check `isSameOriginRequest` against the configured canonical origin.
- The origin is never derived from a request `Host` when `APP_ORIGIN` is set.
- Responses are `Cache-Control: private, no-store`.
- Requests are body-limited and every numeric, date and text field is validated server-side.
- No secrets are required in the client bundle.

---

## Publish with Freebuff Sites

The deploy manifest is `deploy.json` (`entrypoint` + `dist/client` assets + SPA fallback).

1. Build: `bun run build`.
2. Create or inspect the site, targeting **preview** first.
3. Enable Sign in with Freebuff for the environment (`sites_enable_auth`). Production injects
   `FREEBUFF_CLIENT_ID`, `FREEBUFF_ISSUER` and `APP_ORIGIN`; never add these by hand.
4. Provision D1 storage with binding **`DB`** (`sites_add_storage`).
5. Deploy with `sites_deploy` using `deploy.json`.
6. Verify a real sign-in, one workout, refresh recovery, and two-account isolation on the deployed
   preview before publishing production.

Useful limits: Cloudflare D1's free tier is far beyond a personal training log (several GB of
storage and millions of reads per day). No paid service is needed for the core app.

---

## Testing coverage

`bun test` runs against real workerd + D1 via Miniflare:

- original five-day programme imported exactly;
- every programme item, skill chain and easier/harder link resolves, with complete guidance;
- progression engine: one success is not enough, three clean sessions suggest the next variation,
  poor form/difficulty forces a deload, unrated sessions are not trusted;
- anonymous access refused, foreign origin refused, oversized bodies rejected;
- two accounts fully isolated (sessions, sets, journal, measurements, skills);
- sets persist immediately, resume after interruption, re-logging updates rather than duplicates;
- completion awards XP once, idempotent re-completion, no duplication after repeat bootstraps;
- cancellation discards the session without XP;
- progression actions, schedule validation, calendar statuses, analytics from stored data;
- journal upsert, measurement validation and per-user isolation;
- error handling and zero-state honesty (no invented progress).

Local browser checks were limited to confirming the app and API respond on the dev server; the
interactive workout was exercised through the API tests rather than by clicking through every
screen.

---

## Safety

This is a training tool, not medical advice. It cannot diagnose injuries or replace a qualified
professional. Advanced skills (handstands, pistols, L-sits) include preparation stages and safety
notes; stop any movement that causes sharp pain, and never train through pain to satisfy the app.

---

## Original programme reference

| Day | Focus | Work |
| --- | --- | --- |
| 1 | Upper body + core | 5 min stretch; wall angels 15×2; T-hold 30s×3; halfway-hold push-ups 8×3; plank 30s×3; hollow hold 20s×3 |
| 2 | Legs + balance | 5 min stretch; single-leg stand 30s/side×3; squats 15×3; horse stance 30s×3; calf raises 15×3 (3s up/down); tib raises 15×3; deep squat hold 20s×3; hip flexor stretch 30s×3 |
| 3 | Core + posture | 5 min stretch; wall angels 15×2; superman hold 30s×3; side plank 30s/side×3; T-hold 30s×2 |
| 4 | Legs + lower-body mobility | 5 min stretch; single-leg stand 30s/side×3; squats 15×3; horse stance 30s×3; calf raises 15×3; tib raises 15×3; deep squat hold 20s×3; hip flexor stretch 30s/side×3 |
| 5 | Upper body + full core | 5 min stretch; wall angels 15×2; halfway-hold push-ups 8×3; plank 30s×3; hollow hold 20s×3; side plank 30s/side×3; superman hold 30s×3; T-hold 30s×2 |

Days 6 and 7 are recovery days by default.
