const express = require("express");

const router = express.Router();

const authController = require("./auth.controller");
const validate = require("../../middleware/validate.middleware");
const authenticate = require("../../middleware/auth.middleware");

const {
  registerSchema,
  loginSchema,
  changePasswordSchema,
} = require("./auth.validation");

router.post(
  "/register",
  validate(registerSchema),
  authController.register
);

router.post(
  "/login",
  validate(loginSchema),
  authController.login
);

router.get(
  "/me",
  authenticate,
  authController.getProfile
);

router.put(
  "/change-password",
  authenticate,
  validate(changePasswordSchema),
  authController.changePassword
);

module.exports = router;