import React, { useState } from "react";
import api from "../services/api";

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  // Get Products
  const getProducts = async () => {
    try {
      const response = await api.get("/posts");
      setProducts(
        response.data.slice(0, 10).map((item) => ({
          id: item.id,
          name: item.title,
          category: "Recycled Products",
          price: (item.id * 100).toString(),
        }))
      );
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  // Add Product
  const addProduct = async () => {
    try {
      const response = await api.post("/posts", {
        title: name,
        body: category,
        userId: 1,
      });

      const newProduct = {
        id: response.data.id,
        name,
        category,
        price,
      };

      setProducts([...products, newProduct]);

      setName("");
      setCategory("");
      setPrice("");

      alert("Product added successfully!");
    } catch (error) {
      console.error("Error adding product:", error);
    }
  };

  // Edit Product
  const editProduct = (product) => {
    setEditId(product.id);
    setName(product.name);
    setCategory(product.category);
    setPrice(product.price);
  };

  // Update Product
  const updateProduct = async (id) => {
    try {
      const response = await api.put(`/posts/${id}`, {
        title: name,
        body: category,
        userId: 1,
      });

      const updatedProduct = {
        id,
        name: response.data.title,
        category,
        price,
      };

      const updatedProducts = products.map((product) =>
        product.id === id ? updatedProduct : product
      );

      setProducts(updatedProducts);

      setEditId(null);
      setName("");
      setCategory("");
      setPrice("");

      alert("Product updated successfully!");
    } catch (error) {
      console.error("Error updating product:", error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-5">
        ♻️ ReUseHub Product Management
      </h1>

      <button
        onClick={getProducts}
        className="bg-green-600 text-white px-4 py-2 rounded mb-5"
      >
        Get Products
      </button>

      <div className="bg-white p-5 rounded-lg shadow-md max-w-lg">

        <input
          type="text"
          placeholder="Enter product name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="text"
          placeholder="Enter product category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
        />

        <input
          type="number"
          placeholder="Enter product price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 w-full mb-3 rounded"
        />

        {editId === null ? (
          <button
            onClick={addProduct}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Add Product
          </button>
        ) : (
          <button
            onClick={() => updateProduct(editId)}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Update Product
          </button>
        )}
      </div>

      <h2 className="text-xl font-bold mt-8 mb-4">
        Available Products
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-5 rounded-lg shadow"
          >
            <h3 className="font-bold">{product.name}</h3>
            <p>Category: {product.category}</p>
            <p>Price: ₹{product.price}</p>

            <button
              onClick={() => editProduct(product)}
              className="bg-yellow-500 text-white px-3 py-2 rounded mt-3"
            >
              Edit
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageProducts;