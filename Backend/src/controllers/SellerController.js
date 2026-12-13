const SellerService = require("../services/SellerService");

exports.create = async (req, res, next) => {
    try {
        const seller = await SellerService.create(
            req.user.userId,
            req.validatedBody
        );

        res.status(201).json({
            message: "Seller application submitted successfully",
            seller
        });
    } catch (error) {
        next(error);
    }
};

exports.me = async (req, res, next) => {
    try {
        const seller = await SellerService.getByUserId(
            req.user.userId
        );

        if (!seller) {
            return res.status(404).json({
                message: "Seller profile not found"
            });
        }

        res.json({ seller });
    } catch (error) {
        next(error);
    }
};

exports.updateMe = async (req, res, next) => {
    try {
        const seller = await SellerService.update(
            req.user.userId,
            req.validatedBody
        );

        if (!seller) {
            return res.status(404).json({
                message: "Seller profile not found"
            });
        }

        res.json({
            message: "Seller profile updated successfully",
            seller
        });
    } catch (error) {
        next(error);
    }
};

exports.getAll = async (req, res, next) => {
    try {
        const sellers = await SellerService.getAll();

        res.json({ sellers });
    } catch (error) {
        next(error);
    }
};

exports.updateStatus = async (req, res, next) => {
    try {
        const seller = await SellerService.updateStatus(
            req.validatedParams.id,
            req.validatedBody.status
        );

        if (!seller) {
            return res.status(404).json({
                message: "Seller not found"
            });
        }

        res.json({
            message: "Seller status updated successfully",
            seller
        });
    } catch (error) {
        next(error);
    }
};
