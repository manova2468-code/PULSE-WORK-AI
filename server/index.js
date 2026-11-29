const express = require("express");
const helmet = require("helmet");

const app = express();

app.use(helmet());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to ReUseHub Backend!");
});

// Product route
app.get("/products", (req, res) => {
  res.json({
    message: "ReUseHub Products API",
    products: [
      {
        id: 1,
        name: "Recycled Wooden Chair",
        category: "Furniture",
        price: 800,
      },
      {
        id: 2,
        name: "Second-Hand School Bag",
        category: "Accessories",
        price: 300,
      },
    ],
  });
});

// Start server
app.listen(5000, () => {
  console.log("ReUseHub Express server running on port 5000");
});