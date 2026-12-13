const ReviewService = require("../services/ReviewService");

exports.productIndex = async function (req, res, next) {
    try {
        const result = await ReviewService.getProductReviews(
            req.validatedParams.productId,
            req.validatedQuery
        );
        return res.status(200).json(result);
    } catch (error) {
        return next(error);
    }
};

exports.create = async function (req, res, next) {
    try {
        const review = await ReviewService.createReview(
            req.user.userId,
            req.validatedParams.productId,
            req.validatedBody
        );
        return res.status(201).json({ message: "Review submitted for moderation", review });
    } catch (error) {
        return next(error);
    }
};

exports.show = async function (req, res, next) {
    try {
        const review = await ReviewService.getReviewById(req.validatedParams.id, {
            userId: req.user?.userId,
            isAdmin: req.user?.role === "admin"
        });
        if (!review) return res.status(404).json({ message: "Review not found" });
        return res.status(200).json({ review });
    } catch (error) {
        return next(error);
    }
};

exports.update = async function (req, res, next) {
    try {
        const review = await ReviewService.updateReview(
            req.validatedParams.id,
            req.user.userId,
            req.validatedBody
        );
        if (!review) return res.status(404).json({ message: "Review not found" });
        return res.status(200).json({ message: "Review updated and returned for moderation", review });
    } catch (error) {
        return next(error);
    }
};

exports.destroy = async function (req, res, next) {
    try {
        const deleted = await ReviewService.deleteReview(req.validatedParams.id, {
            userId: req.user.userId,
            isAdmin: req.user.role === "admin"
        });
        if (!deleted) return res.status(404).json({ message: "Review not found" });
        return res.status(200).json({ message: "Review deleted successfully" });
    } catch (error) {
        return next(error);
    }
};

exports.adminIndex = async function (req, res, next) {
    try {
        const result = await ReviewService.getAllReviews(req.validatedQuery);
        return res.status(200).json(result);
    } catch (error) {
        return next(error);
    }
};

exports.approve = async function (req, res, next) {
    try {
        const review = await ReviewService.approveReview(req.validatedParams.id);
        if (!review) return res.status(404).json({ message: "Review not found" });
        return res.status(200).json({ message: "Review approved", review });
    } catch (error) {
        return next(error);
    }
};

exports.reject = async function (req, res, next) {
    try {
        const review = await ReviewService.rejectReview(req.validatedParams.id);
        if (!review) return res.status(404).json({ message: "Review not found" });
        return res.status(200).json({ message: "Review rejected", review });
    } catch (error) {
        return next(error);
    }
};
