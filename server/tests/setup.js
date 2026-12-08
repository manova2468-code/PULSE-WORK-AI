import "dotenv/config";
import mongoose from "mongoose";

export const connectTestDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_TEST_URI);
        console.log("MongoDB Atlas Test Database Connected");
    } catch (error) {
        console.error("Database connection failed:", error.message);
        throw error;
    }
};

export const clearTestDB = async () => {
    const collections = mongoose.connection.collections;

    for (const key in collections) {
        await collections[key].deleteMany({});
    }
};

export const closeTestDB = async () => {
    await mongoose.disconnect();
    console.log("MongoDB Atlas Test Database Disconnected");
};