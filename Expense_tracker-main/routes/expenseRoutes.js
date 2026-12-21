const express = require("express");
const expenseController = require("../controllers/expenseController");
const auth = require("../middleware/auth");
const router = express.Router();

router.post("/expense/addexpense", auth.authenticate, expenseController.addExpense);
router.get("/expense/getexpense", auth.authenticate, expenseController.getExpense);
router.delete(
  "/expense/deleteexpense/:expenseid",
  auth.authenticate,
  expenseController.deleteExpense,
);
router.get(
  "/expense/user/download",
  auth.authenticate,
  expenseController.downloadExpense,
);

module.exports = router;
