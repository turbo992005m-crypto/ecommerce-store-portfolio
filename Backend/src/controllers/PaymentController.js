const PaymentService = require("../services/PaymentService");

exports.create = async function (req, res, next) {
    try {
        const payment = await PaymentService.createPayment(
            req.user.userId,
            req.validatedBody.orderId
        );
        return res.status(201).json({ message: "Payment created successfully", payment });
    } catch (error) {
        return next(error);
    }
};

exports.index = async function (req, res, next) {
    try {
        const result = req.user.role === "admin"
            ? await PaymentService.getAllPayments(req.validatedQuery)
            : await PaymentService.getUserPayments(req.user.userId, req.validatedQuery);
        return res.status(200).json(result);
    } catch (error) {
        return next(error);
    }
};

exports.show = async function (req, res, next) {
    try {
        const userId = req.user.role === "admin" ? undefined : req.user.userId;
        const payment = await PaymentService.getPaymentById(req.validatedParams.id, userId);
        if (!payment) return res.status(404).json({ message: "Payment not found" });
        return res.status(200).json({ payment });
    } catch (error) {
        return next(error);
    }
};

exports.refund = async function (req, res, next) {
    try {
        const payment = await PaymentService.refundPayment(req.validatedParams.id);
        return res.status(200).json({ message: "Payment refunded successfully", payment });
    } catch (error) {
        return next(error);
    }
};
