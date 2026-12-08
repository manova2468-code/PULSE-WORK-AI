import mongoose from "mongoose";

const taskSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        category: {
            type: String,
            required: true,
            trim: true
        },

        price: {
            type: Number,
            required: true,
            min: 1
        },

        condition: {
            type: String,
            enum: ["Excellent", "Good", "Fair"],
            required: true
        },

        status: {
            type: String,
            enum: ["Available", "Sold"],
            default: "Available"
        },

        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Cloudinary image HTTPS URL
        imageUrl: {
            type: String,
            default: ""
        },

        // Cloudinary public ID
        imagePublicId: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

const Task = mongoose.model("Task", taskSchema);

export default Task;