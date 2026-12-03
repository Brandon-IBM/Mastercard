# Mastercard International Demo

A compact, static conversation aid for three possible evidence-review workflows. All cases, documents, policies, partner labels, and amounts are synthetic. Deterministic TypeScript checks assemble a review packet; a person must decide what follows.

No credentials, APIs, backend, payment operations, AI calls, integrations, or runtime external requests are needed. Research links open only when selected. This is not a marketing site, product proposal, endorsement, or claim of deployment.

## Run locally

Use Node.js 24 LTS and npm.

```bash
npm ci
npm run dev
npm run typecheck
npm test
npm run build
npm run preview
```

Vite prints the local URL (normally `http://127.0.0.1:5173/` for development and `http://127.0.0.1:4173/` for preview). If a port is occupied, Vite may choose the next port; use the printed URL. Preview serves the built `dist` directory, so rebuild after changes.

## Workflows

| Workflow | Provenance | Deterministic result |
| --- | --- | --- |
| Integration readiness | Supplied hypothesis; initial selection | 2 matched, 1 missing, 1 version mismatch; readiness unresolved |
| Settlement exceptions | Partial outreach draft; proposed synthetic details | $4,000.00 expected, $3,980.00 settled, −$20.00 raw variance; −$15.00 unexplained |
| Change impact | Provisional third concept; visibly Proposed | 3 changed fields, 1 unchanged control; 1 current, 1 stale, 1 missing test |

All use Sources → Normalize → Check → Compare → Findings → Human review. Inspection pauses playback without changing progress. Reset and switching workflows start at step 1. Replay restarts at step 1 and automatically stops at step 6. No action approves or executes anything.

## Presenter guide (under two minutes)

1. Open Integration readiness (10 seconds).
2. Advance to Check and inspect the TEST-101 matched test (20 seconds).
3. Advance to Compare and inspect the missing REQ-03 test and stale TEST-104 (25 seconds).
4. Advance to Human review; note “Readiness unresolved” and the proposed reviewer (15 seconds).
5. Switch to Settlement exceptions; briefly compare the attached −$5.00 adjustment with the absent −$15.00 adjustment evidence (25 seconds).
6. Open “Let’s discuss” in the top command area (15 seconds).

The three discovery questions do not collect or transmit responses.

## Validation

`npm test` covers evaluators, stage gating, reducer transitions, playback timers, keyboard tabs, evidence selection, missing states, and dialog focus handling.

For real-Chrome responsive, accessibility, and production-subpath checks:

```bash
npm run build
npm run test:browser
```

This optional check uses an installed Google Chrome (Playwright `channel: "chrome"`); it does not download a browser. It serves `dist` exclusively under `/Mastercard/` on an ephemeral loopback port, verifies that JS/CSS load from the repository subpath, checks no external runtime requests, desktop fit at 1366×768, 1440×900 and 1024×768, mobile width at 390px, keyboard navigation, missing-evidence inspection, human-review visibility, focus trapping/restoration, Escape, reduced-motion CSS, and axe WCAG AA scans including contrast. Screenshots go to ignored `test-results/`. Automated scans do not replace assistive-technology user testing.

For manual subpath checks, use this command and inspect `/Mastercard/`; `npm run preview` alone is only a root preview, not proof of subpath safety. Vite `base: "./"` and the absence of a path router make static repository-subpath deployment possible. No remote fonts or images are loaded.

## GitHub Pages

The included workflow assumes the publishing branch is **main**. Update `.github/workflows/deploy.yml` if using a different branch. It uses Node 24 LTS, `npm ci`, typecheck, tests, production build, Pages artifact upload, and deployment with the `github-pages` environment.

In the GitHub repository, select **Settings → Pages → Build and deployment → Source: GitHub Actions**. Then push to `main` or run the workflow manually. The repository must allow Pages and Actions; environment protection rules may require approval. Only `dist` is deployed. The action reports the actual URL; do not assume publication from a successful local build or a source push.

For an ordinary project repository named `Mastercard`, the usual URL shape is `https://<owner>.github.io/Mastercard/`. Custom domains and account-level repositories differ. No deployment is claimed by this README.

## Structure and limitations

`src/data` contains typed fixtures and research reference metadata. `src/engine` contains pure checks, derived snapshots, and the reducer. `src/components` provides one shared three-panel layout. `usePlayback` owns the cleaned-up 1.8-second timer.

Read [research](docs/research.md) for exact supplied URLs, inspection results, brand fallback provenance, and claim/deployment distinctions. Read [implementation notes](docs/implementation-notes.md) for workflow provenance, account/entity distinctions, existing-AI overlap, assumptions, and hard human-review boundaries.
