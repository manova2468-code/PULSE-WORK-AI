import React, { useState, useEffect } from "react";
import ManageProducts from "./pages/ManageProducts.jsx";

import {
  Routes,
  Route,
  Outlet
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import BrowseProducts from "./pages/BrowseProducts";
import AddProduct from "./pages/AddProduct";
import MyListings from "./pages/MyListings";
import Orders from "./pages/Orders";
import Login from "./pages/Login";
import Register from "./pages/Register";
import AISummarizer from "./pages/AISummarizer";

// Initial marketplace products
const initialProducts = [
  {
    id: 1,
    name: "Wooden Study Table",
    category: "Furniture",
    condition: "Used - Good",
    price: 1500,
    description: "Strong wooden study table in good condition.",
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=500"
  },
  {
    id: 2,
    name: "Second Hand Bicycle",
    category: "Sports",
    condition: "Used - Excellent",
    price: 2500,
    description: "Well-maintained bicycle for daily use.",
    image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=500"
  },
  {
    id: 3,
    name: "Used Laptop",
    category: "Electronics",
    condition: "Used - Good",
    price: 12000,
    description: "Laptop suitable for students and office work.",
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
  },
  {
    id: 4,
    name: "Reusable Shopping Bag",
    category: "Eco Products",
    condition: "New",
    price: 150,
    description: "Eco-friendly reusable shopping bag.",
    image: "https://images.unsplash.com/photo-1544816155-12df9643f363?w=500"
  }
];

function WorkspaceLayout() {

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("reusehub-products");
      return saved ? JSON.parse(saved) : initialProducts;
    } catch {
      return initialProducts;
    }
  });

  // Store product data
  useEffect(() => {
    localStorage.setItem(
      "reusehub-products",
      JSON.stringify(products)
    );
  }, [products]);

  // Add new product
  const addProduct = (newProduct) => {
    setProducts((previousProducts) => [
      newProduct,
      ...previousProducts
    ]);
  };

  return (
    <div className="app-shell">

      <Navbar />

      <div className="workspace-body">

        <Sidebar />

        <main className="workspace-main">

          <Outlet
            context={{
              products,
              addProduct
            }}
          />

        </main>

      </div>

    </div>
  );
}

function App() {
  return (
    <Routes>
      {/* First page */}
      <Route path="/" element={<Register />} />

      {/* Authentication pages */}
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />

      {/* Workspace */}
      <Route element={<WorkspaceLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/browse" element={<BrowseProducts />} />
        <Route path="/products" element={<BrowseProducts />} />
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/my-listings" element={<MyListings />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/manage-products" element={<ManageProducts />} />
        <Route
  path="/ai-summarizer"
  element={<AISummarizer />}
/>
      </Route>
    </Routes>
  );
}

export default App;