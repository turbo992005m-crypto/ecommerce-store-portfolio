const allowedOrigins = [
    process.env.FRONTEND_URL
].filter(Boolean);

function originCheck(req, res, next) {
    const origin = req.get("origin");

    if (!origin || !allowedOrigins.includes(origin)) {
        return res.status(403).json({
            message: "Origin not allowed"
        });
    }

    next();
}

module.exports = originCheck;