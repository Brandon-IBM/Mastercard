# Implementation notes

## Purpose, audience, and entity distinction

Display name: **Mastercard International**, normalized from “Mastercard international.” Browser title: exactly **Mastercard International Demo**.

Intended audience: account partner Srinivasan Balasubramaniam and relevant account-team members. Personal and supplier names are not shown in the interface. The supplied public research concerns **Mastercard Incorporated**, not standalone Mastercard International financial results. No standalone financial performance is inferred.

Meeting objective: establish enough credibility to discover which evidence-coordination problem, if any, merits a small test. No partner feedback, confirmed workflow ownership, validated pain points, integration permissions, or existing-system inventory was supplied. Reviewer roles are proposed, not assigned or confirmed.

## Workflow provenance

| Workflow | Provenance and scope |
| --- | --- |
| Integration readiness | Supplied hypothesis; featured on first load. Fictional commercial-payment sandbox requirements and individually versioned tests. |
| Settlement exceptions | Supported by a partial outreach draft. The batch, procedure, arithmetic, adjustment references, and absent records are proposed synthetic examples, not confirmed needs. |
| Change impact | Explicitly provisional: the supplied material contains no complete third idea. The tab is marked Proposed. Every schema field is invented and is not a Mastercard API requirement. |

No workflow implies partner selection, validation, ownership, operational gaps, or existing deployment. Consumer payments, commercial payments / money movement, services, security, and tokenization are supplied research leads, not proof of a review problem.

## Existing AI overlap

- **Decision Intelligence / Decision Intelligence Pro:** supplied context describes existing fraud and authorization decisioning. The demonstration does not recreate transaction scoring or authorization.
- **Internal generative-AI development:** supplied context describes development capabilities, not independently established enterprise-wide production adoption.
- **Agent Suite:** potentially overlapping agent-building and implementation support; ask what already exists before considering incremental work.
- **Agent Pay / Agent Pay for Machines:** agentic-payment infrastructure, outside this evidence-review demonstration.

Most supplied sources could not be independently verified. One background PDF was reachable: its 2026-09-30 announcement describes Agent Pay trust/intelligence services, including a probability score rolling out for US testing. An announcement, even when its content is verified, is not evidence of deployment for these workflows, benefits, savings, delays, or operational gaps. Detailed inspection is in research.md.

## Data and check design

Fixtures and pure evaluator inputs are typed. Source tables, finding descriptions, summary counts, and staged snapshots derive from those inputs/evaluator results. Component state holds only workflow selection, progress, playback, selected evidence, and dialog visibility; it does not hold a second copy of results.

Integration joins by requirement ID and checks a passing record's individual version against v2.1. IR-TEST-01 explicitly references v2.0 while containing individually versioned v2.0 and v2.1 records. A missing requirement test is a missing placeholder, not a generated test document.

Settlement uses integer cents throughout calculations. A reference is not attachment evidence; both attachment and matching amount are required. ITEM-201 is matched; ADJ-203 supports ITEM-203; absent ADJ-202 leaves ITEM-202's −$15.00 unexplained. Missing evidence does not establish fraud, loss, or accounting error.

Change impact compares structured numbers/booleans across schema snapshots, joins mappings to actual test results, and separates unchanged controls from changed-field coverage.

Stage indices are zero-based internally. Sources and Normalize expose no findings. Check exposes matched readiness/settlement controls and the unchanged schema control. Compare exposes version/mapping/adjustment discrepancies. Findings adds the derived packet summary. Human review adds the hard review state. Source documents can always be inspected as input evidence, including their original contents; that is not a computed finding. Backward navigation derives an earlier snapshot rather than retaining a terminal flag.

All finding references resolve to inspectable local records or explicit missing references. Public research is reachable only in its separate dialog, never used as case-validation evidence.

## Interaction and access

Reducer transitions pause on manual stepping, evidence inspection, dialog opening, and workflow switching. Play advances at 1.8 seconds; the effect cleans up on relevant state changes and unmount. At six, it stops. Replay starts over. Initial playback is always paused. No random values, AI calls, cosmetic thinking, or time-generated fixtures.

Tabs support roving focus, arrows, Home, and End. Native labeled buttons expose unavailable navigation with descriptive help. Native modal dialogs add explicit Tab containment and focus restoration; Escape dismisses. Discovery has exactly three questions and no collection inputs. Only concise progress is a polite live region. Focus styles are independent of warm status colors. Reduced motion removes CSS transitions/animations; playback remains explicitly user initiated.

Desktop frame height is derived from the measured command area, with independent panel scrolling. Essential case context and the current stage remain outside the scrolling document/findings content. The final human-review state also stays outside the scrolling findings list. At narrow widths, panels stack and use natural document scrolling; there is no sticky mobile command area.

## Human-review boundary

Integration ends **Readiness unresolved**, proposed **Implementation reviewer**. Settlement ends with an evidence packet for the proposed **Operations reviewer**. Change ends **Impact review required**, proposed **Change reviewer**.

The system only assembles evidence. It cannot certify readiness, approve a partner, alter an integration, initiate payments, settle transactions, make fraud decisions, move funds, update a ledger, resolve cases, approve a release, or execute production/configuration changes. There are no approval or execution buttons.

## Technical and deployment choices

React, TypeScript, Vite, Tailwind CSS v4, local CSS tokens, system fonts, and bundled vector icons. Tailwind is compiled via the Vite plugin; custom CSS provides the compact panel geometry. No logo is copied. Palette is the brief's unverified fallback, not an asserted brand standard.

Exact direct dependency versions and the npm lockfile are checked in. Vitest and React Testing Library cover domain/state/UI logic; optional Playwright/axe checks use local Chrome against a strict repository-subpath server. The application has no router, persistence, remote runtime assets, API processing, secrets, credentials, or backend.

GitHub Actions assumes main, uses Node 24 LTS, and deploys only dist using Pages permissions and the github-pages environment. GitHub Pages settings must select GitHub Actions. Repository creation/source push does not by itself establish successful publication.
