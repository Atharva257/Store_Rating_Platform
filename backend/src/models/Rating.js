const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Rating = sequelize.define("Rating", {
  rating: {
    type: DataTypes.INTEGER,

    validate: {
      min: 1,
      max: 5,
    },
  },
});

module.exports = Rating;