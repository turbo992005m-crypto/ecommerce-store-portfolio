const CategoryService = require("../services/CategoryService");

exports.create = async function (req, res, next) {
    try {
        const category = await CategoryService.create(req.validatedBody);

        res.status(201).json({
            message: "Category created successfully",
            category
        });
    } catch (error) {
        next(error);
    }
};

exports.getAll = async function (req, res, next) {
    try {
        const categories = await CategoryService.getAll();

        res.json({ categories });
    } catch (error) {
        next(error);
    }
};

exports.getTree = async function (req, res, next) {
    try {
        const categories = await CategoryService.getTree();

        res.json({ categories });
    } catch (error) {
        next(error);
    }
};
