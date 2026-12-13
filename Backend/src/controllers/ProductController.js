const ProductService = require("../services/ProductService");

exports.create = async function (req, res, next) {
    try {
        const product = await ProductService.create(
            req.seller.id,
            req.validatedBody
        );

        res.status(201).json({
            message: "Product created successfully",
            product
        });
    } catch (error) {
        next(error);
    }
};

exports.myProducts = async function (req, res, next) {
    try {
        const products = await ProductService.getSellerProducts(
            req.seller.id
        );

        res.json({
            products
        });
    } catch (error) {
        next(error);
    }
};
exports.update = async function (req, res, next) {
    try {
        const product = await ProductService.update(
            req.validatedParams.id,
            req.seller.id,
            req.validatedBody
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product updated successfully",
            product
        });
    } catch (error) {
        next(error);
    }
};

exports.delete = async function (req, res, next) {
    try {
        const product = await ProductService.delete(
            req.validatedParams.id,
            req.seller.id
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deactivated successfully"
        });
    } catch (error) {
        next(error);
    }
};
exports.getById = async function (req, res, next) {
    try {
        const product = await ProductService.getDetails(req.validatedParams.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({ product });
    } catch (error) {
        next(error);
    }
};
