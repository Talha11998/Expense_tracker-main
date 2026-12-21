const express = require("express");
const premiumFeatureController = require("../controllers/premiumFeatureController");
const router = express.Router();
const auth = require("../middleware/auth");

router.get("/ispremium", auth.authenticate, premiumFeatureController.isPremium);
router.get(
  "/premium/showleaderboard",
  premiumFeatureController.getUserLeaderBoard,
);
router.get(
  "/premium/fetchMonthlydata",
  auth.authenticate,
  premiumFeatureController.fetchMonthlyData,
);
router.post(
  "/premium/addIncome",
  auth.authenticate,
  premiumFeatureController.addIncome,
);

module.exports = router;
