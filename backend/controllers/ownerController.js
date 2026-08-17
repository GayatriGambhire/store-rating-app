const bcrypt = require("bcrypt");

const User = require("../models/User");
const Store = require("../models/Store");
const Rating = require("../models/Rating");

// ========================================
// OWNER DASHBOARD
// ========================================

const getDashboard = async (req, res) => {
    try {
        const store = await Store.findOne({
            where: {
                ownerId: req.user.id,
            },
            include: [
                {
                    model: Rating,
                    required: false,
                    include: [
                        {
                            model: User,
                            attributes: ["id", "name", "email"],
                        },
                    ],
                },
            ],
        });

        if (!store) {
            return res.status(404).json({
                message: "No store found for this owner.",
            });
        }

        const storeData = store.toJSON();
        const ratings = storeData.Ratings || [];

        const averageRating =
            ratings.length > 0
                ? ratings.reduce(
                      (sum, item) => sum + item.rating,
                      0
                  ) / ratings.length
                : 0;

        const ratingUsers = ratings.map((item) => ({
            userId: item.User ? item.User.id : null,
            name: item.User ? item.User.name : null,
            email: item.User ? item.User.email : null,
            rating: item.rating,
        }));

        res.status(200).json({
            store: {
                id: storeData.id,
                name: storeData.name,
                email: storeData.email,
                address: storeData.address,
            },
            averageRating: Number(averageRating.toFixed(2)),
            totalRatings: ratings.length,
            users: ratingUsers,
        });
    } catch (error) {
        console.error("Owner dashboard error:", error);

        res.status(500).json({
            message: "Failed to load owner dashboard.",
        });
    }
};

// ========================================
// CHANGE PASSWORD
// ========================================

const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.status(400).json({
                message:
                    "Current password and new password are required.",
            });
        }

        const passwordRegex =
            /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

        if (!passwordRegex.test(newPassword)) {
            return res.status(400).json({
                message:
                    "Password must be 8-16 characters and contain at least one uppercase letter and one special character.",
            });
        }

        const owner = await User.findByPk(req.user.id);

        if (!owner) {
            return res.status(404).json({
                message: "Owner not found.",
            });
        }

        const passwordMatch = await bcrypt.compare(
            currentPassword,
            owner.password
        );

        if (!passwordMatch) {
            return res.status(401).json({
                message: "Current password is incorrect.",
            });
        }

        const hashedPassword = await bcrypt.hash(
            newPassword,
            10
        );

        owner.password = hashedPassword;

        await owner.save();

        res.status(200).json({
            message: "Password updated successfully.",
        });
    } catch (error) {
        console.error("Owner password change error:", error);

        res.status(500).json({
            message: "Failed to change password.",
        });
    }
};

module.exports = {
    getDashboard,
    changePassword,
};