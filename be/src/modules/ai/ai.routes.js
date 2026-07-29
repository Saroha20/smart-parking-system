const express = require("express");

const router = express.Router();

const upload = require("../upload/multer");
const protect = require("../../middleware/auth.middleware");
const controller = require("./ai.controller");

router.post(
  "/detect",
  protect,
  upload.single("image"),
  controller.detectPlate
);

module.exports = router;