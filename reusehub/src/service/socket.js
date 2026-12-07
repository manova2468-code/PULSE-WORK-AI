import { io } from "socket.io-client";

// Create Socket.IO connection
const socket = io("http://localhost:5000", {
    withCredentials: true,
    autoConnect: false,
    transports: ["websocket", "polling"]
});

// Successful connection
socket.on("connect", () => {
    console.log("Connected to ReUseHub server:", socket.id);
});

// Connection error
socket.on("connect_error", (error) => {
    console.error("Socket connection error:", error.message);
});

// Disconnection
socket.on("disconnect", (reason) => {
    console.log("Disconnected from server:", reason);
});

export default socket;