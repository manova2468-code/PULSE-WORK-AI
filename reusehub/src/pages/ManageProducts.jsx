import React, { useState, useEffect } from "react";

import {
    getTasks,
    addTask,
    updateTask,
    deleteTask
} from "../service/taskService";

function ManageProducts() {

    const [products, setProducts] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "",
        price: "",
        condition: "Good",
        user: ""
    });

    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(false);


   // GET - Fetch all products
const fetchProducts = async () => {
    try {
        setLoading(true);

        const response = await getTasks();

        console.log("API Response:", response);

        let productList = [];

        if (Array.isArray(response)) {
            productList = response;
        } 
        else if (Array.isArray(response?.data)) {
            productList = response.data;
        } 
        else if (Array.isArray(response?.data?.data)) {
            productList = response.data.data;
        }

        setProducts(productList);

    } catch (error) {
        console.error("Error fetching products:", error);
        setProducts([]);

        alert(
            error.response?.data?.message ||
            "Unable to fetch products"
        );

    } finally {
        setLoading(false);
    }
};

    useEffect(() => {
        fetchProducts();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Reset form
    const resetForm = () => {
        setFormData({
            title: "",
            description: "",
            category: "",
            price: "",
            condition: "Good",
            user: ""
        });
        setEditId(null);
    };

    // POST - Add product / PUT - Update product
    const handleSubmit = async (e) => {
        e.preventDefault();

        const productData = {
            title: formData.title.trim(),
            description: formData.description.trim(),
            category: formData.category.trim(),
            price: Number(formData.price),
            condition: formData.condition,
            user: formData.user.trim()
        };

        if (
            !productData.title ||
            !productData.description ||
            !productData.category ||
            !productData.user ||
            !Number.isFinite(productData.price) ||
            productData.price < 1
        ) {
            alert("Please enter valid product details");
            return;
        }

        try {
            if (editId) {
                await updateTask(editId, productData);
                alert("Product updated successfully");
            } else {
                await addTask(productData);
                alert("Product added successfully");
            }

            resetForm();
            await fetchProducts();

        } catch (error) {
            console.error("Save error:", error);
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    // Edit product
    const handleEdit = (product) => {
        setFormData({
            title: product.title || "",
            description: product.description || "",
            category: product.category || "",
            price: String(product.price ?? ""),
            condition: product.condition || "Good",
            user: product.user?._id || product.user || ""
        });

        setEditId(product._id);
    };

    // Cancel update
    const handleCancel = () => {
        resetForm();
    };

    // DELETE - Remove product
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmDelete) return;

        try {
            await deleteTask(id);
            alert("Product deleted successfully");
            await fetchProducts();
        } catch (error) {
            console.error("Delete error:", error);
            alert(error.response?.data?.message || "Error deleting product");
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 p-6">

            <div className="mx-auto max-w-6xl">

                <h1 className="mb-6 text-3xl font-bold text-gray-800">
                    ReUseHub - Manage Products
                </h1>

                {/* Product Form */}
                <div className="mb-8 rounded-lg bg-white p-6 shadow">

                    <h2 className="mb-5 text-xl font-semibold">
                        {editId ? "Update Product" : "Add New Product"}
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">

                        <input
                            type="text"
                            name="title"
                            placeholder="Product Name"
                            value={formData.title}
                            onChange={handleChange}
                            maxLength="100"
                            required
                            className="w-full rounded border p-3"
                        />

                        <textarea
                            name="description"
                            placeholder="Product Description"
                            value={formData.description}
                            onChange={handleChange}
                            maxLength="1000"
                            required
                            className="w-full rounded border p-3"
                        />

                        <input
                            type="text"
                            name="category"
                            placeholder="Category (Furniture, Electronics...)"
                            value={formData.category}
                            onChange={handleChange}
                            maxLength="50"
                            required
                            className="w-full rounded border p-3"
                        />

                        <input
                            type="number"
                            name="price"
                            placeholder="Price in Rupees"
                            value={formData.price}
                            onChange={handleChange}
                            min="1"
                            required
                            className="w-full rounded border p-3"
                        />

                        <select
                            name="condition"
                            value={formData.condition}
                            onChange={handleChange}
                            className="w-full rounded border p-3"
                        >
                            <option value="Excellent">Excellent</option>
                            <option value="Good">Good</option>
                            <option value="Fair">Fair</option>
                        </select>

                        <input
                            type="text"
                            name="user"
                            placeholder="Seller MongoDB User ID"
                            value={formData.user}
                            onChange={handleChange}
                            required
                            className="w-full rounded border p-3"
                        />

                        <div className="flex gap-3">

                            <button
                                type="submit"
                                className="rounded bg-green-600 px-6 py-3 text-white hover:bg-green-700"
                            >
                                {editId ? "Update Product" : "Add Product"}
                            </button>

                            {editId && (
                                <button
                                    type="button"
                                    onClick={handleCancel}
                                    className="rounded bg-gray-500 px-6 py-3 text-white"
                                >
                                    Cancel
                                </button>
                            )}

                        </div>
                    </form>
                </div>

                {/* Product List */}
                <div className="rounded-lg bg-white p-6 shadow">

                    <h2 className="mb-5 text-xl font-semibold">
                        Available Products
                    </h2>

                    {loading ? (
                        <p>Loading products...</p>
                    ) : products.length === 0 ? (
                        <p>No products found.</p>
                    ) : (

                        <div className="overflow-x-auto">

                            <table className="w-full border-collapse border">

                                <thead className="bg-gray-200">
                                    <tr>
                                        <th className="border p-3">Product</th>
                                        <th className="border p-3">Category</th>
                                        <th className="border p-3">Price</th>
                                        <th className="border p-3">Condition</th>
                                        <th className="border p-3">Seller</th>
                                        <th className="border p-3">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {products.map((product) => (

                                        <tr key={product._id}>

                                            <td className="border p-3">
                                                {product.title}
                                            </td>

                                            <td className="border p-3">
                                                {product.category}
                                            </td>

                                            <td className="border p-3">
                                                ₹{product.price}
                                            </td>

                                            <td className="border p-3">
                                                {product.condition}
                                            </td>

                                            <td className="border p-3">
                                                {product.user?.name || "Seller"}
                                            </td>

                                            <td className="border p-3">
                                                <div className="flex gap-2">

                                                    <button
                                                        onClick={() => handleEdit(product)}
                                                        className="rounded bg-blue-600 px-3 py-2 text-white"
                                                    >
                                                        Edit
                                                    </button>

                                                    <button
                                                        onClick={() => handleDelete(product._id)}
                                                        className="rounded bg-red-600 px-3 py-2 text-white"
                                                    >
                                                        Delete
                                                    </button>

                                                </div>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>

                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default ManageProducts;