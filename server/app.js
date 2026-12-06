import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import aiRouter from "./routes/aiRoutes.js";
import userRouter from "./routes/userRoutes.js";
import taskRouter from "./routes/taskRoutes.js";

const app = express();

app.use(helmet());

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.use("/api/users", userRouter);
app.use("/api/tasks", taskRouter);
app.use("/api/ai", aiRouter);
app.get("/", (req, res) => {
    res.send("ReUseHub Backend Running Successfully");
});

export default app;