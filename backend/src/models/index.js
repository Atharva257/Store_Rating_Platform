const User = require("./User");
const Store = require("./Store");
const Rating = require("./Rating");

User.hasMany(Rating);
Rating.belongsTo(User);

Store.hasMany(Rating);
Rating.belongsTo(Store);

User.hasMany(Store, {
  foreignKey: "owner_id",
});

Store.belongsTo(User, {
  foreignKey: "owner_id",
});

module.exports = {
  User,
  Store,
  Rating,
};