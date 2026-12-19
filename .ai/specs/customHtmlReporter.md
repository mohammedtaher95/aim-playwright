# Custom HTML Test Results Reporter

## Why

The default Playwright report is not designed for consistent rendering when opened in Microsoft Outlook for Windows. A table-based HTML report provides a compact, compatible summary that can be shared with test results.

## What

Implement a custom Playwright reporter that writes an HTML test results report using table markup and inline styles suitable for Outlook on Windows. Register the reporter alongside the existing reporters in `playwright.config.ts`.

## Constraints

### Must

- Implement the Playwright `Reporter` interface using the installed `@playwright/test` package.
- Generate report output at `test-results/custom-html-report.html` by default, creating its parent directory when needed.
- Include run status and duration, test totals by outcome, each executed test's title, file location, status, duration, and failure details.
- Represent the layout and data with HTML tables and inline styles; avoid scripts, external resources, and layout styles unsupported by Outlook.
- Escape test names, paths, errors, and other dynamic text before writing HTML.
- Keep only the final result for a test when retries occur.
- Keep the existing reporters and configuration behavior unchanged.

### Must Not

- Add dependencies or modify unrelated test behavior.
- Remove or replace the existing HTML, list, JUnit, or JSON reporters.

### Out of Scope

- Emailing the report, adding attachments, or embedding images.
- Custom browser-side filtering, sorting, or interactive report controls.

## Current State

Playwright is configured in `playwright.config.ts` with built-in HTML, list, JUnit, and JSON reporters. No custom reporter currently exists.

- Relevant files: `playwright.config.ts`, `tsconfig.json`, `reporters/customHtmlReporter.ts`
- Playwright version: `@playwright/test` 1.66
- Existing output directory: `test-results/`

## Tasks

### T1: Implement the Outlook-compatible HTML reporter

What: Implement a typed Playwright reporter that collects final test results, computes outcome totals, escapes dynamic values, and writes a table-based report with inline styles. Create the configured output directory as needed and report write errors explicitly.

Files: `reporters/customHtmlReporter.ts`, `tsconfig.json`

Verify: `npx tsc --noEmit`

### T2: Register the reporter

What: Add the custom reporter to the existing reporter list without removing or changing any built-in reporter.

Files: `playwright.config.ts`

Verify: Run Playwright tests and confirm `test-results/custom-html-report.html` is generated.

## Validation

- `npx tsc --noEmit`
- `yarn playwright test tests/login.spec.ts --project=chromium --reporter=./reporters/customHtmlReporter.ts`
- Manual check: Open `test-results/custom-html-report.html` in Outlook for Windows and verify the summary and test table render correctly.
