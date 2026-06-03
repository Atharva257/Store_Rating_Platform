const { body } = require("express-validator");

exports.registerValidation = [
  body("name")
    .trim()
    .isLength({
      min: 20,
      max: 60,
    }),

  body("email")
    .isEmail(),

  body("address")
    .isLength({
      max: 400,
    }),

  body("password")
    .matches(
      /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/
    ),
];

exports.changePasswordValidation = [
  body("oldPassword")
    .notEmpty(),

  body("newPassword")
    .matches(
      /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/
    )
];