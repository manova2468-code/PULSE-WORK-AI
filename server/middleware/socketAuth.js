import jwt from "jsonwebtoken";

const socketAuth = (socket, next) => {
    try {
        // Get cookies from connection request
        const cookieHeader = socket.handshake.headers.cookie || "";

        // Extract JWT token
        const token = cookieHeader
            .split(";")
            .find((item) => item.trim().startsWith("token="))
            ?.trim()
            .substring(6);

        // Check token
        if (!token) {
            return next(new Error("Authentication required"));
        }

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            return next(new Error("JWT_SECRET is missing"));
        }

        // Verify JWT
        const decoded = jwt.verify(
            decodeURIComponent(token),
            process.env.JWT_SECRET
        );

        // Store authenticated user information
        socket.user = {
            id: decoded.id,
            role: decoded.role
        };

        console.log("Socket authenticated:", socket.user.id);

        next();

    } catch (error) {

        console.error("Socket authentication error:", error.message);

        next(new Error("Invalid or expired token"));
    }
};

export default socketAuth;