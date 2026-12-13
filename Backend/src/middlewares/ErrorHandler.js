function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    req.log?.error({ err }, "Request failed");

    if (err.name === "ZodError") {
        return res.status(400).json({
            message: "Validation error",
            errors: err.issues
        });
    }

    if (err.code === "23505") {
        return res.status(409).json({
            message: "Resource already exists"
        });
    }

    if (err.code === "23503") {
        return res.status(400).json({
            message: "Invalid reference"
        });
    }

    const domainErrors = {
        ADDRESS_NOT_FOUND: [404, "Address not found"],
        CART_EMPTY: [400, "Cart is empty"],
        PRODUCT_UNAVAILABLE: [409, "A product in the cart is unavailable"],
        INSUFFICIENT_STOCK: [409, "Insufficient stock"],
        PRICE_TOO_LARGE: [400, "Order total is too large"],
        BRAND_NOT_AVAILABLE: [400, "Brand is unavailable"]
    };
    const domainError = domainErrors[err.message];
    if (domainError) {
        return res.status(domainError[0]).json({ message: domainError[1] });
    }

    const requestedStatus = Number.isInteger(err.statusCode)
        ? err.statusCode
        : Number.isInteger(err.status)
            ? err.status
            : 500;
    const statusCode = requestedStatus >= 400 && requestedStatus <= 599
        ? requestedStatus
        : 500;

    return res.status(statusCode).json({
        message: statusCode === 500
            ? "Internal server error"
            : err.message
    });
}

module.exports = errorHandler;
