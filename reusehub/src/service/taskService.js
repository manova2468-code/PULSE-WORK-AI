import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

// GET - Get all products
export const getTasks = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

// POST - Add product with image
export const addTask = async (product) => {
    const response = await axios.post(API_URL, product);
    return response.data;
};

// GET - Get product by ID
export const getTaskById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

// PUT - Update product with optional image
export const updateTask = async (id, product) => {
    const response = await axios.put(`${API_URL}/${id}`, product);
    return response.data;
};

// DELETE - Delete product
export const deleteTask = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};