// import { useEffect, useState } from "react";
// import axios from "axios";
// import "./ExpenseTracker.css";
// import { useNavigate, Link } from "react-router-dom";

// function ExpenseTracker() {
//   const [expense, setExpense] = useState({
//     expenseamount: "",
//     description: "",
//     category: "food",
//     note: "",
//   });

//   const [expenses, setExpenses] = useState([]);
//   const [page, setPage] = useState(1);
//   const [limit, setLimit] = useState(5);
//   const [totalPages, setTotalPages] = useState(1);
//   const [isPremiumUser, setIsPremiumUser] = useState(false);
//   const token = localStorage.getItem("token");

//   // ----------------------------
//   // ADD EXPENSE
//   // ----------------------------
//   const addNewExpense = async (e) => {
//     e.preventDefault();

//     try {
//       await axios.post(
//         "https://expense-tracker-main-ovow.vercel.app//expense/addexpense",
//         expense,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       );

//       alert("Expense added successfully!");

//       setExpense({
//         expenseamount: "",
//         description: "",
//         category: "food",
//         note: "",
//       });

//       fetchExpenses(); // refresh list after adding
//     } catch (err) {
//       console.log(err);
//       alert("Failed to add expense");
//     }
//   };

//   //FETCH IS PREMIUMUSER STATUS
//   useEffect(() => {
//     const fetchPremiumStatus = async () => {
//       try {
//         const token = localStorage.getItem("token");
//         const response = await axios.get(
//           "https://expense-tracker-main-ovow.vercel.app//ispremium",
//           {
//             headers: {
//               Authorization: `Bearer ${token}`,
//             },
//           },
//         );
//         setIsPremiumUser(response.data.a);
//         console.log("isPremiumUser", isPremiumUser);
//       } catch (err) {
//         console.log(err);
//       }
//     };

//     fetchPremiumStatus();
//   }, []);
//   // ----------------------------
//   // FETCH PAGINATED EXPENSES
//   // ----------------------------
//   const fetchExpenses = async () => {
//     try {
//       const response = await axios.get(
//         `https://expense-tracker-main-ovow.vercel.app//expense/getexpense?page=${page}&limit=${limit}`,
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         },
//       );

//       setExpenses(response.data.expenses);
//       setTotalPages(response.data.lastPage);
//     } catch (err) {
//       console.log(err);
//     }
//   };

//   // ----------------------------
//   // USE EFFECT (AUTO LOAD DATA)
//   // ----------------------------
//   useEffect(() => {
//     fetchExpenses();
//   }, [page, limit]);
//   // PREMIUM BUYING HANDLER
//   const navigate = useNavigate();
//   const buyPremiumHandler = () => {
//     navigate("/CashfreePayment");
//   };
//   // ----------------------------
//   // INPUT CHANGE
//   // ----------------------------
//   const handleChange = (e) => {
//     setExpense({
//       ...expense,
//       [e.target.name]: e.target.value,
//     });
//   };

//   const handleLogout = () => {
//     navigate("/login");
//     localStorage.removeItem("token");
//   };
//   return (
//     <div className="expense-wrapper">
//       <div className="expense-card">
//         <h1>Expense Tracker</h1>
//         {isPremiumUser && (<Link to="/premium" className="payment-link">
//           Go To Premium Page
//         </Link>)}
//         <div className="navbar">
//           <button onClick={handleLogout} className="logout">
//             Logout
//           </button>
//         </div>
//         {/* ---------------- FORM ---------------- */}
//         <form onSubmit={addNewExpense} className="expense-form">
//           <input
//             type="number"
//             name="expenseamount"
//             placeholder="Expense Amount"
//             value={expense.expenseamount}
//             onChange={handleChange}
//             required
//           />

//           <input
//             type="text"
//             name="description"
//             placeholder="Description"
//             value={expense.description}
//             onChange={handleChange}
//             required
//           />

//           <select
//             name="category"
//             value={expense.category}
//             onChange={handleChange}
//           >
//             <option value="fuel">Fuel</option>
//             <option value="food">Food</option>
//             <option value="electricity">Electricity</option>
//             <option value="movie">Movie</option>
//           </select>

//           <input
//             type="text"
//             name="note"
//             placeholder="Note (optional)"
//             value={expense.note}
//             onChange={handleChange}
//           />

//           <button type="submit">Add Expense</button>
//         </form>
//         {/* ---------------- LIMIT SELECT ---------------- */}
//         <div className="info-box">
//           <p>Premium Status: {isPremiumUser ? "Active" : "Not Active"}</p>

//           <label>Items per page:</label>
//           <select
//             value={limit}
//             onChange={(e) => {
//               setLimit(Number(e.target.value));
//               setPage(1);
//             }}
//           >
//             <option value="2">2</option>
//             <option value="5">5</option>
//             <option value="10">10</option>
//           </select>
//         </div>
//         {/* ---------------- EXPENSE LIST ---------------- */}
//         <div className="sections">
//           <div>
//             <h3>Expenses</h3>

