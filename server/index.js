import express from "express";
import helmet from "helmet";

const app = express();
const PORT = 5000;

app.use(helmet());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Welcome to ReUseHub Server!");
});

app.get("/products", (req, res) => {
    res.json([
        { id: 1, name: "Recycled Wooden Chair", price: 800 },
        { id: 2, name: "Second-Hand School Bag", price: 300 }
    ]);
});

const server = app.listen(PORT, "127.0.0.1", () => {
    console.log(`ReUseHub Server running at http://127.0.0.1:${PORT}`);
});

server.on("error", (error) => {
    console.error("Server Error:", error.message);
});