# Loan EMI Calculator

A client-side loan EMI calculator built with React, TypeScript, and Vite. Enter a loan amount, annual interest rate, and tenure to estimate the monthly instalment, total interest, and total payment.

## Features

- Calculates EMI using the standard reducing-balance formula.
- Supports loan tenure in years or months.
- Accepts Indian and Western comma grouping in the loan amount.
- Shows validation messages after a field is blurred and updates them as values change.
- Provides an amount slider and a principal-versus-interest breakdown.
- Formats results as Indian Rupees (INR).
- Includes unit and component tests for the calculation, validation, and UI behavior.

## Requirements

- Node.js 22.22.2 or newer in the 22.x line, 24.15.0 or newer in the 24.x line, or 26 or newer.
- npm (included with Node.js).

These Node.js versions satisfy the engine requirements of the installed test environment dependency, jsdom.

## Run locally

Open a terminal in the project folder and install the locked dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm run dev
```

Open the local address printed by Vite (normally http://localhost:5173).

## Available commands

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm test` | Run the automated unit and component tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run build` | Type-check and create a production build in `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run Oxlint |

These commands are run manually. GitHub Actions workflows and automatic deployment are not configured in this project.

## Calculation

For a loan with principal `P`, monthly interest rate `r`, and tenure `n` months:

```text
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)

r = annual interest rate ÷ 12 ÷ 100
Total payment = EMI × n
Total interest = Total payment − P
```

At 0% interest, the calculator uses `EMI = P ÷ n` to avoid dividing by zero. Calculations retain full precision; INR values are rounded for display.

## Validation limits

| Input | Accepted values |
|---|---|
| Loan amount | ₹1,000 to ₹1,00,00,000; up to 2 decimal places; commas allowed |
| Annual interest rate | 0% to 50%; up to 2 decimal places |
| Tenure in years | 1 to 30 whole years |
| Tenure in months | 1 to 360 whole months |

These limits and other unspecified behavior were selected as assumptions for the project. See [the requirements analysis](docs/01-REQUIREMENTS.md) for the rationale.

## Project structure

```text
src/
  components/
    EmiCalculator.tsx
    EmiCalculator.css
    EmiCalculator.test.tsx
  lib/
    emi.ts
    emi.test.ts
    format.ts
    validate.ts
    validate.test.ts
  test/
    setup.ts
  App.tsx
  main.tsx
docs/
  01-REQUIREMENTS.md
  02-TEST_PLAN.md
  03-TEST_SCENARIOS.md
  04-TEST_CASES-EMI-Calculator.xlsx
  05-TEST_SUMMARY_REPORT.md
```

## QA documentation status

The requirements and assumptions, test plan, scenarios, and test cases have been prepared and are **pending review**. The test cases in the workbook have **not been executed**; their actual-result and status fields are blank. See the [test summary report](docs/05-TEST_SUMMARY_REPORT.md) for the current status.