//             <ul>
//               {expenses.map((exp, index) => (
//                 <li key={index}>
//                   💰 {exp.expenseamount} - {exp.description} ({exp.category})
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </div>
//         <div className="pagination">
//           {Array.from({ length: totalPages }, (_, i) => (
//             <button
//               key={i}
//               onClick={() => setPage(i + 1)}
//               className={page === i + 1 ? "active-page" : "page-button"}
//             >
//               {i + 1}
//             </button>
//           ))}
//         </div>
//         {!isPremiumUser && (
//           <button className="btn" onClick={buyPremiumHandler}>Buy Premium</button>
//         )}{" "}
//       </div>
//     </div>
//   );
// }

// export default ExpenseTracker;

import { useEffect, useState } from "react";
import axios from "axios";
import "./ExpenseTracker.css";
import { useNavigate, Link } from "react-router-dom";

function ExpenseTracker() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [expense, setExpense] = useState({
    expenseamount: "",
    description: "",
    category: "food",
    note: "",
  });

  const [expenses, setExpenses] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(5);
  const [totalPages, setTotalPages] = useState(1);
  const [isPremiumUser, setIsPremiumUser] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  // FETCH EXPENSES
  const fetchExpenses = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        `https://expense-tracker-main-ovow.vercel.app//expense/getexpense?page=${page}&limit=${limit}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setExpenses(response.data.expenses || []);
      setTotalPages(response.data.lastPage || 1);
    } catch (err) {
      console.log(err);
      setError("Unable to load expenses. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // FETCH PREMIUM STATUS
  useEffect(() => {
    const fetchPremiumStatus = async () => {
      try {
        const response = await axios.get(
          "https://expense-tracker-main-ovow.vercel.app//ispremium",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );

        setIsPremiumUser(response.data.a);
      } catch (err) {
        console.log(err);
      }
    };

    fetchPremiumStatus();
  }, [token]);

  // LOAD EXPENSES WHEN PAGE OR LIMIT CHANGES
  useEffect(() => {
    fetchExpenses();
  }, [page, limit]);

  // HANDLE INPUT CHANGE
  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  // ADD EXPENSE
  const addNewExpense = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);
      console.log("expense", expense);
      const response = await axios.post(
        "https://expense-tracker-main-ovow.vercel.app//expense/addexpense",
        expense,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("response", response);
      if (response.data.success) {
        alert("Expense added successfully!");

        setExpense({
          expenseamount: "",
          description: "",
          category: "food",
          note: "",
        });

        if (page === 1) {
          await fetchExpenses();
        } else {
          setPage(1);
        }
      }
    } catch (err) {
      console.log(err);
      alert(err.response?.data?.message || "Failed to add expense");
    } finally {
      setSubmitting(false);
    }
  };

  // PREMIUM PAYMENT
  const buyPremiumHandler = () => {
    navigate("/CashfreePayment");
  };

  // LOGOUT
  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login", { replace: true });
  };

  // CALCULATE CURRENT PAGE TOTAL
  const pageTotal = expenses.reduce(
    (total, exp) => total + Number(exp.expenseamount || 0),
    0,
  );

  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(amount);

  const getCategoryIcon = (category) => {
    const icons = {
      food: "🍔",
      fuel: "⛽",
      electricity: "⚡",
      movie: "🎬",
    };

    return icons[category?.toLowerCase()] || "💳";
  };

  return (
    <div className="dashboard-layout">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="sidebar-logo">◈</div>
          <h2>
            Expense<span>Tracker</span>
          </h2>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="sidebar-nav">
          <a href="#overview" className="sidebar-link active">
            <span>▦</span> Dashboard
          </a>

          <a href="#add-expense" className="sidebar-link">
            <span>＋</span> Add Expense
          </a>

          <a href="#transactions" className="sidebar-link">
            <span>↔</span> Transactions
          </a>

          {isPremiumUser && (
            <Link to="/premium" className="sidebar-link">
              <span>✦</span> Premium
            </Link>
          )}
        </nav>

        <div className="sidebar-premium">
          <div className="premium-icon">✦</div>
          <h3>{isPremiumUser ? "Premium Active" : "Go Premium"}</h3>
          <p>
            {isPremiumUser
              ? "Enjoy your premium benefits."
              : "Unlock advanced financial features."}
          </p>

          {!isPremiumUser && (
            <button onClick={buyPremiumHandler}>Upgrade Now →</button>
          )}
        </div>

        <button className="sidebar-logout" onClick={handleLogout}>
          <span>↪</span> Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="dashboard-main">
        {/* TOPBAR */}
        <header className="dashboard-header">
          <div>
            <p className="header-subtitle">FINANCIAL OVERVIEW</p>
            <h1>Dashboard</h1>
          </div>

          <div className="header-right">
            <div className="user-avatar">U</div>
            <div className="user-info">
              <strong>My Account</strong>
              <span>{isPremiumUser ? "Premium Member" : "Free Member"}</span>
            </div>
          </div>
        </header>

        {/* WELCOME */}
        <section className="welcome-banner" id="overview">
          <div>
            <span className="welcome-tag">YOUR PERSONAL FINANCE MANAGER</span>

            <h2>Manage your money smarter.</h2>

            <p>
              Track your spending, manage expenses and stay in control of your
              financial goals.
            </p>
          </div>

          <div className="welcome-graphic">💰</div>
        </section>

        {/* STATISTICS */}
        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">₹</div>
            <div className="stat-details">
              <p>Current Page Spending</p>
              <h2>{formatAmount(pageTotal)}</h2>
              <span>Based on displayed expenses</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">↔</div>
            <div className="stat-details">
              <p>Transactions</p>
              <h2>{expenses.length}</h2>
              <span>Expenses on this page</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <div className="stat-details">
              <p>Membership Status</p>
              <h2>{isPremiumUser ? "Premium" : "Free"}</h2>
              <span>
                {isPremiumUser ? "Active membership" : "Standard membership"}
              </span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">▤</div>
            <div className="stat-details">
              <p>Current Page</p>
              <h2>
                {page} / {totalPages}
              </h2>
              <span>Expense pagination</span>
            </div>
          </div>
        </section>

        {/* ADD EXPENSE */}
        <section className="content-panel" id="add-expense">
          <div className="panel-heading">
            <div>
              <h2>Add New Expense</h2>
              <p>Record your latest spending details.</p>
            </div>

            <span className="panel-icon">＋</span>
          </div>

          <form onSubmit={addNewExpense} className="expense-form">
            <div className="form-field">
              <label>Expense Amount (₹)</label>
              <input
                type="number"
                name="expenseamount"
                placeholder="Enter amount"
                value={expense.expenseamount}
                onChange={handleChange}
                min="0.01"
                step="0.01"
                required
              />
            </div>

            <div className="form-field">
              <label>Description</label>
              <input
                type="text"
                name="description"
                placeholder="What did you spend on?"
                value={expense.description}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Category</label>
              <select
                name="category"
                value={expense.category}
                onChange={handleChange}
              >
                <option value="food">🍔 Food</option>
                <option value="fuel">⛽ Fuel</option>
                <option value="electricity">⚡ Electricity</option>
                <option value="movie">🎬 Movie</option>
              </select>
            </div>

            <div className="form-field">
              <label>Additional Note</label>
              <input
                type="text"
                name="note"
                placeholder="Add a note (optional)"
                value={expense.note}
                onChange={handleChange}
              />
            </div>

            <div className="form-submit">
              <button type="submit" disabled={submitting}>
                {submitting ? "Adding..." : "+ Add Expense"}
              </button>
            </div>
          </form>
        </section>

        {/* TRANSACTIONS */}
        <section className="content-panel transaction-panel" id="transactions">
          <div className="panel-heading">
            <div>
              <h2>Recent Transactions</h2>
              <p>Review your recorded expenses.</p>
            </div>

            <div className="limit-selector">
              <label>Show</label>
              <select
                value={limit}
                onChange={(e) => {
                  setLimit(Number(e.target.value));
                  setPage(1);
                }}
              >
                <option value="2">2</option>
                <option value="5">5</option>
                <option value="10">10</option>
              </select>
              <span>entries</span>
            </div>
          </div>

          {error && <p className="expense-error">{error}</p>}

          <div className="table-container">
            <table className="expense-table">
              <thead>
                <tr>
                  <th>DESCRIPTION</th>
                  <th>CATEGORY</th>
                  <th>NOTE</th>
                  <th>AMOUNT</th>
                </tr>
              </thead>

              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="4" className="empty-state">
                      Loading expenses...
                    </td>
                  </tr>
                ) : expenses.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="empty-state">
                      No expenses found. Add your first expense!
                    </td>
                  </tr>
                ) : (
                  expenses.map((exp, index) => (
                    <tr key={exp.id || exp.expenseId || index}>
                      <td>
                        <div className="transaction-name">
                          <span className="transaction-icon">
                            {getCategoryIcon(exp.category)}
                          </span>
                          <strong>{exp.description}</strong>
                        </div>
                      </td>

                      <td>
                        <span
                          className={`category-badge ${exp.category?.toLowerCase()}`}
                        >
                          {exp.category}
                        </span>
                      </td>

                      <td className="note-cell">{exp.note || "—"}</td>

                      <td className="amount-cell">
                        {formatAmount(Number(exp.expenseamount))}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* PAGINATION */}
          <div className="pagination-container">
            <p>
              Page <strong>{page}</strong> of <strong>{totalPages}</strong>
            </p>

            <div className="pagination">
              <button disabled={page <= 1} onClick={() => setPage(page - 1)}>
                ←
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={page === i + 1 ? "active-page" : ""}
                >
                  {i + 1}
                </button>
              ))}

              <button
                disabled={page >= totalPages}
                onClick={() => setPage(page + 1)}
              >
                →
              </button>
            </div>
          </div>
        </section>

        <footer className="dashboard-footer">
          © 2026 ExpenseTracker. Manage your money wisely.
        </footer>
      </main>
    </div>
  );
}

export default ExpenseTracker;
