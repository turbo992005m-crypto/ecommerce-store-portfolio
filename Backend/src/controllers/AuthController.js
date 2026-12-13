const AuthService = require("../services/AuthService");
const UserService = require("../services/UserService");
const AuthValidator = require("../validators/AuthValidator");
const {
    refreshCookieOptions,
    refreshCookieClearOptions
} = require("../config/cookies");

exports.register = async (req, res, next) => {
    try {
        const data = AuthValidator.register.parse(req.body);
        const user = await AuthService.register(data.name, data.email, data.password);

        return res.status(201).json({
            message: "Account created. A verification code has been sent to your email.",
            data: user
        });
    } catch (error) {
        return next(error);
    }
};

exports.sendVerificationCode = async (req, res, next) => {
    try {
        const { email } = AuthValidator.email.parse(req.body);
        await AuthService.sendVerificationCode(email);

        return res.status(200).json({
            message: "If the account exists and is not verified, a verification code has been sent."
        });
    } catch (error) {
        return next(error);
    }
};

exports.verifyEmail = async (req, res, next) => {
    try {
        const { email, code } = AuthValidator.verifyEmail.parse(req.body);
        const user = await AuthService.verifyEmail(email, code);

        return res.status(200).json({ message: "Email verified successfully", data: user });
    } catch (error) {
        return next(error);
    }
};

exports.login = async (req, res, next) => {
    try {
        const data = AuthValidator.login.parse(req.body);
        const result = await AuthService.login(data.email, data.password, {
            userAgent: req.get("user-agent"),
            ipAddress: req.ip
        });

        res.cookie("refreshToken", result.refreshToken, refreshCookieOptions);
        return res.status(200).json({
            message: "Login successful",
            data: { user: result.user, accessToken: result.accessToken }
        });
    } catch (error) {
        return next(error);
    }
};

exports.refresh = async (req, res, next) => {
    try {
        const result = await AuthService.refresh(req.cookies.refreshToken, {
            userAgent: req.get("user-agent"),
            ipAddress: req.ip
        });

        res.cookie("refreshToken", result.refreshToken, refreshCookieOptions);
        return res.status(200).json({
            message: "Token refreshed",
            data: { user: result.user, accessToken: result.accessToken }
        });
    } catch (error) {
        return next(error);
    }
};

exports.logout = async (req, res, next) => {
    try {
        await AuthService.logout(req.cookies.refreshToken);
        res.clearCookie("refreshToken", refreshCookieClearOptions);
        return res.status(200).json({ message: "Logout successful" });
    } catch (error) {
        return next(error);
    }
};

exports.me = async (req, res, next) => {
    try {
        const user = await UserService.getById(req.user.userId);
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        return res.status(200).json({ data: user });
    } catch (error) {
        return next(error);
    }
};

exports.changePassword = async (req, res, next) => {
    try {
        const data = AuthValidator.changePassword.parse(req.body);
        await AuthService.changePassword(req.user.userId, data.currentPassword, data.newPassword);
        return res.status(200).json({ message: "Password changed successfully" });
    } catch (error) {
        return next(error);
    }
};

exports.forgotPassword = async (req, res, next) => {
    try {
        const { email } = AuthValidator.email.parse(req.body);
        await AuthService.forgotPassword(email);

        return res.status(200).json({
            message: "If the email exists, a password reset link has been sent"
        });
    } catch (error) {
        return next(error);
    }
};

exports.resetPassword = async (req, res, next) => {
    try {
        const data = AuthValidator.resetPassword.parse(req.body);
        const user = await AuthService.resetPassword(data.token, data.newPassword);

        return res.status(200).json({ message: "Password reset successfully", data: user });
    } catch (error) {
        return next(error);
    }
};
