# 01 · Requirements Analysis

**Source:** Credit Samadhaan Stage 2 brief: *"Build a small loan EMI calculator as a web component (React preferred): inputs for amount, interest rate and tenure, input validation, and a monthly EMI plus total interest output. Share a GitHub repo or CodeSandbox link with a short README."*

The first QA step is to turn this one-line brief into **testable requirements**. Each requirement gets an ID so that every test can be traced back to it (see the test cases in [04-TEST_CASES-EMI-Calculator.xlsx](04-TEST_CASES-EMI-Calculator.xlsx)).

---

## Functional requirements

| ID | Requirement | From brief? |
|---|---|---|
| **FR-01** | The user can enter a **loan amount** in ₹ | Explicit |
| **FR-02** | The user can enter an **annual interest rate** in % | Explicit |
| **FR-03** | The user can enter a **tenure** in years *or* months | Explicit (unit assumed, see A-03) |
| **FR-04** | Every input is **validated**, with a specific, readable error message | Explicit |
| **FR-05** | The **monthly EMI** is calculated with the reducing-balance formula | Explicit (method assumed, see A-04) |
| **FR-06** | **Total interest** is displayed (plus total payment, for context) | Explicit + added |
| **FR-07** | Results appear **only** when all three inputs are valid; no `NaN`, `Infinity` or negative output is ever shown | Implicit |
| **FR-08** | A **Reset** action clears inputs, errors and results | Added (usability) |

## Non-functional requirements

| ID | Requirement |
|---|---|
| **NFR-01** | **Accuracy:** EMI matches standard bank calculators to the paisa (±₹0.01) |
| **NFR-02** | **Accessibility:** every input has a label, works by keyboard alone, and errors are announced to screen readers |
| **NFR-03** | **Responsive:** usable at 360px width (small Android phones) |
| **NFR-04** | **Localisation:** amounts are shown in Indian format (₹1,00,000.00) |
| **NFR-05** | **Maintainability:** calculation and validation logic is separated from the UI and covered by automated tests |
| **NFR-06** | **Deliverable:** public GitHub repo with a README |

---

## Ambiguities found, and the assumptions I made

The brief leaves several things undefined. In a real project I would raise these with the product owner; here I documented each decision so it can be reviewed.

| # | Question the brief leaves open | Assumption | Reason |
|---|---|---|---|
| A-01 | What are the min/max loan amounts? | ₹1,000 to ₹1,00,00,000 | Covers personal, vehicle and most home loans; rejects meaningless values |
| A-02 | What is the allowed interest rate range? Is 0% allowed? | 0% to 50% p.a., up to 2 decimals; **0% allowed** | "No-cost EMI" offers are real 0% loans; 50% covers high-cost personal and credit-card loans |
| A-03 | Is tenure in months or years? | **Both**, via a toggle; 1–30 years or 1–360 months, whole numbers only | Banks quote years, but short loans are quoted in months |
| A-04 | Flat-rate or reducing-balance interest? | **Reducing balance** | Standard for Indian bank loans (RBI guidance); flat rate understates the real cost |
| A-05 | How should the result be rounded? | Calculate at full precision; round to 2 decimals only for display | Avoids accumulated rounding error in totals |
| A-06 | Should "1,00,000" (with commas) be accepted? | **Yes**, for the amount field | Indian users commonly type amounts this way |
| A-07 | Should "1e5" be accepted (valid JS number syntax)? | **No** | A user typing "e" is almost certainly a typo |
| A-08 | Processing fees, GST, prepayment? | **Out of scope** | Not in the brief |

## Out of scope

- Amortization (month-by-month) schedule
- Processing fees, insurance and taxes
- Prepayment or part-payment
- Saving or sharing calculations
