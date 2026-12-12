# 03 – TEST SCENARIOS

### 1. Test Scenarios

#### 1.1 Loan Amount Validation

| Scenario ID | Test Scenario | Requirement ID |
|---|---|---|
| TS-01 | Verify that the user can enter a valid loan amount. | FR-01 |
| TS-02 | Verify that the application accepts the minimum loan amount of ₹1,000. | FR-01 |
| TS-03 | Verify that the application accepts the maximum loan amount of ₹1,00,00,000. | FR-01 |
| TS-04 | Verify that the application rejects loan amounts below ₹1,000. | FR-01, FR-04 |
| TS-05 | Verify that the application rejects loan amounts above ₹1,00,00,000. | FR-01, FR-04 |
| TS-06 | Verify that the application displays an error when the loan amount is empty. | FR-01, FR-04 |
| TS-07 | Verify that the application rejects negative loan amounts. | FR-01, FR-04 |
| TS-08 | Verify that the application rejects alphabetic and special characters in the loan amount. | FR-01, FR-04 |
| TS-09 | Verify that the application accepts loan amounts entered with Indian comma formatting. | FR-01, A-06 |
| TS-10 | Verify that the application rejects invalid number formats such as 1e5. | FR-01, A-07 |

#### 1.2 Interest Rate Validation

| Scenario ID | Test Scenario | Requirement ID |
|---|---|---|
| TS-11 | Verify that the user can enter a valid annual interest rate. | FR-02 |
| TS-12 | Verify that the application accepts an interest rate of 0%. | FR-02 |
| TS-13 | Verify that the application accepts the maximum interest rate of 50%. | FR-02 |
| TS-14 | Verify that the application rejects interest rates below 0%. | FR-02, FR-04 |
| TS-15 | Verify that the application rejects interest rates above 50%. | FR-02, FR-04 |
| TS-16 | Verify that the application displays an error when the interest rate is empty. | FR-02, FR-04 |
| TS-17 | Verify that the application rejects negative interest rates. | FR-02, FR-04 |
| TS-18 | Verify that the application accepts interest rates with up to two decimal places. | FR-02 |
| TS-19 | Verify that the application rejects interest rates with more than two decimal places. | FR-02, FR-04 |
| TS-20 | Verify that the application rejects alphabetic and invalid special characters in the interest rate. | FR-02, FR-04 |

#### 1.3 Loan Tenure Validation

| Scenario ID | Test Scenario | Requirement ID |
|---|---|---|
| TS-21 | Verify that the user can select tenure in years or months. | FR-03 |
| TS-22 | Verify that the application accepts the minimum tenure of 1 year. | FR-03 |
| TS-23 | Verify that the application accepts the maximum tenure of 30 years. | FR-03 |
| TS-24 | Verify that the application accepts the minimum tenure of 1 month. | FR-03 |
| TS-25 | Verify that the application accepts the maximum tenure of 360 months. | FR-03 |
| TS-26 | Verify that the application rejects tenure values below the minimum allowed limit. | FR-03, FR-04 |
| TS-27 | Verify that the application rejects tenure values above the maximum allowed limit. | FR-03, FR-04 |
| TS-28 | Verify that the application rejects empty tenure values. | FR-03, FR-04 |
| TS-29 | Verify that the application rejects negative tenure values. | FR-03, FR-04 |
| TS-30 | Verify that the application rejects decimal and non-numeric tenure values. | FR-03, FR-04 |

#### 1.4 EMI Calculation

| Scenario ID | Test Scenario | Requirement ID |
|---|---|---|
| TS-31 | Verify that EMI is calculated correctly using the reducing-balance formula. | FR-05 |
| TS-32 | Verify that EMI is calculated correctly for a standard loan amount, interest rate and tenure. | FR-05 |
| TS-33 | Verify that EMI is calculated correctly when the interest rate is 0%. | FR-05 |
| TS-34 | Verify that EMI is calculated correctly for the minimum allowed loan amount. | FR-05 |
| TS-35 | Verify that EMI is calculated correctly for the maximum allowed loan amount. | FR-05 |
| TS-36 | Verify that EMI is calculated correctly for the minimum and maximum tenure. | FR-05 |
| TS-37 | Verify that EMI increases when the interest rate increases, keeping other inputs constant. | FR-05 |
| TS-38 | Verify that EMI decreases when the tenure increases, keeping other inputs constant. | FR-05 |
| TS-39 | Verify that the calculated EMI does not display NaN, Infinity or negative values. | FR-05, FR-07 |

#### 1.5 Total Interest and Total Payment Calculation

| Scenario ID | Test Scenario | Requirement ID |
|---|---|---|
| TS-40 | Verify that total interest is calculated correctly. | FR-06 |
| TS-41 | Verify that total payment is calculated as loan amount plus total interest. | FR-06 |
| TS-42 | Verify that total interest is zero when the interest rate is 0%. | FR-06 |
| TS-43 | Verify that total interest increases when the interest rate increases, keeping other inputs constant. | FR-06 |
| TS-44 | Verify that total interest is displayed with two decimal places. | FR-06, A-05 |

