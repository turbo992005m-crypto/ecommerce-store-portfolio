const express = require("express");
const router = express.Router();

const CartController = require("../controllers/CartController");
const authenticate = require("../middlewares/AuthMiddleware");
const validate = require("../middlewares/validateRequest");
const CartValidator = require("../validators/CartValidator");

router.use(authenticate);

router.get("/", CartController.get);

router.post("/items", validate(CartValidator.addItem), CartController.addItem);
router.patch("/items/:id", validate(CartValidator.id, "params"), validate(CartValidator.updateItem), CartController.updateItem);

router.delete("/items/:id", validate(CartValidator.id, "params"), CartController.removeItem);

router.delete("/", CartController.clear);

module.exports = router;
