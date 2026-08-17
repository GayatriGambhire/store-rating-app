const bcrypt = require("bcrypt");
const { Op } = require("sequelize");

const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

// ========================================
// GET ALL STORES
// ========================================

const getStores = async (req, res) => {
    try {
        const {
            search = "",
            sortBy = "name",
            order = "asc",
        } = req.query;

        const where = {};

        // Search by store name or address
        if (search) {
            where[Op.or] = [
                {
                    name: {
                        [Op.iLike]: `%${search}%`,
                    },
                },
                {
                    address: {
                        [Op.iLike]: `%${search}%`,
                    },
                },
            ];
        }

        // Allowed sorting fields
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
                    attributes: ["id", "rating", "userId"],
                    required: false,
                },
            ],

            order: [[safeSortBy, safeOrder]],
        });

        const result = stores.map((store) => {
            const storeData = store.toJSON();

            const ratings = storeData.Ratings || [];

            // Calculate overall rating
            const averageRating =
                ratings.length > 0
                    ? ratings.reduce(
                          (sum, item) => sum + item.rating,
                          0
                      ) / ratings.length
                    : 0;

            // Find current user's rating
            const userRating = ratings.find(
                (item) => item.userId === req.user.id
            );

            delete storeData.Ratings;

            return {
                id: storeData.id,
                name: storeData.name,
                email: storeData.email,
                address: storeData.address,

                overallRating: Number(
                    averageRating.toFixed(2)
                ),

                userRating: userRating
                    ? userRating.rating
                    : null,

                ratingId: userRating
                    ? userRating.id
                    : null,
            };
        });

        res.status(200).json({
            count: result.length,
            stores: result,
        });

    } catch (error) {
        console.error("Get stores error:", error);

        res.status(500).json({
            message: "Failed to fetch stores.",
        });
    }
};


// ========================================
// SUBMIT RATING
// ========================================

const submitRating = async (req, res) => {
    try {
        const { storeId, rating } = req.body;

        if (!storeId || rating === undefined) {
            return res.status(400).json({
                message: "Store ID and rating are required.",
            });
        }

        const numericRating = Number(rating);

        // Rating must be 1 to 5
        if (
            !Number.isInteger(numericRating) ||
            numericRating < 1 ||
            numericRating > 5
        ) {
            return res.status(400).json({
                message:
                    "Rating must be an integer between 1 and 5.",
            });
        }

        // Check store
        const store = await Store.findByPk(storeId);

        if (!store) {
            return res.status(404).json({
                message: "Store not found.",
            });
        }

        // Check existing rating
        const existingRating = await Rating.findOne({
            where: {
                userId: req.user.id,
                storeId: storeId,
            },
        });

        if (existingRating) {
            return res.status(409).json({
                message:
                    "You have already rated this store. Use the update option.",
            });
        }

        const newRating = await Rating.create({
            userId: req.user.id,
            storeId: storeId,
            rating: numericRating,
        });

        res.status(201).json({
            message: "Rating submitted successfully.",
            rating: newRating,
        });

    } catch (error) {
        console.error("Submit rating error:", error);

        res.status(500).json({
            message: "Failed to submit rating.",
        });
    }
};


// ========================================
// UPDATE RATING
// ========================================

const updateRating = async (req, res) => {
    try {
        const { ratingId } = req.params;
        const { rating } = req.body;

        if (rating === undefined) {
            return res.status(400).json({
                message: "Rating is required.",
            });
        }

        const numericRating = Number(rating);

        // Rating must be 1 to 5
        if (
            !Number.isInteger(numericRating) ||
            numericRating < 1 ||
            numericRating > 5
        ) {
            return res.status(400).json({
                message:
                    "Rating must be an integer between 1 and 5.",
            });
        }

        // Find user's own rating
        const existingRating = await Rating.findOne({
            where: {
                id: ratingId,
                userId: req.user.id,
            },
        });

        if (!existingRating) {
            return res.status(404).json({
                message: "Rating not found.",
            });
        }

        existingRating.rating = numericRating;

        await existingRating.save();

        res.status(200).json({
            message: "Rating updated successfully.",
            rating: existingRating,
        });

    } catch (error) {
        console.error("Update rating error:", error);

        res.status(500).json({
            message: "Failed to update rating.",
        });
    }
};


// ========================================
// CHANGE PASSWORD
// ========================================

const changePassword = async (req, res) => {
    try {
        const {
            currentPassword,
            newPassword,
        } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message:
                    "Current password and new password are required.",
            });
        }

        // Password validation
        const passwordRegex =
            /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({
                message:
                    "Password must be 8-16 characters and contain at least one uppercase letter and one special character.",
            });
        }

        const user = await User.findByPk(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found.",
            });
        }

        // Check current password
        const passwordMatch = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Current password is incorrect.",
            });
        }

        // Hash new password
        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        user.password = hashedPassword;

        await user.save();

        res.status(200).json({
            message: "Password updated successfully.",
        });

    } catch (error) {
        console.error("Change password error:", error);

        res.status(500).json({
            message: "Failed to change password.",
        });
    }
};


// ========================================
// EXPORT
// ========================================

module.exports = {
    getStores,
    submitRating,
    updateRating,
    changePassword,
};