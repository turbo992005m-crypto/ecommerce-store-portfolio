const express = require("express");
const BrandController = require("../controllers/BrandController");
const authenticate = require("../middlewares/AuthMiddleware");
const requireRole = require("../middlewares/requireRole");
const validate = require("../middlewares/validateRequest");
const BrandValidator = require("../validators/BrandValidator");

const router = express.Router();
const requireAdmin = [authenticate, requireRole("admin")];

router.get("/", validate(BrandValidator.listQuery, "query"), BrandController.index);
router.get("/slug/:slug", validate(BrandValidator.slugParams, "params"), BrandController.showBySlug);
router.get("/:id", validate(BrandValidator.idParams, "params"), BrandController.show);
router.post("/", ...requireAdmin, validate(BrandValidator.createBrand), BrandController.store);
router.patch("/:id", ...requireAdmin, validate(BrandValidator.idParams, "params"), validate(BrandValidator.updateBrand), BrandController.update);
router.delete("/:id", ...requireAdmin, validate(BrandValidator.idParams, "params"), BrandController.destroy);

module.exports = router;
