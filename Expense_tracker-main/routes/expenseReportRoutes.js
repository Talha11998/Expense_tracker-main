const express = require("express");
const router = express.Router();
const reportsController = require("../controllers/reportsController");

router.get("/reportdaily", reportsController.daily);
router.get("/reportmonthly", reportsController.monthly);
router.get("/reportyearly", reportsController.yearly);

module.exports = router;
