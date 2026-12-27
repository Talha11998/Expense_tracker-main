import { useEffect, useState } from "react";
import axios from "axios";
import "./Premium.css";

import {
  BarChart,
  XAxis,
  YAxis,
  Bar,
  Tooltip,
  CartesianGrid,
  LabelList,
  ResponsiveContainer,
} from "recharts";

function Leaderboard() {
  const [users, setUsers] = useState([]);
  const [data, setData] = useState([]);
  const [income, setIncome] = useState("");
  const [loading, setLoading] = useState(false);
  const [reportLoading, setReportLoading] = useState("");
  const [message, setMessage] = useState("");

  const token = localStorage.getItem("token");

  // FORMAT CURRENCY
  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(Number(amount) || 0);

  // FETCH LEADERBOARD
  const fetchLeaderboard = async () => {
    try {
      setLoading(true);

      const res = await axios.get(
        "http://localhost:3000/premium/showleaderboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUsers(res.data);
    } catch (err) {
      console.log(err);
      setMessage("Unable to load leaderboard.");
    } finally {
      setLoading(false);
    }
  };

  // FETCH MONTHLY EXPENSE DATA
  const fetchMonthlydata = async () => {
    try {
      const res = await axios.get(
        "http://localhost:3000/premium/fetchMonthlydata",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const today = new Date();
      const year = today.getFullYear();
      const month = today.getMonth();
      const daysInMonth = new Date(year, month + 1, 0).getDate();

      const formattedData = [];

      for (let day = 1; day <= daysInMonth; day++) {
        const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

        const expense = res.data.find(
          (item) => item.date === date
        );

        formattedData.push({
          date: day,
          value: Number(expense?.totalExpense || 0),
        });
      }

      setData(formattedData);
    } catch (err) {
      console.log(err);
      setMessage("Unable to load monthly analytics.");
    }
  };

  useEffect(() => {
    fetchLeaderboard();
    fetchMonthlydata();
  }, []);

  // SAVE MONTHLY INCOME
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:3000/premium/addIncome",
        {
          income: Number(income),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Income added successfully!");
      setIncome("");
    } catch (err) {
      console.log(err);
      alert("Failed to save income");
    }
  };

  // DOWNLOAD REPORT
  const downloadReport = async (type) => {
    try {
      setReportLoading(type);

      let url = "";

      if (type === "daily") {
        url = "http://localhost:3000/reportdaily";
      } else if (type === "monthly") {
        url = "http://localhost:3000/reportmonthly";
      } else if (type === "yearly") {
        url = "http://localhost:3000/reportyearly";
      }

      const response = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const file = new Blob(
        [JSON.stringify(response.data, null, 2)],
        { type: "application/json" }
      );

      const fileURL = URL.createObjectURL(file);
      const a = document.createElement("a");

      a.href = fileURL;
      a.download = `${type}-report.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();

      URL.revokeObjectURL(fileURL);
    } catch (err) {
      console.log(err);
      alert("Failed to download report");
    } finally {
      setReportLoading("");
    }
  };

  // LEADERBOARD TOTAL
  const totalLeaderboardExpense = users.reduce(
    (total, user) =>
      total + Number(user.totalExpenses || 0),
    0
  );

  // CURRENT MONTH EXPENSE
  const monthlyTotal = data.reduce(
    (total, item) => total + item.value,
    0
  );

  const highestExpense = Math.max(
    ...data.map((item) => item.value),
    0
  );

  return (
    <div className="premium-dashboard">

      {/* SIDEBAR */}
      <aside className="premium-sidebar">

        <div className="premium-brand">
          <div className="premium-brand-icon">◈</div>
          <h2>
            Expense<span>Tracker</span>
          </h2>
        </div>

        <p className="premium-menu-label">PREMIUM MENU</p>

        <nav className="premium-nav">
          <a href="#leaderboard" className="premium-nav-link active">
            <span>🏆</span> Leaderboard
          </a>

          <a href="#analytics" className="premium-nav-link">
            <span>📊</span> Analytics
          </a>

          <a href="#reports" className="premium-nav-link">
            <span>📁</span> Reports
          </a>

          <a href="#income" className="premium-nav-link">
            <span>💰</span> Income
          </a>
        </nav>

        <div className="premium-sidebar-card">
          <span>✦</span>
          <h3>Premium Member</h3>
          <p>You have access to advanced financial tools.</p>
        </div>

        <button
          className="premium-back-button"
          onClick={() => window.location.href = "/expensetracker"}
        >
          ← Back to Dashboard
        </button>

      </aside>

      {/* MAIN CONTENT */}
      <main className="premium-main">

        {/* HEADER */}
        <header className="premium-header">
          <div>
            <p className="premium-eyebrow">FINANCIAL MANAGEMENT</p>
            <h1>Premium Dashboard</h1>
            <p className="premium-header-subtitle">
              Insights, reports and financial performance.
            </p>
          </div>

          <div className="premium-status">
            <span>✦</span> Premium Active
          </div>
        </header>

        {message && (
          <div className="premium-message">
            {message}
          </div>
        )}

        {/* WELCOME BANNER */}
        <section className="premium-welcome">
          <div>
            <span className="premium-welcome-tag">
              EXCLUSIVE PREMIUM FEATURES
            </span>

            <h2>Your financial journey, upgraded.</h2>

            <p>
              Analyze your spending, compare expenses
              and make smarter financial decisions.
            </p>
          </div>

          <div className="premium-welcome-icon">✦</div>
        </section>

        {/* STATISTICS */}
        <section className="premium-stats">

          <div className="premium-stat-card">
            <div className="premium-stat-icon purple-icon">🏆</div>
            <div>
              <p>Leaderboard Users</p>
              <h2>{users.length}</h2>
              <span>Registered participants</span>
            </div>
          </div>

          <div className="premium-stat-card">
            <div className="premium-stat-icon green-icon">₹</div>
            <div>
              <p>Leaderboard Expenses</p>
              <h2>{formatAmount(totalLeaderboardExpense)}</h2>
              <span>Combined displayed expenses</span>
            </div>
          </div>

          <div className="premium-stat-card">
            <div className="premium-stat-icon blue-icon">📈</div>
            <div>
              <p>Monthly Expenses</p>
              <h2>{formatAmount(monthlyTotal)}</h2>
              <span>Current month</span>
            </div>
          </div>

          <div className="premium-stat-card">
            <div className="premium-stat-icon orange-icon">⚡</div>
            <div>
              <p>Highest Daily Expense</p>
              <h2>{formatAmount(highestExpense)}</h2>
              <span>Current month</span>
            </div>
          </div>

        </section>

        {/* LEADERBOARD */}
        <section className="premium-panel" id="leaderboard">

          <div className="premium-panel-heading">
            <div>
              <h2>🏆 Expense Leaderboard</h2>
              <p>Compare spending across users.</p>
            </div>

            <span className="premium-panel-badge">
              TOP PERFORMERS
            </span>
          </div>

          <div className="premium-table-wrapper">
            <table className="premium-table">

              <thead>
                <tr>
                  <th>RANK</th>
                  <th>USER NAME</th>
                  <th>EMAIL ADDRESS</th>
                  <th>TOTAL EXPENSE</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4" className="premium-empty">
                      Loading leaderboard...
                    </td>
                  </tr>
                ) : users.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="premium-empty">
                      No leaderboard data available.
                    </td>
                  </tr>
                ) : (
                  users.map((user, index) => (
                    <tr key={user.id || index}>
                      <td>
                        <span className={`rank-badge rank-${index + 1}`}>
                          {index === 0 ? "🥇" :
                           index === 1 ? "🥈" :
                           index === 2 ? "🥉" : index + 1}
                        </span>
                      </td>

                      <td>
                        <strong>{user.name}</strong>
                      </td>

                      <td>{user.email}</td>

                      <td className="premium-amount">
                        {formatAmount(user.totalExpenses)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>

            </table>
          </div>

        </section>

        {/* MONTHLY ANALYTICS */}
        <section className="premium-panel" id="analytics">

          <div className="premium-panel-heading">
            <div>
              <h2>Monthly Expense Analytics</h2>
              <p>
                Daily spending overview for{" "}
                {new Date().toLocaleString("en-IN", {
                  month: "long",
                  year: "numeric",
                })}
              </p>
            </div>

            <span className="analytics-label">
              DAILY ANALYSIS
            </span>
          </div>

          <div className="premium-chart-container">
            <ResponsiveContainer width="100%" height={350}>
              <BarChart
                data={data}
                margin={{
                  top: 25,
                  right: 15,
                  left: 5,
                  bottom: 5,
                }}
              >
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e9edf3"
                />

                <XAxis
                  dataKey="date"
                  tick={{ fill: "#8794a8", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  label={{
                    value: "Day of Month",
                    position: "insideBottom",
                    offset: -2,
                    fill: "#8794a8",
                    fontSize: 11,
                  }}
                />

                <YAxis
                  tick={{ fill: "#8794a8", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(value) => `₹${value}`}
                />

                <Tooltip
                  formatter={(value) => [
                    formatAmount(value),
                    "Expense",
                  ]}
                  labelFormatter={(label) => `Day ${label}`}
                  contentStyle={{
                    borderRadius: "10px",
                    border: "1px solid #edf0f5",
                  }}
                />

                <Bar
                  dataKey="value"
                  fill="#119b78"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={28}
                >
                  <LabelList
                    dataKey="value"
                    position="top"
                    formatter={(value) =>
                      value > 0 ? `₹${value}` : ""
                    }
                    style={{
                      fontSize: 9,
                      fill: "#53647c",
                    }}
                  />
                </Bar>

              </BarChart>
            </ResponsiveContainer>
          </div>

        </section>

        {/* REPORTS */}
        <section className="premium-panel" id="reports">

          <div className="premium-panel-heading">
            <div>
              <h2>Download Financial Reports</h2>
              <p>Export your expense records whenever needed.</p>
            </div>

            <span className="report-icon">📁</span>
          </div>

          <div className="report-grid">

            <div className="report-card">
              <div className="report-card-icon daily-icon">📅</div>
              <h3>Daily Report</h3>
              <p>Review your daily expense records.</p>

              <button
                onClick={() => downloadReport("daily")}
                disabled={!!reportLoading}
              >
                {reportLoading === "daily"
                  ? "Downloading..."
                  : "Download Report ↓"}
              </button>
            </div>

            <div className="report-card">
              <div className="report-card-icon monthly-icon">📊</div>
              <h3>Monthly Report</h3>
              <p>Analyze your monthly spending.</p>

              <button
                onClick={() => downloadReport("monthly")}
                disabled={!!reportLoading}
              >
                {reportLoading === "monthly"
                  ? "Downloading..."
                  : "Download Report ↓"}
              </button>
            </div>

            <div className="report-card">
              <div className="report-card-icon yearly-icon">📈</div>
              <h3>Yearly Report</h3>
              <p>Understand your annual financial trends.</p>

              <button
                onClick={() => downloadReport("yearly")}
                disabled={!!reportLoading}
              >
                {reportLoading === "yearly"
                  ? "Downloading..."
                  : "Download Report ↓"}
              </button>
            </div>

          </div>

        </section>

        {/* INCOME MANAGEMENT */}
        <section className="premium-panel income-panel" id="income">

          <div className="premium-panel-heading">
            <div>
              <h2>Monthly Income Management</h2>
              <p>Record your net monthly income.</p>
            </div>

            <span className="income-heading-icon">₹</span>
          </div>

          <form onSubmit={handleSubmit} className="premium-income-form">

            <div className="income-input-group">
              <label>Net Monthly Income (₹)</label>

              <input
                type="number"
                placeholder="Enter your monthly income"
                value={income}
                onChange={(e) => setIncome(e.target.value)}
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <button type="submit">
              Save Income →
            </button>

          </form>

        </section>

        <footer className="premium-footer">
          © 2026 ExpenseTracker. Premium Financial Management.
        </footer>

      </main>
    </div>
  );
}

export default Leaderboard;
