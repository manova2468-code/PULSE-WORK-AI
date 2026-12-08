import express from "express";

import {
    getTasks,
    createTask,
    getTaskById,
    updateTask,
    deleteTask
} from "../controllers/taskController.js";

import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Get all products
router.get("/", getTasks);

// Add product with image upload
router.post("/", upload.single("image"), createTask);

// Get product by ID
router.get("/:id", getTaskById);

// Update product with optional image upload
router.put("/:id", upload.single("image"), updateTask);

// Delete product
router.delete("/:id", deleteTask);

export default router;