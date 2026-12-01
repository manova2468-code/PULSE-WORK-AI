import Task from "../models/Task.js";

// Sanitize and allow only accepted product fields
const sanitizeTaskData = (data) => {
    const allowedFields = [
        "title",
        "description",
        "category",
        "price",
        "condition",
        "status",
        "user"
    ];

    const sanitizedData = {};

    allowedFields.forEach((field) => {
        if (data[field] !== undefined) {
            sanitizedData[field] =
                typeof data[field] === "string"
                    ? data[field].trim()
                    : data[field];
        }
    });

    return sanitizedData;
};

// GET - All products
export const getTasks = async (req, res) => {
    try {
        const tasks = await Task.find().populate("user", "name email");

        res.status(200).json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// POST - Add product
export const createTask = async (req, res) => {
    try {
        const sanitizedData = sanitizeTaskData(req.body);

        const task = await Task.create(sanitizedData);

        res.status(201).json({
            message: "Product added successfully",
            task
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// GET - One product
export const getTaskById = async (req, res) => {
    try {
        const task = await Task.findById(req.params.id)
            .populate("user", "name email");

        if (!task) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(task);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// PUT - Update product
export const updateTask = async (req, res) => {
    try {
        const sanitizedData = sanitizeTaskData(req.body);

        const task = await Task.findByIdAndUpdate(
            req.params.id,
            { $set: sanitizedData },
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            task
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// DELETE - Remove product
export const deleteTask = async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};