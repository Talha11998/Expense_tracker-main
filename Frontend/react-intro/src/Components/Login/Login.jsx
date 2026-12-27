import { useState } from "react";
import axios from "axios";
import "./Login.css";

const Login = () => {
  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [forgotEmail, setForgotEmail] = useState("");
  const [showForgotForm, setShowForgotForm] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const login = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/user/login",
        loginData
      );

      alert(response.data.message);

      localStorage.setItem("token", response.data.token);

      window.location.href = "/expensetracker";
    } catch (err) {
      setMessage(
        err.response?.data?.message || "Login failed"
      );
    }
  };

  const forgotPassword = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/password/forgotpassword",
        { email: forgotEmail }
      );

      if (response.status === 202) {
        setMessage("Mail Successfully Sent");
      }
    } catch (err) {
      console.log(err);
      setMessage("Something went wrong");
    }
  };

  return (
    <div className="login-page">

      {/* Left Hero Section */}
      <div className="login-hero">
        <div className="hero-overlay">
          <div className="brand">
            <span className="brand-icon">◈</span>
            <span>Expense<span>Tracker</span></span>
          </div>

          <div className="hero-content">
            <h1>
              Take Control
              <br />
              of Your <span>Finances.</span>
            </h1>

            <p>
              Track your expenses, manage your budget
              and build a financially secure future.
            </p>

            <div className="hero-features">
              <div>📊 &nbsp; Monitor Spending</div>
              <div>💰 &nbsp; Manage Your Budget</div>
              <div>🎯 &nbsp; Achieve Financial Goals</div>
            </div>
          </div>

          <div className="hero-footer">
            Smart Money Management Starts Here.
          </div>
        </div>
      </div>

      {/* Right Login Section */}
      <div className="login-section">
        <div className="login-card">

          <div className="login-logo">◈</div>

          <h2>
            {showForgotForm ? "Reset Password" : "Welcome Back"}
          </h2>

          <p className="login-subtitle">
            {showForgotForm
              ? "Enter your registered email address."
              : "Login to access your expense dashboard."}
          </p>

          {message && (
            <div className="login-message">
              {message}
            </div>
          )}

          {!showForgotForm ? (
            <>
              <form onSubmit={login}>

                <div className="input-group">
                  <label>Email Address</label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={loginData.email}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="input-group">
                  <label>Password</label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={loginData.password}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="forgot-row">
                  <button
                    type="button"
                    onClick={() => {
                      setMessage("");
                      setShowForgotForm(true);
                    }}
                  >
                    Forgot Password?
                  </button>
                </div>

                <button type="submit" className="login-btn">
                  Login to Dashboard →
                </button>

              </form>

              <div className="signup-text">
                Don't have an account?
                <a href="/signup"> Create Account</a>
              </div>
            </>
          ) : (
            <form onSubmit={forgotPassword}>

              <div className="input-group">
                <label>Email Address</label>
                <input
                  type="email"
                  placeholder="Enter registered email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="login-btn">
                Send Reset Email →
              </button>

              <button
                type="button"
                className="back-login"
                onClick={() => {
                  setShowForgotForm(false);
                  setMessage("");
                }}
              >
                ← Back to Login
              </button>

            </form>
          )}

          <div className="security-text">
            🔒 Secure & Private Financial Management
          </div>

        </div>
      </div>

    </div>
  );
};

export default Login;
