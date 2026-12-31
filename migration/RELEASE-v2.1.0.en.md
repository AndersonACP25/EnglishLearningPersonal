# EnglishLearningPersonal v2.1.0 — Offline Learning and stabilization

**Draft release notes — not published.** Proposed scope, subject to candidate acceptance and final comparison with production.

## Learning
- 70 lessons across seven sections and 82 source documents with corresponding English files; 200 flashcards and an initial bank of 28 interactive questions.
- Content search, category/tag filters, conjugation comparison, translation, pronunciation and review.
- Study mode, notes, highlights, favorites, progress, exams and daily word; selective TXT/Markdown export, browser print/PDF and limited JSON study backup.

## Offline
- Installable PWA with language/section downloads, size estimates, progress, cancellation, updates and removal.
- Build inventory with SHA-256 verification; activate only after completion and preserve the previous package on failure or cancellation before activation.
- Connection indicators, storage information and bilingual fallback screens.

## Stabilization
- Modular components, CSS and shared utilities, compact search index and lossless icon optimization.
- Responsive, contrast, focus, semantics and touch-target improvements.
- Regression coverage for persistence recovery, filters, translation and offline workflows.
- Single-build CI, repeated Lighthouse diagnostics with traces, security reports and acceptance documentation.

## Evidence
[CI 53042121974](https://github.com/AndersonACP25/EnglishLearningPersonal/actions/runs/53042121974), SHA 5a3be7d: 77 CORE tests, 103 Cypress tests, 14 Lighthouse audits, zero confirmed violations in six axe scenarios. Mobile median scores ES/EN/lesson 89/100/98; outliers retained. Reference run, not final release SHA.

## Limitations and pending acceptance
- Installing the PWA does not download every lesson. Translation needs Internet; speech and storage depend on the browser.
- Local unencrypted JSON backup has limited scope and does not include all study data.
- 82/82 localized files do not establish comprehensive linguistic or pedagogical verification.
- 15 unique transitive advisories (36 audit entries); dry-run did not identify a compatible automatic fix. Explicit owner acceptance pending.
- Manual accessibility, incomplete axe results, real-device PWA/performance, final CI and deployment checks remain pending.

See [changelog](../CHANGELOG.md), [release plan](RELEASE-PLAN-v2.1.0.md) and [Spanish notes](RELEASE-v2.1.0.md). Do not create a tag or release before GO.
