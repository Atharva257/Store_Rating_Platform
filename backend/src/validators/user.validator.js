const { body } =
  require("express-validator");

exports.createUserValidation = [

  body("name")
    .isLength({
      min: 20,
      max: 60
    }),

  body("email")
    .isEmail(),

  body("address")
    .isLength({
      max: 400
    }),

  body("role")
    .isIn([
      "ADMIN",
      "USER",
      "OWNER"
    ]),

  body("password")
    .matches(
      /^(?=.*[A-Z])(?=.*[!@#$%^&*]).{8,16}$/
    )
];