#### 1.6 Result Display and Reset Functionality

| Scenario ID | Test Scenario | Requirement ID |
|---|---|---|
| TS-45 | Verify that results are displayed only when all three inputs are valid. | FR-07 |
| TS-46 | Verify that results are not displayed when any input is empty. | FR-07 |
| TS-47 | Verify that results are hidden or cleared when an input becomes invalid. | FR-07 |
| TS-48 | Verify that the application does not display invalid calculation results. | FR-07 |
| TS-49 | Verify that the Reset button clears all input fields. | FR-08 |
| TS-50 | Verify that the Reset button clears all validation error messages. | FR-08 |
| TS-51 | Verify that the Reset button clears previously calculated results. | FR-08 |
| TS-52 | Verify that the calculator can be used again after resetting. | FR-08 |

#### 1.7 Accuracy and Number Formatting

| Scenario ID | Test Scenario | Requirement ID |
|---|---|---|
| TS-53 | Verify that the calculated EMI matches an independent bank EMI calculator within ₹0.01. | NFR-01 |
| TS-54 | Verify that calculations use full precision before displaying rounded results. | NFR-01 |
| TS-55 | Verify that loan amounts are displayed using Indian number formatting. | NFR-04 |
| TS-56 | Verify that currency values are displayed with the ₹ symbol. | NFR-04 |
| TS-57 | Verify that EMI and total interest are displayed with two decimal places. | NFR-04, A-05 |

#### 1.8 Accessibility Testing

| Scenario ID | Test Scenario | Requirement ID |
|---|---|---|
| TS-58 | Verify that all input fields have properly associated labels. | NFR-02 |
| TS-59 | Verify that the application can be operated using only a keyboard. | NFR-02 |
| TS-60 | Verify that users can navigate through all controls using the Tab key. | NFR-02 |
| TS-61 | Verify that validation errors are announced to screen readers. | NFR-02 |
| TS-62 | Verify that input errors are clearly associated with their respective fields. | NFR-02 |

#### 1.9 Responsive and Compatibility Testing

| Scenario ID | Test Scenario | Requirement ID |
|---|---|---|
| TS-63 | Verify that the application layout is usable at a screen width of 360px. | NFR-03 |
| TS-64 | Verify that all input fields and buttons are accessible on mobile devices. | NFR-03 |
| TS-65 | Verify that the application layout works correctly on desktop screens. | NFR-03 |
| TS-66 | Verify that the application works correctly in Google Chrome. | NFR-03 |
| TS-67 | Verify that the application works correctly in Mozilla Firefox. | NFR-03 |
| TS-68 | Verify that the application works correctly in Microsoft Edge. | NFR-03 |

#### 1.10 Maintainability and Deliverable Verification

| Scenario ID | Test Scenario | Requirement ID |
|---|---|---|
| TS-69 | Verify that calculation logic is separated from the UI components. | NFR-05 |
| TS-70 | Verify that calculation and validation functions are covered by automated tests. | NFR-05 |
| TS-71 | Verify that the GitHub repository is publicly accessible. | NFR-06 |
| TS-72 | Verify that the repository contains a README file. | NFR-06 |
| TS-73 | Verify that the README includes project details and installation instructions. | NFR-06 |

### 2. Test Design Techniques

The following test design techniques are applied while identifying the test scenarios:

1. **Equivalence Partitioning:** Inputs are grouped into valid, invalid, empty and non-numeric categories.
2. **Boundary Value Analysis:** Minimum, maximum, just-below-minimum and just-above-maximum values are tested.
3. **Positive Testing:** Valid inputs are used to verify expected application behaviour.
4. **Negative Testing:** Invalid inputs are used to verify error handling and validation.
5. **Decision-Based Testing:** Different combinations of valid and invalid inputs are tested to verify result visibility.
6. **Error Guessing:** Unusual values such as 1e5, multiple decimal points, spaces and special characters are tested.
7. **Oracle Testing:** EMI calculations are compared against independent EMI calculators.

### . Test Scenario Summary

| Category | Number of Scenarios |
|---|---:|
| Loan Amount Validation | 10 |
| Interest Rate Validation | 10 |
| Loan Tenure Validation | 10 |
| EMI Calculation | 9 |
| Total Interest and Payment | 5 |
| Result Display and Reset | 8 |
| Accuracy and Number Formatting | 5 |
| Accessibility | 5 |
| Responsive and Compatibility | 6 |
| Maintainability and Deliverables | 5 |
| **Total** | **73** |

### 5. Conclusion

A total of 73 test scenarios have been identified based on the functional and non-functional requirements of the Loan EMI Calculator.

These scenarios cover input validation, EMI calculation, total interest calculation, result visibility, reset functionality, accessibility, responsiveness and application deliverables.

Detailed test cases, including test steps, test data and expected results, are documented in [04-TEST_CASES-EMI-Calculator.xlsx](04-TEST_CASES-EMI-Calculator.xlsx).

---

**End of Test Scenarios**