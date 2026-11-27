import React, { useState, useEffect } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import TaskCard from "./components/TaskCard";

// Initial Product Data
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
  },
  {
    id: 5,
    name: "Wooden Chair",
    category: "Furniture",
    condition: "Used - Good",
    price: 800,
    description: "Comfortable wooden chair for home use.",
    image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=500"
  },
  {
    id: 6,
    name: "Used Camera",
    category: "Electronics",
    condition: "Used - Excellent",
    price: 6500,
    description: "Good quality camera for photography lovers.",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500"
  }
];

function App() {

  const [activePage, setActivePage] = useState("Dashboard");

  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem("reusehub-products");
      return saved ? JSON.parse(saved) : initialProducts;
    } catch {
      return initialProducts;
    }
  });

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");

  // Save products using useEffect
  useEffect(() => {
    localStorage.setItem(
      "reusehub-products",
      JSON.stringify(products)
    );
  }, [products]);

  // Search and category filtering
  const filteredProducts = products.filter((product) => {

    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  // Dashboard Statistics
  const stats = [
    {
      title: "Total Products",
      value: products.length,
      icon: "📦"
    },
    {
      title: "Orders",
      value: 24,
      icon: "🛒"
    },
    {
      title: "Recycled Items",
      value: 18,
      icon: "♻️"
    },
    {
      title: "Community Members",
      value: 120,
      icon: "👥"
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <Navbar />

      <div className="flex flex-col md:flex-row">

        {/* Sidebar */}
        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
        />

        {/* Main Dashboard */}
        <main className="flex-1 p-5 md:p-8">

          {/* Welcome Section */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800">
              Welcome to ReUseHub! 🌱
            </h1>

            <p className="text-gray-500 mt-2">
              Discover, reuse and give products a second life.
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">

            {stats.map((stat) => (
              <div
                key={stat.title}
                className="bg-white p-5 rounded-xl shadow-sm flex justify-between items-center"
              >
                <div>
                  <p className="text-gray-500 text-sm">
                    {stat.title}
                  </p>

                  <h2 className="text-3xl font-bold mt-2 text-gray-800">
                    {stat.value}
                  </h2>
                </div>

                <div className="bg-green-100 p-3 rounded-xl text-2xl">
                  {stat.icon}
                </div>
              </div>
            ))}

          </div>

          {/* Product Heading and Search */}
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">

            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                {activePage === "Dashboard"
                  ? "Featured Products"
                  : activePage}
              </h2>

              <p className="text-gray-500 mt-1">
                Find quality second-hand and recycled products.
              </p>
            </div>

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-green-500"
            />

          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3 mb-6">

            {[
              "All",
              "Furniture",
              "Electronics",
              "Sports",
              "Eco Products"
            ].map((item) => (
              <button
                key={item}
                onClick={() => setCategory(item)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  category === item
                    ? "bg-green-600 text-white"
                    : "bg-white text-gray-600 border hover:bg-green-50"
                }`}
              >
                {item}
              </button>
            ))}

          </div>

          {/* Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {filteredProducts.length > 0 ? (

              filteredProducts.map((product) => (
                <TaskCard
                  key={product.id}
                  product={product}
                />
              ))

            ) : (

              <p className="text-gray-500 col-span-full text-center py-10">
                No products found!
              </p>

            )}

          </div>

        </main>
      </div>
    </div>
  );
}

export default App;