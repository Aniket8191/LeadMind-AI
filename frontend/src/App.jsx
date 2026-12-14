import { useState } from "react";
import "./App.css";

const initialCustomer = {
  age: 28,
  job: "technician",
  marital: "single",
  education: "university.degree",
  default: "no",
  housing: "no",
  loan: "no",
  contact: "cellular",
  month: "may",
  day_of_week: "mon",
  campaign: 1,
  pdays: -1,
  previous: 0,
  poutcome: "nonexistent",
  "emp.var.rate": -1.8,
  "cons.price.idx": 92.893,
  "cons.conf.idx": -46.2,
  euribor3m: 1.299,
  "nr.employed": 5099.1,
  previously_contacted: 0
};

const options = {
  job: [
    "admin.", "blue-collar", "entrepreneur",
    "housemaid", "management", "retired",
    "self-employed", "services", "student",
    "technician", "unemployed", "unknown"
  ],
  marital: [
    "single", "married", "divorced", "unknown"
  ],
  education: [
    "basic.4y", "basic.6y", "basic.9y",
    "high.school", "illiterate",
    "professional.course", "university.degree",
    "unknown"
  ],
  default: ["yes", "no", "unknown"],
  housing: ["yes", "no", "unknown"],
  loan: ["yes", "no", "unknown"],
  contact: ["cellular", "telephone"],
  month: [
    "mar", "apr", "may", "jun", "jul",
    "aug", "sep", "oct", "nov", "dec"
  ],
  day_of_week: ["mon", "tue", "wed", "thu", "fri"],
  poutcome: ["success", "failure", "nonexistent"]
};

function App() {
  const [customer, setCustomer] = useState(initialCustomer);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(key, value) {
    setCustomer((prev) => ({
      ...prev,
      [key]:
        typeof initialCustomer[key] === "number" && value !== ""
          ? Number(value)
          : value
    }));

    setResult(null);
    setError("");
  }

  async function predictConversion(e) {
    e.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);

    try {
      const response = await fetch(
        "http://127.0.0.1:8000/predict",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(customer)
        }
      );

      if (!response.ok) {
        throw new Error("Prediction failed. Check customer details.");
      }

      const data = await response.json();
      setResult(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dashboard">
      <h1>LeadMind AI</h1>
      <p>Intelligent Lead Scoring & Conversion Prediction</p>

      <h2>Customer Information</h2>

      <form onSubmit={predictConversion}>
        <div className="customer-form">
          {Object.keys(customer).map((key) => (
            <div key={key}>
              <label htmlFor={key}>{key}</label>

              {options[key] ? (
                <select
                  id={key}
                  value={customer[key]}
                  disabled={loading}
                  onChange={(e) =>
                    handleChange(key, e.target.value)
                  }
                  style={{
                    width: "100%",
                    padding: "13px",
                    background: "#0b1120",
                    color: "#f8fafc",
                    border: "1px solid #334155",
                    borderRadius: "8px",
                    fontSize: "14px"
                  }}
                >
                  {options[key].map((value) => (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  id={key}
                  type="number"
                  step="any"
                  required
                  disabled={loading}
                  value={customer[key]}
                  onChange={(e) =>
                    handleChange(key, e.target.value)
                  }
                />
              )}
            </div>
          ))}
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Predicting..." : "Predict Conversion"}
        </button>
      </form>

      {error && <p style={{ color: "#ef4444" }}>{error}</p>}

      {result && (
        <div className="prediction-result">
          <h2>Prediction Result</h2>

          <h3>
            Conversion Score: {result.conversion_score}%
          </h3>

          <p>
            Priority:{" "}
            <strong style={{
              color: result.priority === "High"
                ? "#22c55e"
                : "#f87171"
            }}>
              {result.priority}
            </strong>
          </p>

          <h3>AI Explanation</h3>

          {result.explanation?.map((item) => (
            <p key={item.feature}>
              {item.feature}:{" "}
              <span style={{
                color: item.impact > 0
                  ? "#22c55e"
                  : "#f87171"
              }}>
                {item.impact.toFixed(3)}
              </span>
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;