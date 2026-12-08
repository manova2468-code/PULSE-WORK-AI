import mongoose from "mongoose";

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("ReUseHub MongoDB Atlas connected successfully");
    } catch (error) {
        console.log("Database connection failed:", error.message);
        process.exit(1);
    }
}

export default connectDB;