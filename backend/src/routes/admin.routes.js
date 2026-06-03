const express = require("express");

const router = express.Router();

const authMiddleware =
  require("../middleware/auth.middleware");

const roleMiddleware =
  require("../middleware/role.middleware");

const adminController =
  require("../controllers/admin.controller");

const {
  createUserValidation,
} = require("../validators/user.validator");

const {
  createStoreValidation,
} = require("../validators/store.validator");

const validate =
  require("../middleware/validate.middleware");

router.use(authMiddleware);

router.use(
  roleMiddleware("ADMIN")
);

router.get(
  "/dashboard",
  adminController.dashboard
);

router.post(
  "/users",
  createUserValidation,
  validate,
  adminController.createUser
);

router.get(
  "/users",
  adminController.getUsers
);

router.get(
  "/users/:id",
  adminController.getUserById
);

router.post(
  "/stores",
  createStoreValidation,
  validate,
  adminController.createStore
);

router.get(
  "/stores",
  adminController.getStores
);

router.get(
  "/owners",
  adminController.getOwners
);

module.exports = router;