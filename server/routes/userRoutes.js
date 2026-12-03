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

// USER REGISTRATION
router.post("/register", registerUser);

// USER LOGIN
router.post("/login", loginUser);

// GET LOGGED-IN USER PROFILE
router.get("/profile", authMiddleware, getProfile);

// USER LOGOUT
router.post("/logout", logoutUser);

// GET ALL USERS - ADMIN ONLY
router.get(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    getUsers
);

// CREATE USER - ADMIN ONLY
router.post(
    "/",
    authMiddleware,
    roleMiddleware("Admin"),
    createUser
);

// GET USER BY ID - ADMIN ONLY
router.get(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    getUserById
);

// UPDATE USER - ADMIN ONLY
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    updateUser
);

// DELETE USER - ADMIN ONLY
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("Admin"),
    deleteUser
);

export default router;