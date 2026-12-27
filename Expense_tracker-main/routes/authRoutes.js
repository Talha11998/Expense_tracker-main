const express = require("express");
const router = express.Router();
const path = require("path");
const authController = require("../controllers/authController");

router.post("/user/login", authController.login);
router.post("/user/signup", authController.signup);

module.exports = router;
