const WishlistService = require("../services/WishlistService");

exports.get = async function (req, res, next) {
    try {
        const result = await WishlistService.getWishlist(
            req.user.userId,
            req.validatedQuery
        );
        return res.status(200).json(result);
    } catch (error) {
        return next(error);
    }
};

exports.add = async function (req, res, next) {
    try {
        const item = await WishlistService.addProduct(
            req.user.userId,
            req.validatedParams.productId
        );
        return res.status(201).json({ message: "Product added to wishlist", item });
    } catch (error) {
        return next(error);
    }
};

exports.remove = async function (req, res, next) {
    try {
        const removed = await WishlistService.removeProduct(
            req.user.userId,
            req.validatedParams.productId
        );
        if (!removed) return res.status(404).json({ message: "Wishlist item not found" });
        return res.status(200).json({ message: "Product removed from wishlist" });
    } catch (error) {
        return next(error);
    }
};

exports.clear = async function (req, res, next) {
    try {
        const deletedCount = await WishlistService.clearWishlist(req.user.userId);
        return res.status(200).json({
            message: "Wishlist cleared successfully",
            deletedCount
        });
    } catch (error) {
        return next(error);
    }
};
