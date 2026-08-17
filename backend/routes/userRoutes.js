const express = require("express");

const authenticateUser = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
    getStores,
    submitRating,
    updateRating,
    changePassword,
} = require("../controllers/userController");

const router = express.Router();

// All user routes require login
router.use(authenticateUser);

// Only normal users can access these routes
router.use(authorizeRoles("USER"));

// Get stores
router.get("/stores", getStores);

// Submit rating
router.post("/ratings", submitRating);

// Update rating
router.put("/ratings/:ratingId", updateRating);

// Change password
router.put("/change-password", changePassword);

module.exports = router;