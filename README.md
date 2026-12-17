# cy-practice-e2e

Automated `Cypress + TypeScript` E2E test suite for [SauceDemo](https://www.saucedemo.com) written in **TypeScript (`strict: true`)**.

## 1. Tech Stack & Scope

- **Framework / Runner:** `Cypress`
- **Language:** TypeScript (`strict: true`)
- **Primary Reporting:** `Allure Report (allure-cypress)` + failure screenshots
- **Target Under Test:** `https://www.saucedemo.com`
- **CI/CD:** `GitHub Actions (.github/workflows/cypress.yml)`

## 2. Prerequisites

- **Node.js:** `>= 20 LTS` (recommended: `v22` via `.nvmrc`)
- **Package Manager:** `npm` (uses `npm ci` cleanly with committed `package-lock.json`)
- **Browser / Report Runtimes:**
  - _Cypress:_ Verified binary via `npx cypress verify`
  - _Allure Report:_ Node-native `allure` CLI (v3, no Java required)

## 3. Quick Start

```bash
git clone <REPO_URL>
cd cy-practice-e2e
npm ci
```

Create your local `.env` from `.env.example` (never commit `.env`):

- **macOS / Linux / Git Bash:**
  ```bash
  cp .env.example .env
  ```
- **Windows PowerShell:**
  ```powershell
  Copy-Item .env.example .env
  ```

Verify Cypress binary:

```bash
npx cypress verify
```

## 4. Project Structure

```text
cy-practice-e2e/
├── .github/workflows/       # CI pipelines
├── .agents/                 # Project context & QA handoff docs
├── cypress/                 # Pages, Components, Fixtures, Specs, Support, tsconfig.json
├── .env.example             # Safe env placeholder variables
├── .gitignore
├── .nvmrc
├── .prettierrc.json
├── AGENTS.md                # AI engineering guardrails for this repo
├── cypress.config.ts
├── eslint.config.mjs
├── package.json
└── README.md
```

## 5. Running Tests

| Goal                | Command                |
| :------------------ | :--------------------- |
| Typecheck           | `npm run typecheck`    |
| Lint                | `npm run lint`         |
| Formatting check    | `npm run format:check` |
| Run full suite      | `npm test`             |
| Run `@smoke` subset | `npm run test:smoke`   |
| Interactive UI mode | `npm run test:open`    |

## 6. Reports & Failure Diagnostics

- **Allure Report:**
  ```bash
  npm run report:allure
  npm run report:allure:open
  ```
- Failure screenshots, videos, and Allure artifacts live in git-ignored output directories (`cypress/screenshots/`, `cypress/videos/`, `allure-results/`, `allure-report/`).

## 7. Engineering Rules & CI/CD

All contributors and AI assistants must follow [AGENTS.md](./AGENTS.md) before opening a PR.
