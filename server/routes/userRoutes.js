import express from "express";

import {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser,
    registerUser,
    loginUser,
    getProfile,
    logoutUser
} from "../controllers/userController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import roleMiddleware from "../middleware/roleMiddleware.js";

const router = express.Router();

// PUBLIC ROUTES
router.post("/register", registerUser);
router.post("/login", loginUser);

// ALL LOGGED-IN USERS
router.get("/profile", authMiddleware, getProfile);
router.post("/logout", authMiddleware, logoutUser);

// ADMIN AND MEMBERS CAN VIEW USER LIST
// Only enable this if members should see all users.
router.get(
    "/",
    authMiddleware,
    roleMiddleware("Admin", "Buyer", "Seller"),
    getUsers
);

// ADMIN ONLY - CREATE USER
router.post(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    createUser
);

// ADMIN ONLY - GET USER BY ID
router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    getUserById
);

// ADMIN ONLY - UPDATE USER
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    updateUser
);

// ADMIN ONLY - DELETE USER
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    deleteUser
);

export default router;