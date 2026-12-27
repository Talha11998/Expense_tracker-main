const sequelize = require("../util/database");
const userServices = require("../services/userServices");
const S3Service = require("../services/S3Services");
const Expense = require("../models/expense");
const User = require("../models/user");

exports.downloadExpense = async (req, res) => {
  try {
    if (!req.user.ispremiumuser) {
      return res
        .status(401)
        .json({ success: false, message: "User is not a premium User" });
    }
    const expenses = await userServices.getExpenses(req);
    const stringifiedExpenses = JSON.stringify(expenses);
    const userId = req.user.id;
    const filename = `Expense${userId}/${new Date()}.txt`;
    const fileURL = await S3Service.uploadToS3(stringifiedExpenses, filename);
    res.status(200).json({ fileURL, success: true });
  } catch (err) {
    console.log(err);
    res.status(500).json({ fileURL: "", success: false, err: err })
  }
};


exports.addExpense = async (req, res) => {
  let t;

  try {
    const { expenseamount, description, category, note } = req.body;

    // Validate before starting transaction
    if (
      expenseamount === undefined ||
      expenseamount === "" ||
      description === undefined ||
      description.trim() === "" ||
      category === undefined ||
      category === ""
    ) {
      return res.status(400).json({
        success: false,
        message: "Parameters missing",
      });
    }

    // Start transaction
    t = await sequelize.transaction();

    // Create expense
    await Expense.create(
      {
        expenseamount,
        description,
        category,
        note: note || "",
        userId: req.user.id,
      },
      { transaction: t }
    );

    // Update user's total expenses
    const totalExpense =
      Number(req.user.totalExpenses || 0) + Number(expenseamount);

    await User.update(
      {
        totalExpenses: totalExpense,
      },
      {
        where: { id: req.user.id },
        transaction: t,
      }
    );

    // Commit transaction
    await t.commit();

    return res.status(201).json({
      "success": true,
      "message": "Expense added successfully",
    });

  } catch (error) {

    // Rollback only if transaction exists and is unfinished
    if (t && !t.finished) {
      await t.rollback();
    }

    console.error("Add Expense Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to add expense",
      error: error.message,
    });
  }
};


exports.getExpense = async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page, 10) || 1);

    const ITEMS_PER_PAGE = Math.min(
      100,
      Math.max(1, parseInt(req.query.limit, 10) || 5),
    );

    const result = await Expense.findAndCountAll({
      where: {
        userId: req.user.id,
      },
      limit: ITEMS_PER_PAGE,
      offset: (page - 1) * ITEMS_PER_PAGE,
      order: [["createdAt", "DESC"]],
    });

    const totalItems = result.count;
    const expenses = result.rows;

    res.status(200).json({
      success: true,
      expenses,
      currentPage: page,
      itemsPerPage: ITEMS_PER_PAGE,
      totalItems,
      lastPage: Math.ceil(totalItems / ITEMS_PER_PAGE),
    });
  } catch (error) {
    console.error("Error fetching expenses:", error);

    res.status(500).json({
      success: false,
      message: "Unable to fetch expenses",
    });
  }
};

exports.deleteExpense = async (req, res) => {
  const t = await sequelize.transaction();
  try {
    const expenseid = req.params.expenseid;
    if (expenseid == undefined || expenseid.length === 0) {
      return res.status(400).json({ success: false });
    }
    const expenserow = await Expense.findOne({ where: { id: expenseid } });
    const expenseamount1 = expenserow.expenseamount;
    await Expense.destroy(
      { where: { id: expenseid, userId: req.user.id } },
      { transaction: t },
    );
    const userrow = await User.findOne({ where: { id: req.user.id } });
    const totalexpenses1 = userrow.totalExpenses;
    const totalExpense = Number(totalexpenses1) - Number(expenseamount1);
    await User.update(
      {
        totalExpenses: totalExpense,
      },
      {
        where: { id: req.user.id },
        transaction: t,
      },
    );
    await t.commit();
  } catch (error) {
    await t.rollback();
    console.log(error);
    return res.status(500).json({ success: true, message: "Failed" });
  }
};
