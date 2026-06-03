const { body } =
  require("express-validator");

exports.ratingValidation = [

  body("storeId")
    .isInt()
    .withMessage("Valid storeId is required"),  

  body("rating")
    .isInt({
      min: 1,
      max: 5
    })
    .withMessage(
      "Rating must be between 1 and 5")

];