const BrandService = require("../services/BrandService");

exports.index = async function (req, res, next) {
    try {
        const result = await BrandService.getBrands(req.validatedQuery);
        return res.status(200).json(result);
    } catch (error) {
        return next(error);
    }
};

exports.show = async function (req, res, next) {
    try {
        const brand = await BrandService.getBrandById(req.validatedParams.id);
        if (!brand) return res.status(404).json({ message: "Brand not found" });
        return res.status(200).json({ brand });
    } catch (error) {
        return next(error);
    }
};

exports.showBySlug = async function (req, res, next) {
    try {
        const brand = await BrandService.getBrandBySlug(req.validatedParams.slug);
        if (!brand) return res.status(404).json({ message: "Brand not found" });
        return res.status(200).json({ brand });
    } catch (error) {
        return next(error);
    }
};

exports.store = async function (req, res, next) {
    try {
        const brand = await BrandService.createBrand(req.validatedBody);
        return res.status(201).json({ message: "Brand created successfully", brand });
    } catch (error) {
        return next(error);
    }
};

exports.update = async function (req, res, next) {
    try {
        const brand = await BrandService.updateBrand(req.validatedParams.id, req.validatedBody);
        if (!brand) return res.status(404).json({ message: "Brand not found" });
        return res.status(200).json({ message: "Brand updated successfully", brand });
    } catch (error) {
        return next(error);
    }
};

exports.destroy = async function (req, res, next) {
    try {
        const deleted = await BrandService.deleteBrand(req.validatedParams.id);
        if (!deleted) return res.status(404).json({ message: "Brand not found" });
        return res.status(200).json({ message: "Brand deleted successfully" });
    } catch (error) {
        return next(error);
    }
};
