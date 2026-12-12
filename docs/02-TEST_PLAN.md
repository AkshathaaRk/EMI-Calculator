# 02 · Test Plan

A concise test plan for the Loan EMI Calculator, based on the requirements in [01-REQUIREMENTS.md](01-REQUIREMENTS.md).

## 1. Objective

Verify that the calculator validates loan inputs, computes the reducing-balance EMI and totals correctly, and presents usable, accessible results on desktop and mobile.

## 2. Scope

**In scope**
- Loan amount, interest rate, and tenure input and validation (FR-01 to FR-04)
- EMI, total interest, and total payment calculations (FR-05 and FR-06)
- Result visibility, tenure-unit switching, and Reset behavior (FR-07 and FR-08)
- Amount slider and principal-versus-interest display
- INR formatting, accessibility, and responsive layout (NFR-02 to NFR-04)
- README and repository deliverable check (NFR-06)

**Out of scope:** items listed in [01-REQUIREMENTS.md](01-REQUIREMENTS.md#out-of-scope), plus performance and load testing (the app is client-side and has no backend).

## 3. Test approach

| Level | What | Tool | Automated? |
|---|---|---|---|
| **Unit** | `calculateEmi()` and input validators | Vitest | Yes |
| **Component** | Input, blur validation, results, tenure buttons, and Reset | React Testing Library + user-event | Yes |
| **Manual / exploratory** | Slider interaction, visual layout, mobile behavior, keyboard and assistive technology, browser differences, README/repository delivery | Current desktop browsers, mobile device/emulation, accessibility tools | Planned; not yet run |
| **CI** | Run tests and production build on pushes and pull requests | GitHub Actions | Yes |

**Test design techniques**
- **Boundary Value Analysis (BVA):** values below, at, and above the amount, rate, and tenure limits
- **Equivalence Partitioning (EP):** valid, empty, negative, malformed, and over-precision values
- **Error guessing:** exponent notation, malformed decimals, symbols, whitespace, and zero interest
- **Oracle testing:** compare representative EMI values against independent calculator results
- **Property checks:** EMI × months equals total payment; higher rates increase EMI; longer tenures lower EMI but increase total interest
- **State-transition checks:** blur/fix errors, change tenure units, adjust the amount slider, and reset

## 4. Test environment

- Automated: Node.js and npm; Vitest with jsdom
- CI: GitHub Actions on Node.js 22
- Manual target browsers: current Chrome, Firefox, and Edge
- Manual mobile target: 360 × 740 viewport and, where available, a real Android device
- The installed jsdom version declares support for Node.js 22.22.2+ in the 22.x line, 24.15.0+ in the 24.x line, or 26+. Use a supported runtime to avoid engine warnings.

## 5. Entry and exit criteria

**Entry:** requirements and assumptions are documented; dependencies are installed; the app builds locally.

**Exit:**
- All automated tests pass and the production build succeeds
- Manual cases are executed and recorded
- No open Critical or High defects remain
- Each requirement is mapped to one or more test cases
- Public repository and README deliverables are verified

## 6. Risks and mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Incorrect formula or rounding | High: users may rely on an incorrect estimate | Oracle values, full-precision calculation, and consistency/property tests |
| A 0% rate causes `NaN` | High | Dedicated calculation path and automated test |
| Invalid text is accepted | Medium | Strict parsing and boundary/invalid-format tests |
| Extreme inputs overflow | Medium | Maximum supported inputs and defensive calculation guards are tested |
| Tenure unit changes produce a misleading result | Medium | Component tests verify recalculation and revalidation using the selected unit |
| Slider and text input get out of sync | Medium | Manual slider interaction case; both controls update the same amount state |
| Ambiguous limits or loan assumptions | Medium | Decisions are documented in requirements A-01 to A-08 |
| Manual accessibility/browser issues remain undetected | Medium | Manual accessibility, responsive, and cross-browser cases are required before release |

## 7. Deliverables

1. [Requirements analysis](01-REQUIREMENTS.md)
2. This test plan
3. [Test scenarios](03-TEST_SCENARIOS.md)
4. [Test cases](04-TEST_CASES-EMI-Calculator.xlsx)
5. [Test summary report](05-TEST_SUMMARY_REPORT.md)
6. Automated tests in `src/**/*.test.ts(x)`
