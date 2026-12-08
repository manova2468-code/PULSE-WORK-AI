import request from "supertest";
import app from "../app.js";

import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

import Task from "../models/Task.js";
import User from "../models/User.js";

let testUser;

beforeAll(async () => {
    await connectTestDB();

    testUser = await User.create({
        name: "Test Seller",
        email: "testseller@example.com",
        phone: "9876543210",
        password: "password123",
        role: "Seller"
    });
});

beforeEach(async () => {
    await Task.deleteMany({});
});

afterAll(async () => {
    await closeTestDB();
});

describe("ReUseHub Task CRUD API Testing", () => {

    const newProduct = () => ({
        title: "Recycled Wooden Chair",
        description: "Good condition wooden chair",
        category: "Furniture",
        price: 800,
        condition: "Good",
        status: "Available",
        user: testUser._id.toString()
    });

    // TEST 1: GET ALL PRODUCTS
    test("GET - Retrieve all products", async () => {
        const response = await request(app)
            .get("/api/tasks");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(Array.isArray(response.body.data)).toBe(true);
    });

    // TEST 2: CREATE PRODUCT
    test("POST - Create a new product", async () => {
        const response = await request(app)
            .post("/api/tasks")
            .send(newProduct());

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Product created successfully");
        expect(response.body.data.title).toBe("Recycled Wooden Chair");
    });

    // TEST 3: GET PRODUCT BY ID
    test("GET - Retrieve product by ID", async () => {
        const createdProduct = await Task.create(newProduct());

        const response = await request(app)
            .get(`/api/tasks/${createdProduct._id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.title).toBe("Recycled Wooden Chair");
    });

    // TEST 4: UPDATE PRODUCT
    test("PUT - Update product details", async () => {
        const createdProduct = await Task.create(newProduct());

        const response = await request(app)
            .put(`/api/tasks/${createdProduct._id}`)
            .send({
                title: "Updated Wooden Chair",
                price: 1200
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.data.title).toBe("Updated Wooden Chair");
    });

    // TEST 5: DELETE PRODUCT
    test("DELETE - Delete product", async () => {
        const createdProduct = await Task.create(newProduct());

        const response = await request(app)
            .delete(`/api/tasks/${createdProduct._id}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Product deleted successfully");

        const deletedProduct = await Task.findById(createdProduct._id);

        expect(deletedProduct).toBeNull();
    });

});