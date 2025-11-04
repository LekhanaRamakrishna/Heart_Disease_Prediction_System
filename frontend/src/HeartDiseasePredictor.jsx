import React, { useState } from "react";

function HeartDiseasePredictor() {
  const [formData, setFormData] = useState({
    age: "",
    sex: "",
    cp: "",
    trestbps: "",
    chol: "",
    fbs: "",
    restecg: "",
    thalach: "",
    exang: "",
    oldpeak: "",
    slope: "",
    ca: "",
    thal: ""
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/api/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        alert("Failed to connect to backend. Check if Flask is running.");
        return;
      }

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
      alert("Error connecting to backend!");
    }
  };

  return (
    <div style={{ maxWidth: "600px", margin: "auto", textAlign: "center" }}>
      <h2>Heart Disease Prediction</h2>
      <form onSubmit={handleSubmit}>
        {Object.keys(formData).map((key) => (
          <div key={key} style={{ marginBottom: "10px" }}>
            <label>
              {key.toUpperCase()}:
              <input
                type="number"
                name={key}
                value={formData[key]}
                onChange={handleChange}
                style={{ marginLeft: "10px" }}
              />
            </label>
          </div>
        ))}
        <button type="submit">Predict</button>
      </form>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <h3>Prediction Result</h3>
          <p>
            {result.prediction === 1
              ? "⚠ Heart Disease Risk Detected"
              : "✅ No Heart Disease Risk"}
          </p>
          <p>Risk Probability: {(result.probability * 100).toFixed(2)}%</p>
        </div>
      )}
    </div>
  );
}

export default HeartDiseasePredictor;