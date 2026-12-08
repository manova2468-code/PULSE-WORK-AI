import request from "supertest";
import app from "../app.js";
import User from "../models/User.js";
import {
    connectTestDB,
    closeTestDB
} from "./setup.js";

// Test JWT secret
process.env.JWT_SECRET = "reusehub-test-secret-key";

describe("ReUseHub Authentication API Testing", () => {

    let testEmail;

    beforeAll(async () => {
        await connectTestDB();
    });

    beforeEach(async () => {
        testEmail = `test${Date.now()}${Math.random()}@gmail.com`;
    });

    afterAll(async () => {
        await closeTestDB();
    });

    // REGISTER USER
    test("POST - Register a new user", async () => {
        const response = await request(app)
            .post("/api/users/register")
            .send({
                name: "Test Seller",
                email: testEmail,
                phone: "9876543210",
                password: "password123",
                role: "Seller"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Registration successful");
        expect(response.body.user.email).toBe(testEmail);
    });

    // REGISTER WITH MISSING FIELDS
    test("POST - Reject registration with missing fields", async () => {
        const response = await request(app)
            .post("/api/users/register")
            .send({
                name: "Test User",
                email: testEmail
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.success).toBe(false);
    });

    // DUPLICATE EMAIL
    test("POST - Reject duplicate email registration", async () => {
        const userData = {
            name: "Test Seller",
            email: testEmail,
            phone: "9876543210",
            password: "password123",
            role: "Seller"
        };

        await request(app)
            .post("/api/users/register")
            .send(userData);

        const response = await request(app)
            .post("/api/users/register")
            .send(userData);

        expect(response.statusCode).toBe(409);
        expect(response.body.message).toBe("Email already registered");
    });

    // ADMIN REGISTRATION RESTRICTION
    test("POST - Reject public Admin registration", async () => {
        const response = await request(app)
            .post("/api/users/register")
            .send({
                name: "Admin User",
                email: testEmail,
                phone: "9876543210",
                password: "password123",
                role: "Admin"
            });

        expect(response.statusCode).toBe(403);
    });

    // LOGIN SUCCESS
    test("POST - Login with valid credentials", async () => {
        await request(app)
            .post("/api/users/register")
            .send({
                name: "Test Seller",
                email: testEmail,
                phone: "9876543210",
                password: "password123",
                role: "Seller"
            });

        const response = await request(app)
            .post("/api/users/login")
            .send({
                email: testEmail,
                password: "password123"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.message).toBe("Login successful");
        expect(response.headers["set-cookie"]).toBeDefined();
    });

    // INVALID PASSWORD
    test("POST - Reject login with incorrect password", async () => {
        await request(app)
            .post("/api/users/register")
            .send({
                name: "Test Seller",
                email: testEmail,
                phone: "9876543210",
                password: "password123",
                role: "Seller"
            });

        const response = await request(app)
            .post("/api/users/login")
            .send({
                email: testEmail,
                password: "wrongpassword"
            });

        expect(response.statusCode).toBe(401);
        expect(response.body.success).toBe(false);
    });

    // UNAUTHORIZED PROFILE
    test("GET - Reject profile access without login", async () => {
        const response = await request(app)
            .get("/api/users/profile");

        expect(response.statusCode).toBe(401);
    });

    // AUTHENTICATED PROFILE
    test("GET - Retrieve logged-in user profile", async () => {
        await request(app)
            .post("/api/users/register")
            .send({
                name: "Test Seller",
                email: testEmail,
                phone: "9876543210",
                password: "password123",
                role: "Seller"
            });

        const agent = request.agent(app);

        await agent
            .post("/api/users/login")
            .send({
                email: testEmail,
                password: "password123"
            });

        const response = await agent
            .get("/api/users/profile");

        expect(response.statusCode).toBe(200);
        expect(response.body.success).toBe(true);
        expect(response.body.user.email).toBe(testEmail);
        expect(response.body.user.password).toBeUndefined();
    });

    // LOGOUT
    test("POST - Logout logged-in user", async () => {
        await request(app)
            .post("/api/users/register")
            .send({
                name: "Test Seller",
                email: testEmail,
                phone: "9876543210",
                password: "password123",
                role: "Seller"
            });

        const agent = request.agent(app);

        await agent
            .post("/api/users/login")
            .send({
                email: testEmail,
                password: "password123"
            });

        const response = await agent
            .post("/api/users/logout");

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe("Logout successful");
    });

});