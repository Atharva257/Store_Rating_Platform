const express =
  require("express");

const router =
  express.Router();

const authMiddleware =
  require("../middleware/auth.middleware");

const roleMiddleware =
  require("../middleware/role.middleware");

const userController =
  require("../controllers/user.controller");

const validate =
  require("../middleware/validate.middleware");

const {
  ratingValidation
} = require(
  "../validators/rating.validator"
);

router.use(authMiddleware);

router.use(
  roleMiddleware("USER")
);

router.get(
  "/stores",
  userController.getStores
);

router.post(
  "/rating",
  ratingValidation,
  validate,
  userController.submitRating
);

router.put(
  "/rating/:storeId",
  ratingValidation,
  validate,
  userController.updateRating
);

module.exports = router;