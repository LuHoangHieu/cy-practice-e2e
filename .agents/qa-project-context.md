# QA Project Context

- **Project Name:** `cy-practice-e2e`
- **Updated At:** `2026-12-15`
- **Maturity Level:** `team-ready`

## Stack & Runtime Lock

- **Automation Stack:** `Cypress + TS`
- **Language Lock:** `TypeScript (strict: true)` _(do not mix `.js` and `.ts` specs)_
- **Node.js Baseline:** `v22 LTS` (`.nvmrc` pinned)
- **Primary Reporter:** `Allure Report (allure-cypress)`
- **CI/CD Target:** `GitHub Actions`

## Target Application & Environment

- **Web Base URL:** `https://www.saucedemo.com`
- **Auth Strategy:** `cy.session` with `validate()`
- **Browser Matrix:** `Chrome / Electron`
- **Test Data Strategy:** `Typed static fixtures + deterministic test data builders`

## Canonical Commands

- **Install:** `npm ci`
- **Typecheck:** `npm run typecheck`
- **Lint:** `npm run lint`
- **Run Smoke:** `npm run test:smoke`
- **Run Full Suite:** `npm test`
- **Open Report:** `npm run report:allure:open`

## Completed Milestones

- `[x]` Milestone 1: Preflight & Stack Discovery
- `[x]` Milestone 2: Initialize & Project Hygiene
- `[x]` Milestone 3: Core Architecture & Auth/Data Strategy
- `[x]` Milestone 4: Runnable Suites, Edge Cases & Anti-Flake Check
- `[x]` Milestone 5: Reporting & CI/CD Pipeline
- `[x]` Milestone 6: Final Audit & Portfolio Readiness
