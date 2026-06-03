const User =
  require("../models/User");

const Store =
  require("../models/Store");

const Rating =
  require("../models/Rating");

const { Op } =
  require("sequelize");

const sequelize =
  require("../config/database");

exports.getStores = async (req, res) => {

  try {

    const {
      search = ""
    } = req.query;

    const where = {};

    if (search) {

      where[Op.or] = [
        {
          name: {
            [Op.iLike]:
              `%${search}%`
          }
        },
        {
          address: {
            [Op.iLike]:
              `%${search}%`
          }
        }
      ];

    }

    const stores =
      await Store.findAll({
        where
      });

    const result =
      await Promise.all(

        stores.map(
          async (store) => {

            const avg =
              await Rating.findOne({
                attributes: [
                  [
                    sequelize.fn(
                      "AVG",
                      sequelize.col(
                        "rating"
                      )
                    ),
                    "avgRating"
                  ]
                ],

                where: {
                  StoreId:
                    store.id
                },

                raw: true
              });

            const userRating =
              await Rating.findOne({
                where: {
                  StoreId:
                    store.id,

                  UserId:
                    req.user.id
                }
              });

            return {

              ...store.toJSON(),

              overallRating:
                Number(
                  avg.avgRating
                ) || 0,

              userRating:
                userRating
                  ?.rating || null
            };

          }
        )
      );

    return res.status(200).json({
      success: true,
      data: result
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message:
        error.message
    });

  }
};

exports.submitRating = async (req, res) => {
  try {

    const { storeId, rating } = req.body;

    const existing = await Rating.findOne({
      where: {
        UserId: req.user.id,
        StoreId: storeId
      }
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: "Rating already submitted"
      });
    }

    const store = await Store.findByPk(storeId);

    if (!store) {
      return res.status(404).json({
        success: false,
        message: "Store not found"
      });
    }

    const newRating = await Rating.create({
      UserId: req.user.id,
      StoreId: storeId,
      rating
    });

    return res.status(201).json({
      success: true,
      data: newRating
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.updateRating = async (req, res) => {

  try {

    const rating =
      await Rating.findOne({
        where: {

          UserId:
            req.user.id,

          StoreId:
            req.params.storeId
        }
      });

    if (!rating) {

      return res.status(404).json({
        success: false,
        message:
          "Rating not found"
      });

    }

    rating.rating =
      req.body.rating;

    await rating.save();

    return res.status(200).json({
      success: true,
      data: rating
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message:
        error.message
    });

  }
};