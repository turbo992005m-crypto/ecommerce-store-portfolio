const OrderService = require("../services/OrderService");

exports.create = async function (req, res, next) {
    try {
        const { addressId, paymentMethod } = req.validatedBody;
        const order = await OrderService.create(
            req.user.userId,
            addressId,
            paymentMethod
        );

        res.status(201).json({
            message: "Order created successfully",
            order
        });
    } catch (error) {
        next(error);
    }
};
exports.getMine = async function (req, res, next) {
    try {
        const orders = await OrderService.getUserOrders(req.user.userId);

        res.json({ orders });
    } catch (error) {
        next(error);
    }
};
exports.getById = async function (req, res, next) {
    try {
        const order = await OrderService.getById(
            req.user.userId,
            req.validatedParams.id
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.json({ order });
    } catch (error) {
        next(error);
    }
};
exports.cancel = async function (req, res, next) {
    try {
        const result = await OrderService.cancel(
            req.user.userId,
            req.validatedParams.id
        );

        if (result.error === "ORDER_NOT_FOUND") {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (result.error === "ORDER_NOT_CANCELLABLE") {
            return res.status(409).json({
                message: "Order cannot be cancelled"
            });
        }

        res.json({
            message: "Order cancelled successfully"
        });
    } catch (error) {
        next(error);
    }
};
exports.sellerOrders = async function (req, res, next) {
    try {
        const orders = await OrderService.getSellerOrders(
            req.seller.id
        );

        res.json({ orders });
    } catch (error) {
        next(error);
    }
};

exports.sellerOrderById = async function (req, res, next) {
    try {
        const order = await OrderService.getSellerOrderById(
            req.seller.id,
            req.validatedParams.id
        );

        if (!order) {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        res.json({ order });
    } catch (error) {
        next(error);
    }
};

exports.updateSellerOrderStatus = async function (req, res, next) {
    try {
        const result = await OrderService.updateSellerOrderStatus(
            req.seller.id,
            req.validatedParams.id,
            req.validatedBody.status
        );

        if (result.error === "ORDER_NOT_FOUND") {
            return res.status(404).json({
                message: "Order not found"
            });
        }

        if (result.error === "INVALID_STATUS_TRANSITION") {
            return res.status(409).json({
                message: "Invalid status transition"
            });
        }

        res.json({
            message: "Order status updated successfully"
        });
    } catch (error) {
        next(error);
    }
};
