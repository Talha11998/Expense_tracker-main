const bcrypt = require("bcrypt");
const sequelize = require("../util/database");
const crypto = require("crypto");
const User = require("../models/user");
const Forgotpassword = require("../models/forgotPassword");
const nodemailer = require("nodemailer");

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: "ktalhahussain98@gmail.com",
    pass: "hiqc bjhb bwyj usby",
  },
});

function sendMail(to, sub, msg) {
  transporter.sendMail({
    to: to,
    subject: sub,
    html: msg,
  });
}

exports.forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // 1. Validate email
    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    // 2. Find user
    const user = await User.findOne({
      where: { email },
    });

    // Avoid revealing whether an email is registered
    if (!user) {
      return res.status(200).json({
        success: true,
        message: "If the email is registered, a reset link will be sent.",
      });
    }

    // 3. Generate secure reset token
    const resetToken = crypto.randomBytes(32).toString("hex");

    // 4. Set token expiry (15 minutes)
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000);

    // 5. Store token
    await Forgotpassword.create({
      id: resetToken,
      active: true,
      userId: user.id,
      expiresAt,
    });

    // 6. Generate reset URL
    const resetUrl = `${process.env.FRONTEND_URL}/password/resetpassword/${resetToken}`;

    // 7. Send email
    await sendMail(
      email,
      "Password reset link",
      `Click here to reset your password: ${resetUrl}`,
    );

    return res.status(200).json({
      success: true,
      message: "If the email is registered, a reset link will be sent.",
    });
  } catch (error) {
    console.error("Forgot password error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to process password reset request",
    });
  }
};

exports.resetPassword = async (req, res) => {
  try {
    const { id } = req.params;

    // 1. Find reset request
    const forgotPasswordRequest = await Forgotpassword.findOne({
      where: {
        id,
        active: true,
      },
    });

    // 2. Check token validity
    if (!forgotPasswordRequest) {
      return res.status(400).send("Invalid or already used reset link");
    }

    // 3. Check token expiry
    if (new Date() > new Date(forgotPasswordRequest.expiresby)) {
      await forgotPasswordRequest.update({ active: false });

      return res.status(400).send("Password reset link has expired");
    }

    // 4. Display password reset form
    return res.status(200).send(`
      <!DOCTYPE html>
      <html>
        <head>
          <title>Reset Password</title>
        </head>
        <body>
          <h2>Reset Your Password</h2>

          <form action="/password/updatepassword/${id}" method="POST">
            <label for="newpassword">Enter New Password</label>
            <input
              name="newpassword"
              id="newpassword"
              type="password"
              minlength="8"
              required
            />

            <button type="submit">Reset Password</button>
          </form>
        </body>
      </html>
    `);
  } catch (error) {
    console.error("Reset password error:", error);

    return res.status(500).send("Something went wrong");
  }
};

exports.updatePassword = async (req, res) => {
  try {
    const { newpassword } = req.body;
    const { resetpasswordid } = req.params;

    // 1. Validate password
    if (!newpassword || newpassword.length < 8) {
      return res.status(400).json({
        success: false,
        message: "Password must contain at least 8 characters",
      });
    }

    // 2. Find active reset request
    const resetPasswordRequest = await Forgotpassword.findOne({
      where: {
        id: resetpasswordid,
        active: true,
      },
    });

    if (!resetPasswordRequest) {
      return res.status(400).json({
        success: false,
        message: "Invalid or already used reset link",
      });
    }

    // 3. Check token expiry
    if (
      !resetPasswordRequest.expiresby ||
      new Date() > new Date(resetPasswordRequest.expiresby)
    ) {
      await resetPasswordRequest.update({ active: false });

      return res.status(400).json({
        success: false,
        message: "Password reset link has expired",
      });
    }

    // 4. Find user
    const user = await User.findOne({
      where: {
        id: resetPasswordRequest.userId,
      },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User does not exist",
      });
    }

    // 5. Hash password
    const saltRounds = 10;
    const salt = await bcrypt.genSalt(saltRounds);
    const hash = await bcrypt.hash(newpassword, salt);

    // 6. Update password
    await user.update({
      password: hash,
    });

    // 7. Deactivate reset token
    await resetPasswordRequest.update({
      active: false,
    });

    return res.status(200).json({
      success: true,
      message: "Password successfully updated",
    });
  } catch (error) {
    console.error("Update password error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update password",
    });
  }
};
