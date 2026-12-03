# Loan EMI Calculator

A simple loan EMI calculator built with React and Vite.

Enter the loan amount, yearly interest rate and tenure in months, then click Calculate to see the monthly EMI, total interest, total payment and a donut chart showing how much of the payment is principal and how much is interest.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Run tests

```bash
npm test
```

## Formula

```
EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
```

- P = loan amount
- r = monthly interest rate (yearly rate / 12 / 100)
- n = tenure in months

If the interest rate is 0, EMI = P / n.
Total payment = EMI * n, and total interest = total payment - P.

## Validation

- Loan amount: greater than 0, up to 10,00,00,000
- Interest rate: 0 to 50
- Tenure: whole number from 1 to 480 months

## Folder structure

```
src/
  components/   EmiCalculator (+ CSS) and DonutChart
  utils/        emi.js (EMI formula and validation)
  main.jsx
tests/          unit tests
```
