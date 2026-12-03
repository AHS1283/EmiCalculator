// EMI = P * r * (1 + r)^n / ((1 + r)^n - 1)
// P = loan amount, r = monthly interest rate, n = number of months
export function calculateEmi(amount, annualRate, months) {
  const r = annualRate / 12 / 100;

  let emi;
  if (r === 0) {
    emi = amount / months;
  } else {
    const factor = Math.pow(1 + r, months);
    emi = (amount * r * factor) / (factor - 1);
  }

  const totalPayment = emi * months;
  const totalInterest = totalPayment - amount;

  return { emi, totalInterest, totalPayment };
}

export function validate({ amount, rate, tenure }) {
  const errors = {};

  if (amount === "" || Number(amount) <= 0) {
    errors.amount = "Enter a loan amount greater than 0.";
  } else if (Number(amount) > 100000000) {
    errors.amount = "Loan amount cannot be more than 10,00,00,000.";
  }

  if (rate === "") {
    errors.rate = "Enter an interest rate.";
  } else if (Number(rate) < 0 || Number(rate) > 50) {
    errors.rate = "Interest rate must be between 0 and 50.";
  }

  if (tenure === "") {
    errors.tenure = "Enter the tenure in months.";
  } else if (!Number.isInteger(Number(tenure))) {
    errors.tenure = "Tenure must be a whole number of months.";
  } else if (Number(tenure) < 1 || Number(tenure) > 480) {
    errors.tenure = "Tenure must be between 1 and 480 months.";
  }

  return errors;
}
