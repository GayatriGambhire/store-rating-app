const bcrypt = require("bcrypt");

const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");


// ========================================
// ADMIN DASHBOARD
// ========================================

const getDashboard = async (req, res) => {
    try {
        const totalUsers = await User.count();
        const totalStores = await Store.count();
        const totalRatings = await Rating.count();

        res.status(200).json({
            totalUsers,
            totalStores,
            totalRatings,
        });
    } catch (error) {
        console.error("Dashboard error:", error);

        res.status(500).json({
            message: "Failed to load dashboard.",
        });
    }
};


// ========================================
// CREATE USER / ADMIN / OWNER
// ========================================

const createUser = async (req, res) => {
    try {
        const {
            name,
            email,
            password,
            address,
            role = "USER",
        } = req.body;

        // Check required fields
        if (!name || !email || !password || !address) {
            return res.status(400).json({
                message: "Name, email, password and address are required.",
            });
        }

        // Validate name
        if (name.length < 20 || name.length > 60) {
            return res.status(400).json({
                message: "Name must be between 20 and 60 characters.",
            });
        }

        // Validate password
        const passwordRegex =
            /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                message:
                    "Password must be 8-16 characters and contain at least one uppercase letter and one special character.",
            });
        }

        // Validate role
        const allowedRoles = ["USER", "ADMIN", "OWNER"];

        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                message: "Invalid role.",
            });
        }

        // Check existing email
        const existingUser = await User.findOne({
            where: { email },
        });

        if (existingUser) {
            return res.status(409).json({
                message: "Email is already registered.",
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            address,
            role,
        });

        res.status(201).json({
            message: "User created successfully.",
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                address: user.address,
                role: user.role,
            },
        });
    } catch (error) {
        console.error("Create user error:", error);

        res.status(500).json({
            message: "Failed to create user.",
        });
    }
};


// ========================================
// CREATE STORE
// ========================================

const createStore = async (req, res) => {
    try {
        const {
            name,
            email,
            address,
            ownerId,
        } = req.body;

        if (!name || !email || !address) {
            return res.status(400).json({
                message: "Name, email and address are required.",
            });
        }

        // If ownerId is provided, verify owner
        if (ownerId) {
            const owner = await User.findOne({
                where: {
                    id: ownerId,
                    role: "OWNER",
                },
            });

            if (!owner) {
                return res.status(400).json({
                    message: "Invalid store owner.",
                });
            }
        }

        const store = await Store.create({
            name,
            email,
            address,
            ownerId: ownerId || null,
        });

        res.status(201).json({
            message: "Store created successfully.",
            store,
        });
    } catch (error) {
        console.error("Create store error:", error);

        res.status(500).json({
            message: "Failed to create store.",
        });
    }
};


// ========================================
// GET ALL USERS
// ========================================

const getUsers = async (req, res) => {
    try {
        const {
            name,
            email,
            address,
            role,
            sortBy = "name",
            order = "asc",
        } = req.query;

        const where = {};

        // Filters
        if (name) {
            where.name = {
                [require("sequelize").Op.iLike]: `%${name}%`,
            };
        }

        if (email) {
            where.email = {
                [require("sequelize").Op.iLike]: `%${email}%`,
            };
        }

        if (address) {
            where.address = {
                [require("sequelize").Op.iLike]: `%${address}%`,
            };
        }

        if (role) {
            where.role = role;
        }

        // Allowed sorting fields
        const allowedSortFields = [
            "id",
            "name",
            "email",
            "address",
            "role",
            "createdAt",
        ];

        const safeSortBy = allowedSortFields.includes(sortBy)
            ? sortBy
            : "name";

        const safeOrder =
            order.toLowerCase() === "desc"
                ? "DESC"
                : "ASC";

        const users = await User.findAll({
            where,
            attributes: {
                exclude: ["password"],
            },
            order: [[safeSortBy, safeOrder]],
        });

        res.status(200).json({
            count: users.length,
            users,
        });
    } catch (error) {
        console.error("Get users error:", error);

        res.status(500).json({
            message: "Failed to fetch users.",
        });
    }
};


// ========================================
// GET ALL STORES
// ========================================

const getStores = async (req, res) => {
    try {
        const {
            name,
            email,
            address,
            sortBy = "name",
            order = "asc",
        } = req.query;

        const where = {};

        if (name) {
            where.name = {
                [require("sequelize").Op.iLike]: `%${name}%`,
            };
        }

        if (email) {
            where.email = {
                [require("sequelize").Op.iLike]: `%${email}%`,
            };
        }

        if (address) {
            where.address = {
                [require("sequelize").Op.iLike]: `%${address}%`,
            };
        }

        const allowedSortFields = [
            "id",
            "name",
            "email",
            "address",
            "createdAt",
        ];

        const safeSortBy = allowedSortFields.includes(sortBy)
            ? sortBy
            : "name";

        const safeOrder =
            order.toLowerCase() === "desc"
                ? "DESC"
                : "ASC";

        const stores = await Store.findAll({
            where,
            include: [
                {
                    model: Rating,
                    attributes: ["rating"],
                    required: false,
                },
            ],
            order: [[safeSortBy, safeOrder]],
        });

        // Calculate average rating
        const storesWithRating = stores.map((store) => {
            const storeData = store.toJSON();

            const ratings = storeData.Ratings || [];

            const averageRating =
                ratings.length > 0
                    ? (
                          ratings.reduce(
                              (sum, item) => sum + item.rating,
                              0
                          ) / ratings.length
                      ).toFixed(2)
                    : 0;

            delete storeData.Ratings;

            return {
                ...storeData,
                rating: Number(averageRating),
            };
        });

        res.status(200).json({
            count: storesWithRating.length,
            stores: storesWithRating,
        });
    } catch (error) {
        console.error("Get stores error:", error);

        res.status(500).json({
            message: "Failed to fetch stores.",
        });
    }
};


// ========================================
// GET USER DETAILS
// ========================================

const getUserDetails = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByPk(id, {
            attributes: {
                exclude: ["password"],
            },
            include: [
                {
                    model: Store,
                    as: "ownedStores",
                    required: false,
                    include: [
                        {
                            model: Rating,
                            required: false,
                            attributes: ["rating"],
                        },
                    ],
                },
            ],
        });

        if (!user) {
            return res.status(404).json({
                message: "User not found.",
            });
        }

        const userData = user.toJSON();

        // If user is store owner, calculate rating
        if (
            userData.role === "OWNER" &&
            userData.ownedStores
        ) {
            userData.ownedStores =
                userData.ownedStores.map((store) => {
                    const ratings = store.Ratings || [];

                    const averageRating =
                        ratings.length > 0
                            ? (
                                  ratings.reduce(
                                      (sum, item) =>
                                          sum + item.rating,
                                      0
                                  ) / ratings.length
                              ).toFixed(2)
                            : 0;

                    delete store.Ratings;

                    return {
                        ...store,
                        rating: Number(averageRating),
                    };
                });
        }

        res.status(200).json(userData);
    } catch (error) {
        console.error("Get user details error:", error);

        res.status(500).json({
            message: "Failed to fetch user details.",
        });
    }
};


module.exports = {
    getDashboard,
    createUser,
    createStore,
    getUsers,
    getStores,
    getUserDetails,
};