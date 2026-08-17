const express = require("express");

const authenticateUser = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const {
    getDashboard,
    createUser,
    createStore,
    getUsers,
    getStores,
    getUserDetails,
} = require("../controllers/adminController");

const router = express.Router();

// All routes below require ADMIN role
router.use(authenticateUser);
router.use(authorizeRoles("ADMIN"));

// Dashboard
router.get("/dashboard", getDashboard);

// Create users/admin/owners
router.post("/users", createUser);

// Create store
router.post("/stores", createStore);

// Get users
router.get("/users", getUsers);

// Get stores
router.get("/stores", getStores);

// Get user details
router.get("/users/:id", getUserDetails);

module.exports = router;