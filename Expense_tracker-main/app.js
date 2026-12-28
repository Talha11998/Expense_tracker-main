require("dotenv").config();
const express = require("express");
const app = express();
const fs = require("fs");
const path = require("path");
const morgan = require("morgan");
const cors = require("cors");
const bodyParser = require("body-parser");
const sequelize = require("./util/database");
const Expense = require("./models/expense");
const User = require("./models/user");

app.use(cors({
    origin: [
        "http://localhost:5173",
        "https://expense-tracker-main-tau.vercel.app"
    ],
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
}));

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));




const authRoutes = require("./routes/authRoutes");
const expenseRoutes = require("./routes/expenseRoutes");
const paymentRoutes = require("./routes/paymentRoutes");
const premiumFeatureRoutes = require("./routes/premiumFeatureRoutes");
const passwordResetRoutes = require("./routes/passwordResetRoutes");
const expenseReportRoutes = require("./routes/expenseReportRoutes");

if (process.env.VERCEL) {
  // Vercel: write logs to console
  app.use(morgan("combined"));
} else {
  // Local development: write logs to access.log
  const accessLogStream = fs.createWriteStream(
    path.join(__dirname, "access.log"),
    { flags: "a" }
  );

  app.use(morgan("combined", { stream: accessLogStream }));
}

app.use(passwordResetRoutes);
app.use(authRoutes);
app.use(expenseRoutes);
app.use(paymentRoutes);
app.use(premiumFeatureRoutes);
app.use(expenseReportRoutes);

User.hasMany(Expense);
Expense.belongsTo(User);

sequelize.sync()
    .then(() => {
        app.listen(process.env.PORT || 3000, () => {
            console.log("Server is running successfully");
        });
    })
    .catch((err) => {
        console.error("Database connection error:", err.message);
    });
