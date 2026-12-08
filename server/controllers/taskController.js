import Task from "../models/Task.js";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";

// GET all products
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().populate("user", "name email");

        res.status(200).json({
            success: true,
            data: tasks
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// POST - Create product with image upload
export const createTask = async (req, res) => {
    try {
        let imageUrl = "";
        let imagePublicId = "";

        // Upload image to Cloudinary
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            imageUrl = result.imageUrl;
            imagePublicId = result.imagePublicId;
        }

        // Create product in MongoDB
        const task = await Task.create({
            title: req.body.title,
            description: req.body.description,
            category: req.body.category,
            price: req.body.price,
            condition: req.body.condition,
            status: req.body.status || "Available",
            user: req.body.user,
            imageUrl,
            imagePublicId
        });

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: task
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// GET product by ID
export const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate("user", "name email");

        if (!task) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            data: task
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// PUT - Update product with optional image
export const updateTask = async (req, res) => {
    try {
        const allowedFields = [
            "title",
            "description",
            "category",
            "price",
            "condition",
            "status",
            "user"
        ];

        const updateData = {};

        // Accept only permitted fields
        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        // Upload new image if provided
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);

            updateData.imageUrl = result.imageUrl;
            updateData.imagePublicId = result.imagePublicId;
        }

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: updateData },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: task
        });

    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};


// DELETE product
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Product deleted successfully"
        });

    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};