import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      await axios.post(
        "http://localhost:3000/user/signup",
        formData
      );

      alert("Signup successful!");
      navigate("/login");

    } catch (err) {
      console.log(err);

      setMessage(
        err.response?.data?.message || "Signup failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">

      {/* Left Hero Section */}
      <div className="signup-hero">
        <div className="signup-hero-overlay">

          <div className="signup-brand">
            <span className="signup-brand-icon">◈</span>
            <span>
              Expense<span>Tracker</span>
            </span>
          </div>

          <div className="signup-hero-content">
            <h1>
              Start Your
              <br />
              Financial <span>Journey.</span>
            </h1>

            <p>
              Take charge of your money, understand your
              spending habits and create a better financial future.
            </p>

            <div className="signup-features">
              <div>
                <span>📊</span>
                <div>
                  <h4>Track Every Expense</h4>
                  <p>Know exactly where your money goes.</p>
                </div>
              </div>

              <div>
                <span>💰</span>
                <div>
                  <h4>Manage Your Budget</h4>
                  <p>Stay within your financial limits.</p>
                </div>
              </div>

              <div>
                <span>🎯</span>
                <div>
                  <h4>Reach Your Goals</h4>
                  <p>Build better saving habits.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="signup-footer">
            Your Money. Your Goals. Your Future.
          </div>

        </div>
      </div>

      {/* Right Signup Section */}
      <div className="signup-section">

        <div className="signup-card">

          <div className="signup-logo">◈</div>

          <h2>Create Account</h2>

          <p className="signup-subtitle">
            Join us and start managing your finances smarter.
          </p>

          {message && (
            <div className="signup-message">
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit}>

            <div className="signup-input-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-input-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="signup-input-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
                minLength={6}
              />
            </div>

            <button
              type="submit"
              className="signup-submit-btn"
              disabled={loading}
            >
              {loading ? "Creating Account..." : "Create Account →"}
            </button>

          </form>

          <div className="signup-login-text">
            Already have an account?
            <Link to="/login"> Login Now</Link>
          </div>

          <div className="signup-security">
            🔒 Your financial journey starts securely.
          </div>

        </div>

      </div>

    </div>
  );
}

export default Signup;
