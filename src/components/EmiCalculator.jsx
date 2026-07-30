import { useEffect, useState } from "react";
import { apiFetch } from "../api/config.js";

const TENURE_OPTIONS = [12, 24, 36, 48, 60];

export default function EmiCalculator({ price, currency }) {
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [tenureMonths, setTenureMonths] = useState(36);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    apiFetch("/api/finance/estimate", {
      method: "POST",
      body: JSON.stringify({ price, downPaymentPercent, tenureMonths }),
    }).then(async (res) => {
      if (!active) return;
      setResult(await res.json());
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [price, downPaymentPercent, tenureMonths]);

  return (
    <div className="emi-card">
      <span className="eyebrow">Estimate Your Installment</span>
      <h3 style={{ fontSize: "1.3rem", marginTop: 6 }}>EMI Calculator</h3>

      <div className="emi-field">
        <div className="emi-field-label">
          <span>Down Payment</span>
          <strong>{downPaymentPercent}%</strong>
        </div>
        <input
          type="range"
          min="0"
          max="50"
          step="5"
          value={downPaymentPercent}
          onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
        />
      </div>

      <div className="emi-field">
        <div className="emi-field-label">
          <span>Loan Tenure</span>
        </div>
        <div className="emi-tenure-options">
          {TENURE_OPTIONS.map((months) => (
            <button
              key={months}
              className={`tab ${tenureMonths === months ? "active" : ""}`}
              onClick={() => setTenureMonths(months)}
              type="button"
            >
              {months} mo
            </button>
          ))}
        </div>
      </div>

      <div className="emi-result">
        <div>
          <span>Monthly Installment</span>
          <b>
            {loading || !result
              ? "…"
              : `${currency} ${result.monthlyInstallment.toLocaleString("en-LK")}`}
          </b>
        </div>
        <div className="emi-result-row">
          <span>Down Payment</span>
          <span>{result ? `${currency} ${result.downPayment.toLocaleString("en-LK")}` : "—"}</span>
        </div>
        <div className="emi-result-row">
          <span>Loan Amount</span>
          <span>{result ? `${currency} ${result.loanAmount.toLocaleString("en-LK")}` : "—"}</span>
        </div>
        <div className="emi-result-row">
          <span>Total Payable</span>
          <span>{result ? `${currency} ${result.totalPayable.toLocaleString("en-LK")}` : "—"}</span>
        </div>
      </div>

      <p className="form-hint">
        Illustrative estimate only, calculated at a flat {result ? (result.annualRate * 100).toFixed(0) : "14"}%
        annual rate. Actual financing terms depend on your bank or leasing partner.
      </p>
    </div>
  );
}
