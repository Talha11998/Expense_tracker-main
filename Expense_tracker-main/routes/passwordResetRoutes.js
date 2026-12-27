const express = require("express");
const resetPasswordController = require("../controllers/passwordResetController");
const router = express.Router();

router.get(
  "/password/updatepassword/:resetpasswordid",
  resetPasswordController.updatePassword,
);
router.get(
  "/password/resetpassword/:id",
  resetPasswordController.resetPassword,
);
router.post("/password/forgotpassword", resetPasswordController.forgotPassword);

module.exports = router;
