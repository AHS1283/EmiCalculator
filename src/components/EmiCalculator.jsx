import { useState } from "react";
import DonutChart from "./DonutChart";
import { calculateEmi, validate } from "../utils/emi";
import "./EmiCalculator.css";

const money = (value) =>
  value.toLocaleString("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 });

export default function EmiCalculator() {
  const [values, setValues] = useState({ amount: "", rate: "", tenure: "" });
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate(values);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setResult(null);
      return;
    }

    const amount = Number(values.amount);
    const calculated = calculateEmi(amount, Number(values.rate), Number(values.tenure));
    setResult({ ...calculated, amount });
  };

  const handleReset = () => {
    setValues({ amount: "", rate: "", tenure: "" });
    setErrors({});
    setResult(null);
  };

  return (
    <div className="emi">
      <div className="emi-form-side">
        <h1>Loan EMI Calculator</h1>
        <p className="emi-intro">Enter your loan details to see the monthly EMI.</p>

        <form onSubmit={handleSubmit} noValidate>
          <div className="emi-row">
            <label htmlFor="amount">Loan amount</label>
            <div className={`emi-input ${errors.amount ? "has-error" : ""}`}>
              <span className="emi-affix">₹</span>
              <input
                id="amount" name="amount" type="number" min="0"
                value={values.amount} onChange={handleChange} placeholder="500000"
              />
            </div>
            {errors.amount && <span className="emi-error">{errors.amount}</span>}
          </div>

          <div className="emi-row">
            <label htmlFor="rate">Interest rate</label>
            <div className={`emi-input ${errors.rate ? "has-error" : ""}`}>
              <input
                id="rate" name="rate" type="number" min="0" step="any"
                value={values.rate} onChange={handleChange} placeholder="8.5"
              />
              <span className="emi-affix">% per year</span>
            </div>
            {errors.rate && <span className="emi-error">{errors.rate}</span>}
          </div>

          <div className="emi-row">
            <label htmlFor="tenure">Tenure</label>
            <div className={`emi-input ${errors.tenure ? "has-error" : ""}`}>
              <input
                id="tenure" name="tenure" type="number" min="1"
                value={values.tenure} onChange={handleChange} placeholder="60"
              />
              <span className="emi-affix">months</span>
            </div>
            {errors.tenure && <span className="emi-error">{errors.tenure}</span>}
          </div>

          <div className="emi-buttons">
            <button type="submit" className="primary">Calculate</button>
            <button type="button" className="secondary" onClick={handleReset}>Reset</button>
          </div>
        </form>
      </div>

      <div className="emi-result-side" aria-live="polite">
        {result ? (
          <div className="emi-result-content">
            <p className="emi-result-label">Monthly EMI</p>
            <p className="emi-result-emi">{money(result.emi)}</p>

            <DonutChart principal={result.amount} interest={result.totalInterest} />

            <ul className="emi-breakdown">
              <li>
                <span><i className="dot principal" />Principal amount</span>
                <b>{money(result.amount)}</b>
              </li>
              <li>
                <span><i className="dot interest" />Total interest</span>
                <b>{money(result.totalInterest)}</b>
              </li>
              <li className="total">
                <span>Total payment</span>
                <b>{money(result.totalPayment)}</b>
              </li>
            </ul>
          </div>
        ) : (
          <p className="emi-placeholder">Your EMI and the breakdown chart will appear here after you calculate.</p>
        )}
      </div>
    </div>
  );
}
