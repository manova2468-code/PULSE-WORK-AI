import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

const api = axios.create({
    baseURL: BASE_URL,
    withCredentials: true
});

// PRODUCT APIs
export const getTasks = async () => {
    const response = await api.get("/tasks");
    return response.data;
};

export const addTask = async (product) => {
    const response = await api.post("/tasks", product);
    return response.data;
};

export const getTaskById = async (id) => {
    const response = await api.get(`/tasks/${id}`);
    return response.data;
};

export const updateTask = async (id, product) => {
    const response = await api.put(`/tasks/${id}`, product);
    return response.data;
};

export const deleteTask = async (id) => {
    const response = await api.delete(`/tasks/${id}`);
    return response.data;
};

// USER AUTHENTICATION APIs
export const registerUser = async (user) => {
    const response = await api.post("/users/register", user);
    return response.data;
};

export const loginUser = async (user) => {
    const response = await api.post("/users/login", user);
    return response.data;
};

export const getProfile = async () => {
    const response = await api.get("/users/profile");
    return response.data;
};

export const logoutUser = async () => {
    const response = await api.post("/users/logout");
    return response.data;
};

// GEMINI AI SUMMARIZER API
export const generateAISummary = async (prompt) => {
    const response = await api.post("/ai/ask", {
        prompt
    });

    return response.data;
};