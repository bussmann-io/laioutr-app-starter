<!--
Get your module up and running quickly.

Find and replace all on all files (CMD+SHIFT+F):
- Name: My Laioutr App
- Description: My new Laioutr App
- Slug of your Laioutr organization: my-org
- Short name of the app: my-app

The package is then called `@laioutr-org/<organization>__<app>`. Names of queries, actions and page types
start with the short name. Every page in Studio stores it, so do not change it later.

`LICENSE.md` and `license` in `package.json` say MIT, copyright Laioutr GmbH. Replace both with your own license.
-->

# My Laioutr App

[![Laioutr][laioutr-src]][laioutr-href]
[![npm version][npm-version-src]][npm-version-href]
[![npm downloads][npm-downloads-src]][npm-downloads-href]
[![License][license-src]][license-href]
[![Nuxt][nuxt-src]][nuxt-href]

My new [Laioutr](https://laioutr.com) App for doing amazing things using Nuxt.

See [laioutr.com](https://laioutr.com) for more information about Laioutr.

- [✨ &nbsp;Release Notes](/CHANGELOG.md)
  <!-- - [🏀 Online playground](https://stackblitz.com/github/my-org/my-app?file=playground%2Fapp.vue) -->
  <!-- - [📖 &nbsp;Documentation](https://example.com) -->

## Features

<!-- Highlight some of the features your module provide here -->

- ⛰ &nbsp;Foo
- 🚠 &nbsp;Bar
- 🌲 &nbsp;Baz

## Quick Setup

Requires Node.js 22.13 or newer and pnpm 10 or newer. The committed `.npmrc` maps the Laioutr scopes to [npm.laioutr.cloud](https://npm.laioutr.cloud).

1. `npm login --registry https://npm.laioutr.cloud` — once per machine; the token goes to your user `~/.npmrc`. See the [Laioutr NPM Guide](https://docs.laioutr.com/cockpit/project-settings/npm).
2. `pnpm install`
3. `pnpm rc:fetch -p <organization slug>/<project slug> -s <project secret key>` — writes `laioutrrc.json` with your project's configuration. Until then, the playground runs on placeholder content from `playground/fixtures/laioutrrc.json`.
   The playground installs every app listed in its `apps`, so add the ones your project uses besides `@laioutr-app/ui`: `pnpm add -D <package>`.
4. `pnpm dev` — starts the playground on http://localhost:3000.
5. Set `"pageChunks": true` in your project's environment config. It is off by default, and without it every page loads the code of every section.

That's it! You can now use My Laioutr App in your [Laioutr Frontend](https://laioutr.com) ✨

You can find a thorough guide on getting started with Laioutr development in our [developer guide](https://docs.laioutr.com/getting-started/next-steps/local-setup).

## The example

Until you run `pnpm rc:fetch`, `pnpm dev` shows a list of events on the start page. To see it again later, move `laioutrrc.json` aside. The list comes from the example domain `events`, which has the files a domain usually needs. The data comes from `demo`, a made-up API with fixed records, so it runs without a network. [CLAUDE.md](CLAUDE.md#architecture) describes the path through the layers.

Copy it for your first domain, then delete it before you push. Until then, `pnpm lint:deps` reports your copy as duplicated code.

```sh
rm -r src/runtime/*/*/events src/runtime/server/client/demo src/runtime/server/middleware/defineDemo.ts \
  src/runtime/shared/tokens/events.ts src/runtime/shared/page-types/eventDetail.pagetype.ts
```

Then remove what still names it:

- `EventDetailPage` in `src/runtime/app/plugins/pageTypes.ts`. Delete the file only if its list is empty then.
- the events block in `test/basic.test.ts`
- `page_event`, `section_events` and `query_events` in `playground/fixtures/laioutrrc.json`
- this section

Rewrite the paragraph about `events` in [CLAUDE.md](CLAUDE.md#architecture) for your first domain instead of deleting it, because agents follow its path through the layers.

Finish with `pnpm vitest run -u src/runtime/app/studioNames.test.ts`.

## Linting and Formatting

ESLint and Prettier lint and format the code. The rules are strict on purpose, so every app made from this template has the same structure.

The ESLint config includes [larrylint](https://github.com/bussmann-io/larrylint), which checks Laioutr-specific rules like the split between app and server code, orchestr handlers, and section and block schemas. `pnpm lint` and your editor report them next to the others. When you install a large browser package, add it to `larrylint.heavyPackages` in `package.json`, so sections, blocks and plugins have to load it with `import()`.

Every check runs in CI:

- `pnpm lint` — ESLint with larrylint, plus rules for file names, names of queries and page types, thin sections, shared schema fields, data only in composables, lazy overlays, CSS layers, no casts, no deprecated APIs, no silent `catch` on the server, logging through evlog, short comments, awaited promises, objects with two or more properties split over several lines, no test files that Vitest would skip, no state shared between visitors, checked request input, no fixed text in templates and accessibility. Warnings fail as well.
- `pnpm lint:format` — Prettier with Laioutr's config, without semicolons.
- `pnpm lint:css` — Stylelint with its recommended rules, which reject unknown properties, values and units. Every class in a component starts with its root class, such as `.event-list__title` in `EventList.vue`.
- `pnpm lint:structure` — every file in `src/` is in its place, has the right name and imports only what it may (fallow). [CLAUDE.md](CLAUDE.md#architecture) lists the places.
- `pnpm lint:deps` — unused code (knip), import cycles, imports from other domains and unlisted page types (dependency-cruiser), duplicates (jscpd) and complexity (fallow).
- `pnpm test:types` — vue-tsc. Templates may use only components and props that exist.
- `pnpm test` — Vitest in three groups: `unit` runs `src/**/*.test.ts` in Node, `nuxt` runs `src/runtime/app/**/*.test.ts` in the playground's Nuxt app, and `e2e` runs `test/`. The `nuxt` group also fails when a name is gone that Studio may have stored, such as a section or a schema field. The run fails when a line or branch in `server/mappers/` or `shared/utils/` runs in no test.
- `pnpm lint:package` — publint and attw on the built module. Run `pnpm prepack` first.
- `pnpm test:package` — the `e2e` group with the built module instead of the source. Run `pnpm prepack` first.
- `pnpm test:mutation` — Stryker on `src/runtime`. CI runs it on every PR and push to `main`, and reuses earlier results for unchanged code.

CI also checks the workflows with actionlint and zizmor. `nix-shell` provides both, along with Node and pnpm.

Git hooks run the fast checks. Before a commit, `pnpm lint:structure` runs, lint-staged checks the staged files and the typecheck runs. commitlint checks the commit message. Before a push, `pnpm lint:deps` and the `unit` and `nuxt` test groups run, including the coverage check. Run `pnpm dev:prepare` once first, because lint and typecheck need `.nuxt`.

The configs of tools that only run from scripts live in `dev-ops/`. The scripts pass their paths, so run those tools through `pnpm run`.

## Logging

The module installs [evlog](https://www.evlog.dev), so every request emits one structured wide event. Server code adds to it and throws errors that say why and how to fix:

```ts
import { createError } from 'evlog'
import { useLogger } from 'evlog/nitro'

export default defineOrchestr.queryHandler(ProductQuery, async ({ input, event }) => {
  useLogger(event).set({ product: { id: input.id } })
  throw createError({
    message: 'The shop did not answer',
    status: 502,
    why: 'The product API took longer than 10 seconds',
    fix: 'Check the status page of the shop',
  })
})
```

A query that finds nothing is not an error, so it returns `notFound()`. On a detail page the visitor then gets a 404. A thrown error gives them an empty page with status 200.

`LOG_LEVEL` (`debug`, `info`, `warn` or `error`, default `info`) sets the lowest level that is logged. ESLint rejects `console`, `consola` and h3's `createError` in `src/runtime`.

## Publishing

Releases run through [release-please](https://github.com/googleapis/release-please). It reads the
conventional commits on `main`, including direct pushes, and keeps a release PR open with the version
bump and the changelog. Merging that PR tags the release and creates a GitHub release.

A squash merge turns the pull request title into the commit on `main`, so CI checks the title with
commitlint.

The publish workflow runs on every GitHub release and packs the module with
`pnpm publish --dry-run`, so the template's placeholder package never reaches a registry. In an app
made from the template, replace the last step of `.github/workflows/publish.yml` with one of these.

For npmjs.org with trusted publishing, which needs no token, give the job `id-token: write` and publish
with npm:

```yaml
permissions:
  contents: read
  id-token: write
```

```yaml
- name: Publish
  run: npm publish --access public
```

A trusted publisher can only be added to an existing package. Publish the first version by hand, then
add this repository and `publish.yml` as the trusted publisher in the package's settings on npmjs.com.

For npm.laioutr.cloud, set up the package as described in [Private publishing](#private-publishing).
Then store an organization API key with `registry:publish` as `NPM_LAIOUTR_PUBLISH_TOKEN`, pass it to
the registry step instead of `NPM_LAIOUTR_TOKEN`, and publish with pnpm:

```yaml
- name: Publish
  run: pnpm publish --no-git-checks # zizmor: ignore[use-trusted-publishing]
```

The comment at the end tells zizmor to skip its trusted publishing check, because npm.laioutr.cloud has none.
Without it, CI fails.

Without `RELEASE_TOKEN`, the release workflow stops with an error naming it.

### One-time setup per repository

**Repository secrets**

- `NPM_LAIOUTR_TOKEN` — an organization API key with `registry:read`, so CI can install
  `@laioutr-core/*`.
- `RELEASE_TOKEN` — a fine-grained PAT owned by the org, scoped to this repo, with **Contents**,
  **Pull requests** and **Issues: read and write**. release-please labels its release PRs through
  the issues API. A PR opened with the default `GITHUB_TOKEN` cannot trigger workflows, so release
  PRs would arrive with no CI and could never satisfy a required-status rule.

**Branch protection**

In Settings → Rules → Rulesets, add a branch ruleset for the default branch. Turn on **Require status checks to
pass** and add the checks `lint`, `typecheck`, `test`, `build`, `workflows` and `pr-title`. Without it, a pull
request can be merged while CI fails.

### Private publishing

If you want to publish a private package to npm.laioutr.cloud, you need to:

1. Log in with publish access: `npm login --registry https://npm.laioutr.cloud`, then enable **Publish** on the authorize screen. Keep the token in your user `~/.npmrc` — the project's `.npmrc` is committed.
2. Add this line to the root of the `package.json` file: `"publishConfig": { "registry": "https://npm.laioutr.cloud/" }`
3. Make sure your package-name follows the `@laioutr-org/<organization-slug>__<package-name>` format.

After that you can run `pnpm publish` to publish the package to npm.laioutr.cloud.

More information for publishing can be found in the [NPM Guide](https://docs.laioutr.com/cockpit/project-settings/npm#publish-an-organization-package).

## Contribution

Follow the [setup guide](https://docs.laioutr.com/getting-started/next-steps/local-setup) to get started.

<!-- Badges -->

[npm-version-src]: https://img.shields.io/npm/v/@laioutr-org/my-org__my-app/latest.svg?style=flat&colorA=020420&colorB=00DC82
[npm-version-href]: https://npmjs.com/package/@laioutr-org/my-org__my-app
[npm-downloads-src]: https://img.shields.io/npm/dm/@laioutr-org/my-org__my-app.svg?style=flat&colorA=020420&colorB=00DC82
[npm-downloads-href]: https://npm.chart.dev/@laioutr-org/my-org__my-app
[license-src]: https://img.shields.io/npm/l/@laioutr-org/my-org__my-app.svg?style=flat&colorA=020420&colorB=00DC82
[license-href]: https://npmjs.com/package/@laioutr-org/my-org__my-app
[nuxt-src]: https://img.shields.io/badge/Nuxt-020420?logo=nuxt.js
[nuxt-href]: https://nuxt.com
[laioutr-src]: https://img.shields.io/badge/%F0%9F%A6%99_Laioutr_App-702DCE
[laioutr-href]: https://www.laioutr.com/
