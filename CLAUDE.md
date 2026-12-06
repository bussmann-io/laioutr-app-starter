# CLAUDE.md

Guidance for Claude Code (claude.ai/code) working in this repository.

Be direct and objective. Offer solutions alongside criticism rather than agreement by default.

This is a [Laioutr](https://laioutr.com) App — a Nuxt module extending a Laioutr storefront. The
README covers setup, the playground and publishing; this file does not repeat it. Keep both current
as the app grows, and delete the parts of this file that stop applying.

## Working here

**Run `pnpm dev:prepare` before lint or typecheck.** `tsconfig.json` extends `./.nuxt/tsconfig.json`,
which that command generates. Without it the import resolver cannot read any path and lint reports
every import as unresolved — hundreds of errors that are pure artifact.

```bash
pnpm test:types                            # vue-tsc over the module and the playground
pnpm vitest run src/path/to/file.test.ts   # a single suite
```

**A change is done when these pass:** `pnpm lint`, `pnpm lint:format`, `pnpm lint:css`, `pnpm lint:structure`,
`pnpm lint:deps`, `pnpm test:types` and `pnpm test`. The git hooks run only some of them, and only on commit and
push. After a change to `module.ts`, `src/setup/` or `package.json`, also run `pnpm prepack`, `pnpm lint:package`
and `pnpm test:package`.

fallow, knip, dependency-cruiser, jscpd, Stryker and commitlint keep their configs in `dev-ops/`.
Only the `package.json` scripts and the git hooks pass those paths, so a bare `pnpm exec knip` runs
without its config. Use `pnpm lint:deps`, `pnpm test:mutation` and the other scripts instead.

## Architecture

Every file under `src/` has a fixed place and name. `pnpm lint:structure` rejects everything else,
before each commit and in CI. If a project needs another folder, add it to `dev-ops/fallow.json` and
to this list in the same pull request.

```
src/
  module.ts                                registers folders and options, no feature code
  globalExtensions.ts                      type augmentations
  setup/*.ts                               build-time setup that module.ts calls, one file per topic
  runtime/app/
    sections/<domain>/Section*.vue
    blocks/<domain>/Block*.vue
    components/<domain>/*.vue
    composables/<domain>/use*.ts
    shared-fields/*.ts                     schema fields that several sections or blocks use
    plugins/*.ts
    assets/*.css
    public/**                              served under /app-<name>/
  runtime/server/
    orchestr/<domain>/*.<type>.ts          handlers such as bySlug.query.ts
    orchestr/plugins/*.ts                  Nitro plugins
    mappers/<domain>/*.ts                  turn backend data into the shape of a token
    utils/<domain>/*.ts
    middleware/define*.ts                  Orchestr builders that put API clients into the context
    client/<service>/*.ts                  API clients and their generated types
    nitro/api/app-<name>/**                fetch and redirect endpoints
    nitro/routes/webhooks/app-<name>/**    signed deliveries from other services
    nitro/middleware/*.ts                  request middleware
  runtime/shared/
    tokens/*.ts
    page-types/*.pagetype.ts
    utils/<domain>/*.ts                    functions without state, for both sides
```

- `<domain>` is a topic such as `events`, spelled the same in every folder. Code that belongs to no
  topic goes to the domain `common`.
- `<service>` is the external system a client talks to, such as `shopware`.
- `<name>` is the app segment of the package name: `checkout` for `@laioutr-org/acme__checkout`.

Folders are named in kebab-case, TypeScript files in camelCase and components in PascalCase. ESLint
checks this.

**Names of queries, links, actions and page types start with `<name>/`**, such as `my-app/events/list`.
ESLint checks this. The full package name does not work there, because Laioutr rejects an action name
with `@`. It belongs in `.meta({ app })` and in passthrough tokens.

**Imports between these folders:**

- Sections and blocks render components. Sections never import blocks, blocks never import sections.
- Components import only types from tokens. Composables run the queries and actions, so ESLint rejects
  `useMutationAction`, `useFetch`, `$fetch` and the like in every `.vue` file.
- Handlers get API clients from the builders in `middleware/`, never from `client/`.
- A domain uses another domain only through its tokens and composables. `pnpm lint:deps` checks this.

A function without state goes to `shared/utils/`, so there is no `app/utils/`. Files in `app/plugins/`
and `server/nitro/` load on their own, without an entry in `module.ts`:
`nitro/api/app-<name>/cart.get.ts` answers `GET /api/app-<name>/cart`.

A composable creates its refs inside its function, because the server shares a file-level `ref()` between all
visitors. ESLint checks this.

**Every page type belongs in the list in `app/plugins/pageTypes.ts`.** Without it, links to its pages are
empty and an unknown address answers 200 instead of 404. `pnpm lint:deps` checks this.

**A test sits next to the file it tests and has its name**, such as `toEventBase.test.ts` next to
`toEventBase.ts`. Tests of the whole app sit in `src/runtime/app/` and run in the playground's Nuxt app.
Tests against the built server sit in `test/`. `pnpm lint:structure` rejects a test next to a component or
a handler; a handler's logic belongs in a mapper. ESLint rejects test files that Vitest would skip, such
as `*.spec.ts`.

**Every line and branch in `server/mappers/` and `shared/utils/` runs in a test.** `pnpm test` fails
otherwise and names the file.

**The `events` domain is the example to copy.** It has the files a domain usually needs, backed by
`demo`, a made-up API with fixed data. When you add a domain, follow its path through the layers:

1. `client/demo/createDemoClient.ts` validates every record with zod. One broken record costs only itself.
2. `middleware/defineDemo.ts` puts the client into the context of all handlers.
3. `orchestr/events/` answers the tokens from `shared/tokens/events.ts`. Queries pass their records on,
   and the resolver fetches only what is missing.
4. `mappers/events/toEventBase.ts` turns a record into the shape of the token.
5. `SectionEventList.vue` gets the events through its `query` field and hands them to `EventList.vue`.
6. `useEventRegistration.ts` runs the action and turns its result into the state of the form.

Types come from the token all the way to the component. No step needs a cast, and ESLint rejects `any`
and narrowing casts in `src/runtime/`.

**Orchestr handler types**, by filename suffix under `src/runtime/server/orchestr/<domain>/`:

- `*.query.ts` — fetch and return entity IDs
- `*.link.ts` — relationships between entities
- `*.resolver.ts` — resolve data components for an entity
- `*.action.ts` — mutations and side effects
- `*.page-index.ts` — enumerate a page type's entities and resolve a URL back to one
- `*.template.ts` — preset, labelled query inputs an editor picks from in Studio

Editors can pick a query with input fields in Studio only through a `*.template.ts`. A detail page gets its
query from `requiredQueries` in its page type instead.

Use the entities, queries and actions from `@laioutr-core/canonical-types` wherever one fits, such as
`Product` or `Location`. A shape there that feels wrong belongs upstream, not patched locally. Define your
own in `shared/tokens/` only for what Laioutr lacks, such as an `Event`.

## Rules

### Paths the app owns

Every URL an app owns carries `app-<name>`, where `<name>` is the app segment of the package name.
An app shares one origin with the project's editor-created content pages and every other installed
app, so any other path can collide.

- `/app-<name>/…` — public assets and pages. The same for every visitor, open to crawlers.
- `/api/app-<name>/…` — fetch endpoints, and redirects such as an OAuth callback or a checkout
  handoff.
- `/webhooks/app-<name>/…` — signed deliveries from another service's server. The path is public even
  on a password-protected host, so verify the signature over the raw body before parsing it.

The platform sets no cache header on any of them. A redirect endpoint or a per-visitor `GET` must
never reach a shared cache, so it starts with `markVisitorResponse(event)` from `#imports`. That sends
`Cache-Control: private, no-store`.

Read request input with `getValidatedQuery`, `getValidatedRouterParams` or `readValidatedBody` and a zod
schema. A webhook parses its body only after the signature check on `readRawBody(event)`. ESLint checks
both.

Two hard don'ts:

1. **Never register a route under `/api/laioutr/*`, `/api/orchestr/*` or `/api/frontend/*`**, and never
   send a browser to `/api/laioutr/*`. frontend-core gates it behind the project secret; a link click
   or redirect sends no such header and gets a 401.
2. **Never use a bare top-level path** (`/checkout`, `/cart`) — it collides with content slugs.

### Nitro and Nuxt hooks

Name hooks `namespace:entity:action` in kebab-case, present tense before an action and past tense
after. A hook earns its place where code runs an effect the developer cannot otherwise reach.

For hooks whose handlers influence a returned value, pass a `result: { value }` slot — hookable
ignores handler return values, so mutation is the only way out — and read it back synchronously. A
**bail** hook (no seed, runs before the default) selects or replaces; a **filter** hook (seeded with
the resolved default, runs after) post-processes. Seed the same slot you read.

Do not put a filter hook inside a composable that merely computes and returns a value — the caller
already owns that value. Put it where the value is applied on the app's behalf.

### Money

Money is `{ amount, currency }` where `amount` is **minor units (cents)** and `currency` is an
**ISO 4217 code** (`EUR`, `USD`) — never a symbol, never a label, never lowercase. Default to `EUR`
in fixtures unless the currency is material.

```ts
{ amount: 1999, currency: 'EUR' }   // ✅
{ amount: 19.99, currency: 'EUR' }  // ✘ must be cents
{ amount: 1999, currency: '€' }     // ✘ symbol
```

### Comments

Comments explain **why**. The code already says what. The failure mode here is over-commenting.

- Say the reason, constraint or consequence — not a paraphrase of the line below.
- Present tense, describing the code as it is. Git holds the changelog; a comment is not one.
- Comment the code that is there, not code that isn't. Never explain a removed line or warn against
  a tempting alternative — that addresses a hypothetical editor while every real reader pays for it.
  The pull is strongest right after fixing a bug; resist it. That rationale belongs in the commit
  message.
- One line where one line does. No banners, no ASCII art, no JSDoc restating a signature.

A live constraint the code obeys is fair game (`upstream returns null despite the type`).

### No design-doc references

Never cite a design doc, plan, spec, ADR or review from code, comments, test names or error
messages — no `§4.1`, no doc paths, no plan-invented IDs. Section numbers drift, and the reader
wanted the reason, not a filing reference. State it inline in a clause instead.

Real external identifiers are fine: ticket keys, RFC numbers, published spec sections, CVEs,
upstream issue URLs.

### Sections and blocks

A section or block holds its schema and passes the data on. ESLint allows it 60 template lines and no
`<style>`; markup and styles live in `components/<domain>/`.

- Background, margin and padding come from `shared-fields/` and go into `ContentFrame.vue`. Never write
  these fields again. When a third section needs the same field, move that one there too.
- Keep all imports in the first `<script>` block. ESLint sorts both blocks as one list and cannot fix a
  split one.
- Styles sit in `@layer lui-components`, without `scoped`. The root class is the file name in kebab-case,
  so `EventList.vue` has `.event-list`. Every other class starts with `event-list__` or `event-list--`,
  because styles are global: an `.icon` would style every `.icon` on the page. Stylelint checks this.
- Text a visitor reads comes from a schema field, so editors can change it in Studio for every language.
  ESLint rejects fixed text in templates and in props such as `heading` or `label`.
- Whatever opens on a click is named `…Sheet`, `…Drawer`, `…Dialog`, `…Modal` or `…Overlay` and loads with
  `defineAsyncComponent(() => import('./EventSheet.vue'))`. ESLint rejects the static import.
- With `pageChunks` on, a section's code loads only on the page types that use it. Code that runs on
  import, outside the definition, keeps the section in the entry chunk. `pnpm dev` lists such files.

**Never rename what Studio has stored.** Every page keeps the names of its sections, blocks, slots, fields
and queries. A renamed one leaves the page without that section or text. `studioNames.test.ts` compares
them with `test/studioNames.txt`. After adding names, run
`pnpm vitest run -u src/runtime/app/studioNames.test.ts` and commit the list.

Do not write Vue component tests — no mounting, no Vue Test Utils, no component snapshots — unless
explicitly asked. Tests for composables, helpers and pure logic are wanted.

Prefer plain `defineConfig` in `vitest.config.ts` for pure-function suites. `@nuxt/test-utils`'
`defineVitestConfig` boots a Nuxt instance and pulls in happy-dom to build a DOM those suites never
touch, and it regenerates the root `.nuxt` without the playground's config. Reserve it for tests that
genuinely need the Nuxt environment. `vitest.config.ts` keeps that split: the `unit` group runs
`src/**/*.test.ts` in Node, the `nuxt` group boots the playground for `src/runtime/app/**/*.test.ts`,
and the `e2e` group runs the fixture in `test/`, which starts its own server.

`defineSection`'s `studio.description` carries the load for both humans and agents. The optional `ai`
metadata takes only `description` and `examples`, and **an absent `ai` object is the normal state**.
When present it states declarative, non-inferable facts — never use/avoid/never guidance, which
measurably degrades composition, and never anything already visible in the schema.

### Releases

Commit messages are the changelog: release-please turns the conventional commits on `main` into the
release notes. Write the commit title for the **package consumer**, not the contributor. Build
internals, refactor lists and type-system mechanics belong in the commit body.

A squash merge makes the pull request title the commit on `main`, so title a pull request the same way. CI checks
it with commitlint.

Breaking changes put `!` after the type (`feat!: …`) and a `BREAKING CHANGE:` footer with a
before/after snippet.

### TypeScript refactoring

**Use LSP `findReferences`, not grep, to find symbol references** — before deleting a symbol, file or
export, or when planning a rename. Grep misses template usages, dynamic references and type-only
imports. Fall back to grep only when the LSP returns nothing (Nuxt `#imports` auto-imports are the
usual case).

For bulk transforms prefer, in order: a TypeScript LSP tool, then ast-grep, then ts-morph. Remove any
temporary refactor script when you are done.

### Bulk refactors

- **Preserve every comment.** JSDoc, TODOs and inline notes get silently stripped during bulk
  rewrites. Carry them over.
- Audit afterwards in this order: exported names → helper types → properties → runtime functions →
  comments. "Typecheck passes" is not sufficient.

### Git safety

Do not use `git reset`, `git checkout HEAD`, `git stash` or any other command that can discard tree
changes without asking first. If the tree is in an unexpected state, offer the user the chance to fix
it themselves.

Never suppress output on state-changing git commands — the exit code does not distinguish "applied
cleanly" from "left a half-merged tree". Before claiming work is committed, run `git diff HEAD --stat`
and confirm the files you expect are listed.

### Subagents

When spawning subagents, pass `model` explicitly and use only `opus` or `sonnet` — never `fable` or
`haiku`. Rule of thumb: `sonnet` for research and mechanical work, `opus` for complex implementation
or judgment-heavy review.

## Conventions

**Commits** follow conventional commits, Angular style — `feat(scope): …`, `fix: …`, `chore: …`.

**Namespaces**: `@laioutr/*` is public npm; `@laioutr-core/*`, `@laioutr-app/*` and
`@laioutr-org/<org>__<app>` live on npm.laioutr.cloud. Platform packages belong in
`peerDependencies` so the host project supplies one copy.

**Design docs and plans**, if you write them, go in `docs/plans/` as
`YYYY-MM-DD-<topic>-design.md` or `-plan.md`. Research goes in `docs/research/`, reviews in
`docs/reviews/` — not in `docs/plans/`.

New rules given by the user go in `.claude/rules/` as their own file. Ask if a rule is unclear.

## Further reading

Platform documentation lives at [docs.laioutr.com](https://docs.laioutr.com) — Orchestr, the data
model, UI components, sections and blocks, and the API reference.
