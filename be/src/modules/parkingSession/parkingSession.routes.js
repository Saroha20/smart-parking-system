const express = require("express");

const router = express.Router();

const controller = require("./parkingSession.controller");

const protect = require("../../middleware/auth.middleware");

router.post(
  "/entry",
  protect,
  controller.vehicleEntry
);

router.post(
  "/exit",
  protect,
  controller.vehicleExit
);
router.get(
  "/active",
  protect,
  controller.getActiveSessions
);

router.get("/", protect, controller.getAllSessions);

router.get("/:id", protect, controller.getSession);

module.exports = router;