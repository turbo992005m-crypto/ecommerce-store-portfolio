
const express = require("express");
const router = express.Router();

const AddressController = require("../controllers/AddressController");
const authenticate = require("../middlewares/AuthMiddleware");

const {
  validate,
  addressSchema,
  updateAddressSchema,
  addressIdSchema
} = require("../validators/AddressValidator");

router.use(authenticate);

router.get("/", AddressController.getAll);

router.post(
  "/",
  validate(addressSchema),
  AddressController.create
);

router.patch(
  "/:id/default",
  validate(addressIdSchema, "params"),
  AddressController.setDefault
);

router.get("/:id", validate(addressIdSchema, "params"), AddressController.getById);

router.patch(
  "/:id",
  validate(addressIdSchema, "params"),
  validate(updateAddressSchema),
  AddressController.update
);

router.delete("/:id", validate(addressIdSchema, "params"), AddressController.remove);

module.exports = router;
