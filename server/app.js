import express from "express";
import helmet from "helmet";
import cors from "cors";

import errorHandler from "./middleware/errorMiddleware.js";
import userRouter from "./routes/userRoutes.js";
import taskRouter from "./routes/taskRoutes.js";

const app = express();

// CORS configuration
app.use(cors({
    origin: "http://localhost:5173"
}));

// Read JSON data from request body
app.use(express.json());

// Use Helmet middleware for security
app.use(helmet());

// User API routes
app.use("/api/users", userRouter);

// Product API routes
app.use("/api/tasks", taskRouter);

// Simple API route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to ReUseHub API"
    });
});

// Global error middleware
app.use(errorHandler);

export default app;