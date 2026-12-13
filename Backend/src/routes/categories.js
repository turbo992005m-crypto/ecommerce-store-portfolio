const express = require("express");
const router = express.Router();

const CategoryController = require("../controllers/CategoryController");
const authenticate = require("../middlewares/AuthMiddleware");
const requireRole = require("../middlewares/requireRole");
const validate = require("../middlewares/validateRequest");
const CategoryValidator = require("../validators/CategoryValidator");

router.get("/", CategoryController.getAll);

router.get("/tree", CategoryController.getTree);

router.post(
    "/",
    authenticate,
    requireRole("admin"),
    validate(CategoryValidator.create),
    CategoryController.create
);

module.exports = router;
