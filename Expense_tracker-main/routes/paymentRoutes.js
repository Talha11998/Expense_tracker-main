const express = require("express");
const router = express.Router();
const paymentController = require("../controllers/paymentController");
const auth = require("../middleware/auth");

router.post("/pay", auth.authenticate, paymentController.processPayment);
router.get(
  "/payment-status/:orderId",
  auth.authenticate,
  paymentController.getPaymentStatus,
);

module.exports = router;
