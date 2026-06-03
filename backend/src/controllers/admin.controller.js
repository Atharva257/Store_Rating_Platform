const User =
  require("../models/User");

const Store =
  require("../models/Store");

const Rating =
  require("../models/Rating");

const bcrypt = require("bcryptjs");
const store = require("../models/Store");
const { Op } = require("sequelize");
const sequelize = require("../config/database");

exports.dashboard =
  async (req, res) => {

  try {

    const totalUsers =
      await User.count();

    const totalStores =
      await Store.count();

    const totalRatings =
      await Rating.count();

    return res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalStores,
        totalRatings
      }
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.createUser =
  async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      address,
      role
    } = req.body;

    const existingUser =
      await User.findOne({
        where: { email }
      });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message:
          "Email already exists"
      });
    }

    const hashedPassword =
      await bcrypt.hash(
        password,
        10
      );

    const user =
      await User.create({
        name,
        email,
        password:
          hashedPassword,
        address,
        role
      });

    return res.status(201).json({
      success: true,
      data: user
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

exports.createStore = async (
  req,
  res
) => {
  try {

    const {
      name,
      email,
      address,
      ownerId,
    } = req.body;

    const owner =
      await User.findOne({
        where: {
          id: ownerId,
          role: "OWNER",
        },
      });

    if (!owner) {
      return res.status(400).json({
        success: false,
        message:
          "Store owner not found",
      });
    }

    const store =
      await Store.create({
        name,
        email,
        address,
        owner_id: ownerId,
      });

    return res.status(201).json({
      success: true,
      data: store,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

exports.getUsers = async (
  req,
  res
) => {
  try {

    const {
      page = 1,
      limit = 10,
      search = "",
      role,
      sort = "name",
      order = "ASC",
    } = req.query;

    const where = {};

    if (search) {

      where[Op.or] = [
        {
          name: {
            [Op.iLike]:
              `%${search}%`,
          },
        },
        {
          email: {
            [Op.iLike]:
              `%${search}%`,
          },
        },
        {
          address: {
            [Op.iLike]:
              `%${search}%`,
          },
        },
      ];
    }

    if (role) {
      where.role = role;
    }

    const users =
      await User.findAndCountAll({
        where,

        attributes: {
          exclude: ["password"],
        },

        limit:
          Number(limit),

        offset:
          (page - 1) * limit,

        order: [
          [sort, order],
        ],
      });

    return res.status(200).json({
      success: true,

      total:
        users.count,

      data:
        users.rows,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message:
        error.message,
    });

  }
};

exports.getUserById =
  async (req, res) => {

  try {

    const user =
      await User.findByPk(
        req.params.id,
        {
          attributes: {
            exclude: [
              "password",
            ],
          },
        }
      );

    if (!user) {
      return res.status(404).json({
        success: false,
        message:
          "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: user,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message:
        error.message,
    });

  }
};

exports.getStores =
  async (req, res) => {

  try {

    const {
      page = 1,
      limit = 10,
      search = "",
      sort = "name",
      order = "ASC",
    } = req.query;

    const where = {};

    if (search) {

      where[Op.or] = [
        {
          name: {
            [Op.iLike]:
              `%${search}%`,
          },
        },
        {
          address: {
            [Op.iLike]:
              `%${search}%`,
          },
        },
      ];
    }

    const stores =
      await Store.findAndCountAll({
        where,

        limit:
          Number(limit),

        offset:
          (page - 1) * limit,

        order: [
          [sort, order],
        ],
      });

    const result =
      await Promise.all(
        stores.rows.map(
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
                    "avgRating",
                  ],
                ],

                where: {
                  StoreId:
                    store.id,
                },

                raw: true,
              });

            return {
              ...store.toJSON(),
              rating:
                Number(
                  avg.avgRating
                ) || 0,
            };
          }
        )
      );

    return res.status(200).json({
      success: true,
      total:
        stores.count,
      data: result,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message:
        error.message,
    });

  }
};

exports.getOwners = async (req, res) => {
  try {

    const owners = await User.findAll({
      where: {
        role: "OWNER"
      },
      attributes: [
        "id",
        "name",
        "email"
      ]
    });

    return res.status(200).json({
      success: true,
      data: owners
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message
    });

  }
};