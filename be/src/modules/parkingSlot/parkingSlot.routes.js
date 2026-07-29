const express = require("express");

const router = express.Router();

const controller = require("./parkingSlot.controller");
const protect = require("../../middleware/auth.middleware");
const authorize = require("../../middleware/role.middleware");

router.post("/", protect, authorize("ADMIN"), controller.createSlot);

router.get("/", protect, controller.getAllSlots);

router.get("/:id", protect, controller.getSlot);

router.put("/:id", protect, authorize("ADMIN"), controller.updateSlot);

router.delete("/:id", protect, authorize("ADMIN"), controller.deleteSlot);

module.exports = router;