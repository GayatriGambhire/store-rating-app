const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB, sequelize } = require("./config/database");

const User = require("./models/User");
const Store = require("./models/Store");
const Rating = require("./models/Rating");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");
const ownerRoutes = require("./routes/ownerRoutes");
const app = express();

// ========================================
// MIDDLEWARE
// ========================================

app.use(cors());
app.use(express.json());
app.use("/api/user", userRoutes);
app.use("/api/owner", ownerRoutes);
// ========================================
// DATABASE RELATIONSHIPS
// ========================================

User.hasMany(Rating, {
    foreignKey: "userId",
    onDelete: "CASCADE",
});

Rating.belongsTo(User, {
    foreignKey: "userId",
});

Store.hasMany(Rating, {
    foreignKey: "storeId",
    onDelete: "CASCADE",
});

Rating.belongsTo(Store, {
    foreignKey: "storeId",
});

Store.belongsTo(User, {
    foreignKey: "ownerId",
    as: "owner",
});

User.hasMany(Store, {
    foreignKey: "ownerId",
    as: "ownedStores",
});

// ========================================
// ROUTES
// ========================================

app.get("/", (req, res) => {
    res.json({
        message: "Store Rating API is running!",
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/user", userRoutes);
app.use("/api/owner", ownerRoutes);
// ========================================
// SERVER
// ========================================

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await connectDB();

        await sequelize.sync();

        console.log("Database tables synchronized!");

        app.listen(PORT, () => {
            console.log(
                `Server running on http://localhost:${PORT}`
            );
        });
    } catch (error) {
        console.error(
            "Failed to start server:",
            error.message
        );
    }
};

startServer();