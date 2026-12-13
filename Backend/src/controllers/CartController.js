const CartService = require("../services/CartService");

exports.get = async function (req, res, next) {
    try {
        const cart = await CartService.getCart(req.user.userId);

        res.json({ cart });
    } catch (error) {
        next(error);
    }
};

exports.addItem = async function (req, res, next) {
    try {
        const result = await CartService.addItem(
            req.user.userId,
            req.validatedBody.productId,
            req.validatedBody.quantity
        );

        if (result.error === "PRODUCT_NOT_FOUND") {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        if (result.error === "INSUFFICIENT_STOCK") {
            return res.status(409).json({
                message: "Insufficient stock"
            });
        }

        res.status(200).json({
            message: "Product added to cart"
        });
    } catch (error) {
        next(error);
    }
};
exports.updateItem = async function (req, res, next) {
    try {
        const result = await CartService.updateItem(
            req.user.userId,
            req.validatedParams.id,
            req.validatedBody.quantity
        );

        if (result.error === "ITEM_NOT_FOUND") {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        if (result.error === "PRODUCT_NOT_AVAILABLE") {
            return res.status(409).json({
                message: "Product is no longer available"
            });
        }

        if (result.error === "INSUFFICIENT_STOCK") {
            return res.status(409).json({
                message: "Insufficient stock"
            });
        }

        res.json({
            message: "Cart updated successfully"
        });
    } catch (error) {
        next(error);
    }
};

exports.removeItem = async function (req, res, next) {
    try {
        const removed = await CartService.removeItem(
            req.user.userId,
            req.validatedParams.id
        );

        if (!removed) {
            return res.status(404).json({
                message: "Cart item not found"
            });
        }

        res.json({
            message: "Item removed successfully"
        });
    } catch (error) {
        next(error);
    }
};

exports.clear = async function (req, res, next) {
    try {
        await CartService.clear(req.user.userId);

        res.json({
            message: "Cart cleared successfully"
        });
    } catch (error) {
        next(error);
    }
};
