const express = require("express");

const router = express.Router();

const controller = require("./dashboard.controller");
const protect = require("../../middleware/auth.middleware");

// Dashboard Summary
router.get("/", protect, controller.getDashboard);

// Revenue Analytics
router.get("/revenue", protect, controller.getRevenueAnalytics);

module.exports = router;