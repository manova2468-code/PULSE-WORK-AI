import "dotenv/config";

import { createServer } from "node:http";
import { Server } from "socket.io";

import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";
import logger from "./utils/logger.js";

const PORT = process.env.PORT || 5000;

// Create HTTP server
const server = createServer(app);

// Attach Socket.IO
const io = new Server(server, {
    cors: {
        origin: [
            "http://localhost:5173",
            "http://localhost:5174"
        ],
        credentials: true,
        methods: ["GET", "POST"]
    }
});

// Make Socket.IO available inside Express controllers
app.set("io", io);

// Authenticate socket connections using JWT
io.use(socketAuth);

// Handle socket connections
io.on("connection", (socket) => {

    const user = socket.user;

    console.log("User connected:", socket.id);

    logger.info("SOCKET_CONNECTED", {
        userId: user.id,
        socketId: socket.id,
        role: user.role
    });

    // Join a private room for this user
    socket.join(`user:${user.id}`);

    // Join a shared workspace room
    socket.join("workspace");

    console.log(`User ${user.id} joined workspace`);

    // Handle disconnection
    socket.on("disconnect", (reason) => {

        console.log("User disconnected:", socket.id);

        logger.info("SOCKET_DISCONNECTED", {
            userId: user.id,
            socketId: socket.id,
            reason
        });

    });

});

// Start backend server
async function startServer() {

    try {

        await connectDB();

        server.listen(PORT, () => {

            console.log(`ReUseHub server running at http://localhost:${PORT}`);

            logger.info("SERVER_STARTED", {
                port: PORT
            });

        });

    } catch (error) {

        console.error("Server startup failed:", error.message);

        logger.error("SERVER_START_FAILED", {
            error: error.message
        });

        process.exit(1);

    }

}

startServer();