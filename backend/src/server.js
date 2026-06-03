require("dotenv").config();

const app = require("./app");

const sequelize = require("./config/database");

const PORT = process.env.PORT || 5000;

sequelize
  .sync()
  .then(() => {
    console.log("Database Connected");

    app.listen(PORT, () => {
      console.log(
        `Server Running on ${PORT}`
      );
    });
  })
  .catch(console.error);