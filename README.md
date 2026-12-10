# @cldmv/slothlet-vine

Vines between slothlet api trees.

[![npm version]][npm_version_url] [![npm downloads]][npm_downloads_url] [![GitHub downloads]][github_downloads_url] [![Last commit]][last_commit_url] [![npm last update]][npm_last_update_url] [![coverage]][coverage_url]

[![Contributors]][contributors_url] [![Sponsor shinrai]][sponsor_url]

---

[Slothlet](https://github.com/CLDMV/slothlet) composes a folder of modules into an api **tree**. A **vine** connects two trees across an execution boundary — a Web Worker, another thread, another process, or another machine — by mounting **forwarding leaves**: stubs that live at the callee's identical logical path in the caller's tree, so `self.exts.foo.bar()` works the same whether `foo` is co-located or isolated. Slothlet cannot tell a vine leaf from a real one — including its permission identity, so a rule targeting `exts.foo.bar` gates the forwarding stub exactly as it would gate the real leaf, before it dispatches.

That gating follows slothlet's own rule about **who is calling**: a call made by a MODULE (`self.exts.foo.bar()`) is checked against the permission rules, and a denied one never runs the stub body, so it never reaches the wire. A call made through the bound handle `slothlet()` returned — the host itself — carries host standing and is not checked. That carve-out is slothlet's design, not a vine gap, but it does mean "permission-gated" describes module-initiated calls; a host that forwards on someone else's behalf is responsible for its own authorization.

---

## ✨ What's New

### Latest: v1.5.1 (December 2026)

- **Tooling release, no runtime change** — the dev toolchain moves to `@cldmv/fix-headers` 2.6.4, `@cldmv/vitest-runner` 1.11.7, `@cldmv/configs` 1.7.0 and vitest 5.1, with restamped file headers (comment-only). `npm run test:dist` now runs the whole suite against the built `dist/`, and the harness gains `--isolate` for PID-namespace isolation ([#117](https://github.com/CLDMV/slothlet-vine/pull/117), [#126](https://github.com/CLDMV/slothlet-vine/pull/126), [#133](https://github.com/CLDMV/slothlet-vine/pull/133)).
- **CI** — `ci.yml` follows the current v4 template, superseded runs on `next` and `hotfixes` are cancelled, and the `sync-release-notes` workflow is added ([#124](https://github.com/CLDMV/slothlet-vine/pull/124), [#128](https://github.com/CLDMV/slothlet-vine/pull/128), [#131](https://github.com/CLDMV/slothlet-vine/pull/131), [#135](https://github.com/CLDMV/slothlet-vine/pull/135), [#136](https://github.com/CLDMV/slothlet-vine/pull/136)).
- [View full v1.5.1 Changelog](https://github.com/CLDMV/slothlet-vine/blob/master/docs/changelog/v1/v1.5.1.md)

### Recent Releases

- **v1.5.0** (November 2026) — TypeScript declarations in `types/` with a `types` condition on every export, a strict type-check as `types:check`, and 100% enforced test coverage; the vine runtime is unchanged ([#114](https://github.com/CLDMV/slothlet-vine/pull/114), [#115](https://github.com/CLDMV/slothlet-vine/pull/115)) ([Changelog](https://github.com/CLDMV/slothlet-vine/blob/master/docs/changelog/v1/v1.5.0.md))
- **v1.4.1** (November 2026) — `engines.node` is `>=22.15.0`, the `@cldmv/slothlet` peer's floor; the 22.22.0 toolchain floor moves to `devEngines` ([#107](https://github.com/CLDMV/slothlet-vine/pull/107)) ([Changelog](https://github.com/CLDMV/slothlet-vine/blob/master/docs/changelog/v1/v1.4.1.md))
- **v1.4.0** (November 2026) — CommonJS entries for every subpath and a real tsup build into `dist/`, plus a `slothlet-vine-dev` condition for checkouts; declared Node.js `>=22.22.0` (#101) ([Changelog](https://github.com/CLDMV/slothlet-vine/blob/master/docs/changelog/v1/v1.4.0.md))
- **v1.3.0** (October 2026) — per-call requested context: `link.with(context, fn)` / `grow({ context })` on the caller, a `serve({ context })` host check on the server, and the new `VINE_CONTEXT` code; opt-in and wire compatible (#80) ([Changelog](https://github.com/CLDMV/slothlet-vine/blob/master/docs/changelog/v1/v1.3.0.md))

📚 **For complete version history and detailed release notes, see the [docs/changelog/](https://github.com/CLDMV/slothlet-vine/tree/master/docs/changelog/) folder.**

---

## 🚀 Key Features

### 🎯 **Location-Transparent Forwarding**

`grow()` mounts one stub per far-side leaf at the **identical dotted path** slothlet would use locally — `self.exts.pdfViewer.open()` reads the same whether `pdfViewer` runs in-process, in a worker, or in another machine entirely.

### 🔐 **Permission-Gated by Slothlet Itself**

A mounted stub is a real slothlet leaf as far as slothlet's own permission system is concerned. There is no separate vine-side authorization layer to configure, audit, or drift out of sync with the rest of the api tree.

### 📦 **Data-Only by Design**

A function argument or return value is refused at the edge with a named, catchable error — never a silent clone-crash, and never a live closure smuggled across an isolation boundary.

### 🔌 **Five Built-In Transports, Pluggable Contract**

`loopback`, `post-message`, `worker-threads`, `process`, and `websocket` ship as independent subpath exports (only what you import is pulled in). Anything that can implement the small `Channel` interface — `send`, `onMessage`, `close`, an optional `onClose`, and a `capabilities` declaration — can host a vine.

### ⏱ **Settle-Once Correlation & Budgets**

Every call is correlated by `callId` and bounded by a per-call budget. A pending call always settles — success, error, or timeout — even against a far side that never answers.

### 🧪 **Reusable Conformance Harness**

`@cldmv/slothlet-vine/testing` exports the same framework-injected test suite the five built-in transports are held to, so a custom transport can be verified against the identical contract.

### 🛡 **100% Test Coverage**

Statements, branches, functions, and lines — held to the same bar as slothlet itself.

---

## 📦 Installation

### Requirements

- A slothlet instance to grow from or serve — `@cldmv/slothlet` `>=3.22.0` (peer dependency)
- Node.js `>=22.15.0` for `import`, the floor of the `@cldmv/slothlet` peer
- `require()` works on the same versions (Node.js `>=22.15.0`). Every entry point (the root, each `transport/*`, and `testing`) ships a built `.mjs` and a thin `.cjs` that loads it through Node's synchronous `require(esm)`, so both module systems get the same module instance. On a Node.js without `require(esm)`, `require()` throws `ERR_REQUIRE_ESM`; use `import()` there instead.
- The `websocket` transport additionally needs the optional peer `ws` `>=8.0.0` — only if you import it
- Developing this package needs Node.js 22.22.0 or later (`devEngines`)

### Install

```bash
npm install @cldmv/slothlet-vine
```

---

## 🚀 Quick Start

```javascript
import * as vine from "@cldmv/slothlet-vine";
import { createPair } from "@cldmv/slothlet-vine/transport/loopback";

const [near, far] = createPair();

// serve this instance's leaves to the far side
const serving = await vine.serve(workerApi, far, { paths: ["exts"] });

// mount the far tree's leaves into this instance, at identical paths
const link = await vine.grow(hostApi, near, { budgetMs: 5000 });
await hostApi.exts.pdfViewer.open("a.pdf"); // executes on the serving instance

await link.close(); // stubs unmounted; in-flight calls settle VINE_CLOSED
serving.close();
```

Swap `transport/loopback` for any of the other four built-in transports, or your own `Channel` implementation, without changing anything above `createPair()`/`connect()`. With a real boundary, create the channel in the **same tick** as the worker, child or socket it wraps — before any `await` — so the far side's one-shot `surface` frame always has a listener to land on; after that, the transport queues it until `grow()` is ready (see [Transports → Create the channel before you `await` anything](https://github.com/CLDMV/slothlet-vine/blob/master/docs/TRANSPORTS.md#create-the-channel-before-you-await-anything)). Single-word leaves, context carried by the namespace — never `growVine()`-style camelCase that repeats the package's own name.

---

## 📚 Configuration

`grow()` and `serve()` both take `(api, channel, options)` — the local slothlet instance, the transport seam, and an options object. The complete reference — every option, every return field — lives in **[docs/CONFIGURATION.md](https://github.com/CLDMV/slothlet-vine/blob/master/docs/CONFIGURATION.md)**.

| Function  | Option        | Type       | Default              | Description                                                               |
| --------- | ------------- | ---------- | -------------------- | ------------------------------------------------------------------------- |
| `serve()` | `paths`       | `string[]` | every callable leaf  | Dotted prefixes to publish                                                |
| `serve()` | `modules`     | `string[]` | —                    | Extra moduleIDs to union in (runtime `add()` mounts `leaves()` can't see) |
| `grow()`  | `budgetMs`    | `number`   | `30000`              | Per-call settle budget; exceeded → `VINE_BUDGET`                          |
| `grow()`  | `handshakeMs` | `number`   | `budgetMs`           | Deadline for the initial surface (leaf-manifest) frame                    |
| `grow()`  | `paths`       | `string[]` | every published leaf | Dotted prefixes to mount (grow-side mirror of `serve()`'s own filter)     |

`serving.close()`/`link.close()` never close the channel itself — a channel may outlive one `grow`/`serve` pairing, and one a consumer handed in is not this call's to tear down.

---

## 📚 Documentation

`docs/` isn't included in the published npm package (only the built `dist/`, `schemas`, `README.md`, and `LICENSE` ship), so every link below is absolute and works the same from npmjs.com, an editor previewing the installed package, or GitHub itself.

### Reference

- **[Design & Protocol](https://github.com/CLDMV/slothlet-vine/blob/master/docs/DESIGN.md)** — the normative Channel contract, frame schema, `grow`/`serve` semantics, and error taxonomy. If a guide below and this disagree, this wins.
- **[Configuration Reference](https://github.com/CLDMV/slothlet-vine/blob/master/docs/CONFIGURATION.md)** — every `grow()`/`serve()` option, with defaults, and what `link`/`serving` return.
- **[Changelog](https://github.com/CLDMV/slothlet-vine/tree/master/docs/changelog/)** — all release notes.

### Technical Guides

- **[Transports](https://github.com/CLDMV/slothlet-vine/blob/master/docs/TRANSPORTS.md)** — the five built-in transports, when to reach for each, and the death-detection/ownership details that differ between them.
- **[Writing a Custom Transport](https://github.com/CLDMV/slothlet-vine/blob/master/docs/CUSTOM-TRANSPORTS.md)** — implementing the Channel contract, the uniform send-failure policy, and verifying it with the shared conformance harness.
- **[Error Reference](https://github.com/CLDMV/slothlet-vine/blob/master/docs/ERRORS.md)** — the `VINE_*` code list, `VineError`/`VineRemoteError`, and why a remote `VINE_*` code is never adopted as-is.
- **[Permissions](https://github.com/CLDMV/slothlet-vine/blob/master/docs/PERMISSIONS.md)** — how slothlet's own permission system gates a mounted stub exactly like a real leaf.
- **[Using a Vine in the Browser](https://github.com/CLDMV/slothlet-vine/blob/master/docs/BROWSER.md)** — a full Web Worker walkthrough with the `post-message` transport.

[![CodeFactor]][codefactor_url] [![npms.io score]][npms_url] [![npm unpacked size]][npm_size_url] [![Repo size]][repo_size_url]

---

## 🛠 Working From a Checkout

The published package runs from the built `dist/`. In a clone of this repository, the `slothlet-vine-dev` export condition switches every entry point to the `src/` files instead:

| Run                                                        | Resolves to                                            |
| ---------------------------------------------------------- | ------------------------------------------------------ |
| `node app.mjs`                                             | `dist/` (`ERR_MODULE_NOT_FOUND` until `npm run build`) |
| `node --conditions=slothlet-vine-dev app.mjs`              | `src/`                                                 |
| `NODE_OPTIONS=--conditions=slothlet-vine-dev node app.mjs` | `src/`                                                 |

`npm test` runs the vitest suite against `src/` (the vitest config passes the condition), then builds and runs `tests/cjs/entry.test.cjs` with `node --test` against `dist/`. `npm run test:dist` builds and runs the vitest suite against `dist/` instead.

---

## 🔗 Links

- **npm**: [@cldmv/slothlet-vine](https://www.npmjs.com/package/@cldmv/slothlet-vine)
- **GitHub**: [CLDMV/slothlet-vine](https://github.com/CLDMV/slothlet-vine)
- **Issues**: [GitHub Issues](https://github.com/CLDMV/slothlet-vine/issues)
- **Releases**: [GitHub Releases](https://github.com/CLDMV/slothlet-vine/releases)

---

## 📄 License

[![GitHub license]][github_license_url] [![npm license]][npm_license_url]

Apache-2.0 © Shinrai / CLDMV

[npm version]: https://img.shields.io/npm/v/%40cldmv%2Fslothlet-vine.svg?style=for-the-badge&logo=npm&logoColor=white&labelColor=CB3837
[npm_version_url]: https://www.npmjs.com/package/@cldmv/slothlet-vine
[npm downloads]: https://img.shields.io/npm/dm/%40cldmv%2Fslothlet-vine.svg?style=for-the-badge&logo=npm&logoColor=white&labelColor=CB3837
[npm_downloads_url]: https://www.npmjs.com/package/@cldmv/slothlet-vine
[github downloads]: https://img.shields.io/github/downloads/CLDMV/slothlet-vine/total?style=for-the-badge&logo=github&logoColor=white&labelColor=181717
[github_downloads_url]: https://github.com/CLDMV/slothlet-vine/releases
[last commit]: https://img.shields.io/github/last-commit/CLDMV/slothlet-vine?style=for-the-badge&logo=github&logoColor=white&labelColor=181717
[last_commit_url]: https://github.com/CLDMV/slothlet-vine/commits
[npm last update]: https://img.shields.io/npm/last-update/%40cldmv%2Fslothlet-vine?style=for-the-badge&logo=npm&logoColor=white&labelColor=CB3837
[npm_last_update_url]: https://www.npmjs.com/package/@cldmv/slothlet-vine
[codefactor]: https://img.shields.io/codefactor/grade/github/CLDMV/slothlet-vine?style=for-the-badge&logo=codefactor&logoColor=white&labelColor=F44A6A
[codefactor_url]: https://www.codefactor.io/repository/github/cldmv/slothlet-vine
[npms.io score]: https://img.shields.io/npms-io/final-score/%40cldmv%2Fslothlet-vine?style=for-the-badge&logo=npms&logoColor=white&labelColor=0B5D57
[npms_url]: https://npms.io/search?q=%40cldmv%2Fslothlet-vine
[npm unpacked size]: https://img.shields.io/npm/unpacked-size/%40cldmv%2Fslothlet-vine.svg?style=for-the-badge&logo=npm&logoColor=white&labelColor=CB3837
[npm_size_url]: https://www.npmjs.com/package/@cldmv/slothlet-vine
[repo size]: https://img.shields.io/github/repo-size/CLDMV/slothlet-vine?style=for-the-badge&logo=github&logoColor=white&labelColor=181717
[repo_size_url]: https://github.com/CLDMV/slothlet-vine
[github license]: https://img.shields.io/github/license/CLDMV/slothlet-vine.svg?style=for-the-badge&logo=github&logoColor=white&labelColor=181717
[github_license_url]: https://github.com/CLDMV/slothlet-vine/blob/HEAD/LICENSE
[npm license]: https://img.shields.io/npm/l/%40cldmv%2Fslothlet-vine.svg?style=for-the-badge&logo=npm&logoColor=white&labelColor=CB3837
[npm_license_url]: https://www.npmjs.com/package/@cldmv/slothlet-vine
[coverage]: https://img.shields.io/endpoint?url=https%3A%2F%2Fraw.githubusercontent.com%2FCLDMV%2Fslothlet-vine%2Fbadges%2Fcoverage.json&style=for-the-badge&logo=vitest&logoColor=white
[coverage_url]: https://github.com/CLDMV/slothlet-vine/blob/badges/coverage.json
[contributors]: https://img.shields.io/github/contributors/CLDMV/slothlet-vine.svg?style=for-the-badge&logo=github&logoColor=white&labelColor=181717
[contributors_url]: https://github.com/CLDMV/slothlet-vine/graphs/contributors
[sponsor shinrai]: https://img.shields.io/github/sponsors/shinrai?style=for-the-badge&logo=githubsponsors&logoColor=white&labelColor=EA4AAA&label=Sponsor
[sponsor_url]: https://github.com/sponsors/shinrai
