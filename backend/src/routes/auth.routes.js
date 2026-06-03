const express = require("express");

const router = express.Router();

const authController =
  require(
    "../controllers/auth.controller"
  );

const authMiddleware =
  require(
    "../middleware/auth.middleware"
  );

const validate =
  require(
    "../middleware/validate.middleware"
  );

const {
  registerValidation,
  changePasswordValidation
} = require(
  "../validators/auth.validator"
);

router.post(
  "/register",
  registerValidation,
  validate,
  authController.register
);

router.post(
  "/login",
  authController.login
);

router.get(
  "/profile",
  authMiddleware,
  authController.getProfile
);

router.put(
  "/change-password",
  authMiddleware,
  changePasswordValidation,
  validate,
  authController.changePassword
);

module.exports = router;