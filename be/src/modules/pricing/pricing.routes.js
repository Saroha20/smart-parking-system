const express = require("express");

const router = express.Router();

const controller = require("./pricing.controller");

const protect = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/role.middleware");

router.post(
  "/",
  protect,
  authorize("ADMIN"),
  controller.createPricing
);

router.get(
  "/",
  protect,
  controller.getAllPricing
);

router.get(
  "/:id",
  protect,
  controller.getPricing
);

router.put(
  "/:id",
  protect,
  authorize("ADMIN"),
  controller.updatePricing
);

router.delete(
  "/:id",
  protect,
  authorize("ADMIN"),
  controller.deletePricing
);

module.exports = router;