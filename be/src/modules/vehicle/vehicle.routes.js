const express = require("express");

const router = express.Router();

const controller = require("./vehicle.controller");
const protect = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/role.middleware");

router.post("/", protect, authorize("ADMIN", "OPERATOR"), controller.createVehicle);

router.get("/", protect, controller.getAllVehicles);

router.get("/:id", protect, controller.getVehicle);

router.put("/:id", protect, authorize("ADMIN"), controller.updateVehicle);

router.delete("/:id", protect, authorize("ADMIN"), controller.deleteVehicle);

module.exports = router;