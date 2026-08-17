const express = require("express");

const authenticateUser = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const ownerController = require("../controllers/ownerController");

const router = express.Router();

// Authentication
router.use(authenticateUser);

// OWNER only
router.use(authorizeRoles("OWNER"));

// Owner dashboard
router.get("/dashboard", ownerController.getDashboard);

// Change password
router.put(
    "/change-password",
    ownerController.changePassword
);

module.exports = router;