const express = require("express");
const AuthController = require("../controllers/AuthController");
const authenticate = require("../middlewares/AuthMiddleware");
const {
    loginLimiter,
    registerLimiter,
    verificationLimiter,
    forgotPasswordLimiter,
    refreshLimiter
} = require("../middlewares/AuthRateLimiter");
const originCheck = require("../middlewares/OriginCheck");


const router = express.Router();

router.post("/register", registerLimiter, AuthController.register);
router.post("/login", loginLimiter, AuthController.login);

router.post("/refresh", originCheck, refreshLimiter, AuthController.refresh);
router.post("/logout", originCheck, AuthController.logout);
router.get("/me", authenticate, AuthController.me);
router.post("/send-verification-code", verificationLimiter, AuthController.sendVerificationCode);
router.post("/verify-email", verificationLimiter, AuthController.verifyEmail);

router.post("/forgot-password", forgotPasswordLimiter, AuthController.forgotPassword);

router.post("/reset-password", forgotPasswordLimiter, AuthController.resetPassword);
router.patch("/change-password", authenticate, originCheck, AuthController.changePassword);


module.exports = router;
