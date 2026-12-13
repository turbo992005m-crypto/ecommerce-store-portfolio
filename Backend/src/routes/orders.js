const express = require("express");
const router = express.Router();

const OrderController = require("../controllers/OrderController");

const authenticate = require("../middlewares/AuthMiddleware");
const requireRole = require("../middlewares/requireRole");
const requireApprovedSeller = require("../middlewares/requireApprovedSeller");

const {
    validate,
    createOrderSchema,
    updateSellerOrderStatusSchema,
    orderIdSchema
} = require("../validators/OrderValidator");
const validateRequest = require("../middlewares/validateRequest");

router.use(authenticate);

// Customer
router.post("/", validate(createOrderSchema), OrderController.create);
router.get("/", OrderController.getMine);
router.get("/:id", validateRequest(orderIdSchema, "params"), OrderController.getById);
router.post("/:id/cancel", validateRequest(orderIdSchema, "params"), OrderController.cancel);

// Seller
router.get(
    "/seller/me",
    requireRole("seller"),
    requireApprovedSeller,
    OrderController.sellerOrders
);

router.get(
    "/seller/me/:id",
    requireRole("seller"),
    requireApprovedSeller,
    validateRequest(orderIdSchema, "params"),
    OrderController.sellerOrderById
);

router.patch(
    "/seller/me/:id/status",
    requireRole("seller"),
    requireApprovedSeller,
    validateRequest(orderIdSchema, "params"),
    validate(updateSellerOrderStatusSchema),
    OrderController.updateSellerOrderStatus
);

module.exports = router;
