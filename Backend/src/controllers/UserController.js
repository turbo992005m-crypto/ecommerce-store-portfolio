const UserService = require("../services/UserService");
const { refreshCookieClearOptions } = require("../config/cookies");

const {
    updateProfileSchema,
    userIdSchema,
    updateRoleSchema
} = require("../validators/UserValidator");

exports.me = async (req, res, next) => {
    try {
        const user = await UserService.getById(req.user.userId);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({ user });
    } catch (error) {
        next(error);
    }
};

exports.updateMe = async (req, res, next) => {
    try {
        const data = updateProfileSchema.parse(req.body);

        const user = await UserService.updateProfile(
            req.user.userId,
            data
        );

        res.json({
            message: "Profile updated successfully",
            user
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteMe = async (req, res, next) => {
    try {
        await UserService.deleteAccount(req.user.userId);

        res.clearCookie("refreshToken", refreshCookieClearOptions);

        res.status(204).send();
    } catch (error) {
        next(error);
    }
};

exports.getAll = async (req, res, next) => {
    try {
        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(
            100,
            Math.max(1, Number(req.query.limit) || 20)
        );

        const result = await UserService.getAll({ page, limit });

        res.json(result);
    } catch (error) {
        next(error);
    }
};

exports.getById = async (req, res, next) => {
    try {
        userIdSchema.parse(req.params);

        const user = await UserService.getById(
            Number(req.params.id)
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({ user });
    } catch (error) {
        next(error);
    }
};

exports.updateRole = async (req, res, next) => {
    try {
        userIdSchema.parse(req.params);

        const { role } = updateRoleSchema.parse(req.body);

        if (Number(req.params.id) === req.user.userId) {
            return res.status(400).json({
                message: "You cannot change your own role"
            });
        }

        const user = await UserService.updateRole(
            Number(req.params.id),
            role
        );

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User role updated successfully",
            user
        });
    } catch (error) {
        next(error);
    }
};
