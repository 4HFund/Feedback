# The Foundery Church Climate Assessment (FCI-1.0)

Static GitHub Pages survey and leadership dashboard. 60 approved statements, 10 equally weighted categories, 3 optional written prompts. The public preview works without Firebase and never saves responses. Sample dashboard data is fabricated and explicitly labeled.

## Deploy

1. GitHub repository Settings > Pages > Deploy from a branch > main / (root). Expected address: https://4hfund.github.io/Feedback/ (not verified until Pages is enabled).
2. Create a dedicated Firebase project for church feedback. Add a Web App, copy its public web configuration to config.js (never put a service account key or admin password in this repository). Do not enable Google Analytics.
3. Create Firestore in production mode. Publish the entire contents of firestore.rules under Firestore > Rules. These rules deny public reads, require an unauthenticated writer for submissions, validate the exact schema and 60 allowed values, disallow editing/deletion, and restrict reporting to allowlisted authenticated accounts.
4. Enable Authentication > Email/Password. Create authorized leadership accounts in the Firebase console. For each authorized account, copy its UID and create an empty (or { enabled: true }) document at admins/UID in Firestore. Existence grants access; delete this document to revoke access. Do not use public registration. Add the Pages/custom domain to Authentication authorized domains if needed.
5. Enter a verified separate contact for serious safety or misconduct concerns in config.js (do not route urgent reports into this survey). Commit config.js.
6. Sign in via Leadership access, create a period ID (e.g. 2026-H2), then Open selected period. Verify with test data on a separate test Firebase project before opening production. Close collection when finished.
7. Validate security with a non-admin account and an unauthenticated browser: neither must read cycles or responses, public cannot modify settings, invalid answer arrays and writes to closed cycles fail. Verify allowed submissions and report access. No live backend was provisioned by this commit.

## Privacy and operations

No name, email, demographic, IP, device ID, or exact submission timestamp is included in response documents; generated document IDs are random. No analytics or client draft persistence. Firebase/Google/GitHub infrastructure may process IPs and other logs, and Firestore document metadata may include creation time. Authorized database operators can read response rows, including linked written comments. Do not promise absolute anonymity. Minimize operator access, prohibit efforts to identify respondents, redact identifying details before sharing, and approve a retention policy before launch. Deleting raw data after archiving aggregate reports requires an authorized database operator; the app has no delete feature. Provide an independent reporting channel for urgent or serious concerns. Do not publish raw responses.

Public create-only writes allow anonymous participation but do NOT prevent repeat submissions or automated abuse; assess spam risk before launch, monitor usage, and consider a server-side anonymous one-use invitation token design or Firebase App Check with appropriate privacy disclosure. No claim of one response per person. No conventional margin of error for voluntary responses. Dashboard suppresses question results below 10 valid responses; written notes only show at 10 submissions, still require human redaction. Raw records are accessible to approved admins and Firebase operators. Use a separate test project, not production, for testing.

## Scoring

Answers 1–5 are scored. 0 = insufficient knowledge, -1 = not applicable, null = skipped. Mean per question; index = (mean - 1) × 25. Category = arithmetic average of six question indices; overall = mean of ten categories. Missing questions prevent that category and overall calculation, and display also requires at least 10 valid answers per item. Favorability is agree/strongly agree divided by valid scored answers. Median and sample SD per question. Cronbach's alpha uses complete category cases, minimum 30, only with nonzero total variance. These are internal design choices, not validated benchmarks. Compare periods with same version and wording; pilot before baseline. Export aggregate CSV and print report to PDF. Period dates/labels are fixed to YYYY-H1/H2; can reopen periods deliberately.

## Files

index.html, style.css, app.js, questions.js, stats.js, config.js, firestore.rules. No build step. Firebase SDK loaded from Google's pinned CDN version. Local preview: python -m http.server 8000 and browse localhost:8000.
