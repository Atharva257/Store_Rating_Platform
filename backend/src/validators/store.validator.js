const { body } = require("express-validator");

exports.createStoreValidation = [
  body("name")
    .trim()
    .notEmpty(),

  body("email")
    .isEmail(),

  body("address")
    .isLength({
      max: 400,
    }),

  body("ownerId")
    .isInt(),
];