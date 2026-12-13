const db = require("../config/knex");

async function requireApprovedSeller(req, res, next) {
    try {
        const seller = await db("sellers")
            .select("id", "status")
            .where("user_id", req.user.userId)
            .first();

        if (!seller) {
            return res.status(403).json({
                message: "Seller profile not found"
            });
        }

        if (seller.status !== "approved") {
            return res.status(403).json({
                message: "Your seller account is not approved"
            });
        }

        req.seller = seller;

        next();
    } catch (error) {
        next(error);
    }
}

module.exports = requireApprovedSeller;