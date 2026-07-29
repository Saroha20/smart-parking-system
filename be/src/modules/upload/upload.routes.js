const express = require("express");

const router = express.Router();

const upload = require("./multer");
const controller = require("./upload.controller");
const protect = require("../../middleware/auth.middleware");

router.post(
  "/image",
  protect,
  upload.single("image"),
  controller.uploadImage
);

module.exports = router;