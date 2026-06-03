const { DataTypes } = require("sequelize");
const sequelize = require("../config/database");

const Store = sequelize.define(
  "Store",
  {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },

    address: {
      type: DataTypes.STRING(400),
      allowNull: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = Store;