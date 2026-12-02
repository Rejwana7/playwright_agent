# Playwright Test Agents Guide

This guide explains how to set up and use the Playwright Test Planner, Generator, and Healer agents in this repository.

Video reference: [Playwright Test Agents Masterclass](https://www.youtube.com/watch?v=Vs7Lg3dzSso)

## What the agents do

The agents work together in a test-planning workflow:

1. **Planner** explores the application and writes a Markdown test plan.
2. **Generator** follows a selected plan scenario in the browser and creates a Playwright test.
3. **Healer** runs failing tests, investigates the cause, and repairs the test when appropriate.

```text
Explore application
        ↓
Planner → test plan (.md)
        ↓
Generator → Playwright tests (.spec.ts)
        ↓
Healer → diagnose, fix, and verify failures
```

## Prerequisites

- Node.js LTS and npm
- Visual Studio Code with GitHub Copilot Chat available
- A Playwright project and an application URL the browser can access

This repository already has `@playwright/test` installed, a Chromium project configured, and example tests under `tests/`.

## Set up the agents

From the repository root, install project dependencies and the Chromium browser:

```bash
npm ci
npx playwright install chromium
```

For a new project that does not have Playwright yet, start with:

```bash
npm init playwright@latest
```

Then initialize the agents for VS Code:

```bash
npx playwright init-agents --loop=vscode
```

The setup creates VS Code chat modes for the Planner, Generator, and Healer, adds the Playwright Test MCP server configuration in `.vscode/mcp.json`, and prepares a `specs/` folder and seed test if needed. Review the generated files before committing them.

On Linux CI machines, install browser system dependencies with:

```bash
npx playwright install --with-deps
```

## Run the workflow

### 1. Ask the Planner for a test plan

In VS Code Copilot Chat, select `playwright-test-planner`, then enter a prompt describing the application and the plan you want. For example:

> Explore the user interface of the web application at `https://www.saucedemo.com/`. Based on your exploration, create a test plan covering the five core operations a typical user would perform on this e-commerce site.

If you already have requirements, attach the PRD and prompt:

> Analyze the attached PRD and generate a complete Playwright test plan.

Review the plan for missing user journeys, unsafe real-world actions, and assumptions about test data before generating tests.

### 2. Ask the Generator to create tests

Select `playwright-test-generator`. Use one of these prompts, depending on how many scenarios you want it to implement.

**Prompt 1: Generate tests for every scenario in the plan**

> Generate Playwright tests for all scenarios provided in `specs/saucedemo-test-plan.md`. Follow each scenario's steps and expected results, use `tests/example.spec.ts` as a reference for this project, and save each test at the file path specified in the plan.

**Prompt 2: Generate a test for one scenario**

> Create a Playwright test for scenario 1.1, “Successful login,” from `specs/saucedemo-test-plan.md` using the Playwright Test Generator agent. Save it to `tests/account-access/successful-login.spec.ts`.

### 3. Generate tests using POM and Storage State

To generate all the plan's scenarios with POM and avoid repeating the login in authenticated tests, select `playwright-test-generator` and use:

> Generate Playwright tests for all scenarios provided in `specs/saucedemo-test-plan.md`.
>
> Requirements:
> - Use TypeScript and the Page Object Model (POM) design pattern.
> - Create a separate page object class for each application page.
> - Keep locators and reusable page actions in page object classes.
> - Keep test assertions and business scenarios in the `.spec.ts` files.
> - Prefer Playwright's built-in locators, such as `getByRole`, `getByLabel`, `getByText`, and `getByPlaceholder`.
> - Avoid XPath unless it is necessary.
> - Keep the code clean, readable, and maintainable.
> - Organize the files under `pages/` for page objects and the test paths specified in the plan under `tests/`.
> - Reuse page object methods across tests and use meaningful method names.
> - Follow Playwright and TypeScript best practices.
> - Create `tests/auth.setup.ts` as a setup test. Sign in with the public SauceDemo `standard_user` account, verify that the Products page opens, and save the authenticated state to `playwright/.auth/standard-user.json`.
> - Configure a Playwright setup project for that file. Make the authenticated Chromium project depend on it and load `playwright/.auth/standard-user.json` as its `storageState`.
> - The plan may list sign-in steps to describe the starting state. For Product Discovery, Shopping Cart, Checkout, and Order Completion, treat sign-in as a setup precondition: use the saved state and navigate directly to the needed page instead of repeating the login in every test.
> - Keep Account Access tests unauthenticated. Successful-login, required-field, and locked-out tests must start without saved state; the logout test must sign in explicitly before logging out. Do not apply saved state to these tests; use a separate unauthenticated project or a per-file override.
> - Keep each test isolated in its own browser context. Do not let cart changes from one test alter the saved state or affect another test.
> - Keep the authentication state file under the ignored `playwright/.auth/` directory. Do not commit the state file or real credentials; use only SauceDemo's public demo account.

Review the generated tests to ensure they match the plan's expected behavior and use the intended page objects. The Generator can use the browser to inspect the application before writing tests.

### 4. Use the Healer for failures

Select the Playwright Healer and ask it to investigate a specific failing test:

> Run `tests/login-invalid-credentials.spec.ts`, identify the root cause of any failure, and fix the test only if its assumptions or implementation are wrong. Do not hide a genuine application bug by weakening the assertion. Re-run the test after the fix.

If the failure is caused by the application, environment, or missing test data, report that cause instead of making the test pass with a workaround.

## Useful Playwright commands

```bash
# Run all tests
npx playwright test

# Run one test file
npx playwright test tests/example.spec.ts

# Run tests in the configured Chromium project
npx playwright test --project=chromium

# Open the interactive test runner
npx playwright test --ui

# Open the latest HTML report
npx playwright show-report
```

## Repository-specific notes

- `playwright.config.ts` uses `./tests` as the test directory and currently enables Chromium.
- Firefox, WebKit, mobile, and branded-browser projects are present as commented examples. Enable only the projects you need and install their browsers.
- The `baseURL` and `webServer` settings are currently commented out. If tests target a local app, configure the real URL and startup command; do not assume `npm run start` exists in this repository.
- The sample tests currently navigate directly to `https://playwright.dev/`.

## Good practices

- Prefer `getByRole`, `getByLabel`, and other user-facing locators over brittle CSS or XPath selectors.
- Use Playwright assertions such as `await expect(locator).toBeVisible()` so checks wait for the expected state.
- Keep scenarios independent and test data isolated.
- Avoid fixed sleeps and `networkidle` as synchronization strategies; wait for a meaningful UI state instead.
- Keep real credentials and saved authentication state out of source control; use only public demo credentials for demo sites.
- Review every agent-generated plan and test, then run the relevant test locally before relying on it in CI.
