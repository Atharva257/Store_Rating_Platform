const User =
  require("../models/User");

const Store =
  require("../models/Store");

const Rating =
  require("../models/Rating");

const sequelize =
  require("../config/database");

exports.dashboard =
  async (req, res) => {

  try {

    const store =
      await Store.findOne({
        where: {
          owner_id:
            req.user.id
        }
      });

    if (!store) {
      return res.status(404).json({
        success: false,
        message:
          "Store not found"
      });
    }

    const average =
      await Rating.findOne({

        attributes: [
          [
            sequelize.fn(
              "AVG",
              sequelize.col(
                "rating"
              )
            ),
            "averageRating"
          ]
        ],

        where: {
          StoreId:
            store.id
        },

        raw: true
      });

    return res.status(200).json({

      success: true,

      data: {
        storeId:
          store.id,

        storeName:
          store.name,

        averageRating:
          Number(
            average.averageRating
          ) || 0
      }

    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message:
        error.message
    });

  }
};

exports.getRatings =
  async (req, res) => {

  try {

    const store =
      await Store.findOne({
        where: {
          owner_id:
            req.user.id
        }
      });

    if (!store) {
      return res.status(404).json({
        success: false,
        message:
          "Store not found"
      });
    }

    const ratings =
      await Rating.findAll({

        where: {
          StoreId:
            store.id
        },

        include: [
          {
            model: User,

            attributes: [
              "id",
              "name",
              "email"
            ]
          }
        ]

      });

    return res.status(200).json({

      success: true,

      total:
        ratings.length,

      data:
        ratings

    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message:
        error.message
    });

  }
};