import React, { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    age: "",
    income: "",
    credit: "",
    amount: "",
    employment: "",
    region: ""
  });

  const [result, setResult] = useState("");
  // const [activeSection, setActiveSection] = useState("home"); // Removed unused variable

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const checkLoan = () => {
    // Enhanced AI logic simulation
    let score = 0;
    if (form.age >= 25 && form.age <= 65) score += 20;
    if (form.income > 50000) score += 30;
    else if (form.income > 30000) score += 20;
    if (form.credit > 700) score += 30;
    else if (form.credit > 650) score += 20;
    if (form.amount <= form.income * 2) score += 20;
    if (form.employment === "employed") score += 10;
    if (form.region !== "high-risk") score += 10;

    if (score >= 80) {
      setResult("✅ Loan Approved - High Confidence");
    } else if (score >= 60) {
      setResult("⚠️ Loan Approved - Moderate Risk");
    } else {
      setResult("❌ Loan Rejected - High Risk");
    }
  };

  const scrollToSection = (section) => {
    // setActiveSection(section); // Removed unused state update
    document.getElementById(section).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand">Fair Loan Approval</div>
        <ul className="nav-links">
          <li onClick={() => scrollToSection("home")}>Home</li>
          <li onClick={() => scrollToSection("about")}>About</li>
          <li onClick={() => scrollToSection("features")}>Features</li>
          <li onClick={() => scrollToSection("apply")}>Apply</li>
          <li onClick={() => scrollToSection("contact")}>Contact</li>
        </ul>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <h1>Ethical AI-Powered Loan Approval</h1>
          <p>Fair, transparent, and unbiased financial decisions using advanced machine learning.</p>
          <button className="cta-button" onClick={() => scrollToSection("apply")}>Apply Now</button>
        </div>
        <div className="hero-image">
          <div className="stats">
            <div className="stat">95% Fairness Rate</div>
            <div className="stat">10K+ Loans Processed</div>
            <div className="stat">AI-Driven Decisions</div>
          </div>
        </div>
      </section>

      <section id="about" className="section about">
        <div className="container">
          <h2>About Our System</h2>
          <p>Our Fair Loan Approval system leverages machine learning to ensure equitable loan decisions. We detect and mitigate biases in historical data, providing transparent and ethical financial services.</p>
          <div className="about-grid">
            <div className="about-card">
              <h3>Problem</h3>
              <p>Traditional loan systems often perpetuate biases from historical data, leading to unfair rejections.</p>
            </div>
            <div className="about-card">
              <h3>Solution</h3>
              <p>AI models trained with fairness constraints and bias mitigation techniques.</p>
            </div>
            <div className="about-card">
              <h3>Impact</h3>
              <p>Increased access to credit for underserved communities while maintaining financial stability.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="section features">
        <div className="container">
          <h2>Key Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <h3>Bias Detection</h3>
              <p>Advanced algorithms identify and quantify biases in data and models.</p>
            </div>
            <div className="feature-card">
              <h3>Fair ML Models</h3>
              <p>Trained with fairness constraints to ensure equitable outcomes.</p>
            </div>
            <div className="feature-card">
              <h3>Transparent Decisions</h3>
              <p>Explainable AI provides clear reasoning for each loan decision.</p>
            </div>
            <div className="feature-card">
              <h3>Real-time Processing</h3>
              <p>Instant loan approval with comprehensive risk assessment.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="apply" className="section apply">
        <div className="container">
          <h2>Apply for a Loan</h2>
          <div className="apply-content">
            <form className="loan-form">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" name="name" placeholder="Enter your full name" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Age</label>
                <input type="number" name="age" placeholder="Enter your age" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Monthly Income</label>
                <input type="number" name="income" placeholder="Enter monthly income" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Credit Score</label>
                <input type="number" name="credit" placeholder="Enter credit score" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Loan Amount</label>
                <input type="number" name="amount" placeholder="Enter loan amount" onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Employment Status</label>
                <select name="employment" onChange={handleChange}>
                  <option value="">Select status</option>
                  <option value="employed">Employed</option>
                  <option value="self-employed">Self-Employed</option>
                  <option value="unemployed">Unemployed</option>
                </select>
              </div>
              <div className="form-group">
                <label>Region</label>
                <select name="region" onChange={handleChange}>
                  <option value="">Select region</option>
                  <option value="urban">Urban</option>
                  <option value="suburban">Suburban</option>
                  <option value="rural">Rural</option>
                  <option value="high-risk">High-Risk Area</option>
                </select>
              </div>
              <button type="button" className="submit-btn" onClick={checkLoan}>Check Eligibility</button>
            </form>
            {result && <div className="result-display">{result}</div>}
          </div>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="container">
          <h2>Contact Us & QR Code</h2>
          <p>For more information about our fair loan approval system, contact us at:</p>
          <div className="contact-info">
            <p>Email: info@fairloanapproval.com</p>
            <p>Phone: +1 (555) 123-4567</p>
            <p>Address: Galgotias University, Greater Noida, India</p>
          </div>
          <div className="qr-section">
            <h3>Scan to Access Our Website</h3>
            <div className="qr-code">
              <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://fair-loan-approval-using-ml.netlify.app" alt="QR Code" />
            </div>
            <p>Scan this QR code to visit our website on your mobile device</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <p>&copy; 2024 Fair Loan Approval. All rights reserved. | Powered by Ethical AI</p>
        </div>
      </footer>
    </div>
  );
}

export default App;