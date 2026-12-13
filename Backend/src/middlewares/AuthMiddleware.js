const jwt = require("jsonwebtoken");

function authenticate(req, res, next) {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Authentication required"
        });
    }

    const [type, token] = authHeader.split(" ");

    if (type !== "Bearer" || !token) {
        return res.status(401).json({
            message: "Invalid authorization header"
        });
    }

    try {

        const payload = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET
        );

        req.user = payload;

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Invalid or expired access token"
        });
    }
}

module.exports = authenticate;