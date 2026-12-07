import React, { useState } from "react";
import { useOutletContext, useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import TaskCard from "../components/TaskCard";

function BrowseProducts() {
    const { products = [] } = useOutletContext();

    const [searchParams, setSearchParams] = useSearchParams();

    const searchTerm = searchParams.get("search") || "";

    // Filter states
    const [showFilters, setShowFilters] = useState(false);
    const [category, setCategory] = useState("All");
    const [condition, setCondition] = useState("All");
    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");
    const [sortBy, setSortBy] = useState("");

    // Search handler
    const handleSearch = (e) => {
        const value = e.target.value;

        setSearchParams(
            value ? { search: value } : {},
            { replace: true }
        );
    };

    // Apply search and filters
    let filteredProducts = products.filter((product) => {
        const searchText = searchTerm.toLowerCase().trim();

        const name = (product.name || "").toLowerCase();
        const productCategory = (product.category || "").toLowerCase();
        const description = (product.description || "").toLowerCase();
        const productCondition = (product.condition || "").toLowerCase();

        const matchesSearch =
            !searchText ||
            name.includes(searchText) ||
            productCategory.includes(searchText) ||
            description.includes(searchText);

        const matchesCategory =
            category === "All" ||
            productCategory === category.toLowerCase();

        const matchesCondition =
            condition === "All" ||
            productCondition === condition.toLowerCase();

        const price = Number(product.price) || 0;

        const matchesMinPrice =
            minPrice === "" || price >= Number(minPrice);

        const matchesMaxPrice =
            maxPrice === "" || price <= Number(maxPrice);

        return (
            matchesSearch &&
            matchesCategory &&
            matchesCondition &&
            matchesMinPrice &&
            matchesMaxPrice
        );
    });

    // Sorting
    if (sortBy === "lowToHigh") {
        filteredProducts.sort(
            (a, b) => Number(a.price) - Number(b.price)
        );
    }

    if (sortBy === "highToLow") {
        filteredProducts.sort(
            (a, b) => Number(b.price) - Number(a.price)
        );
    }

    // Reset filters
    const clearFilters = () => {
        setCategory("All");
        setCondition("All");
        setMinPrice("");
        setMaxPrice("");
        setSortBy("");
    };

    return (
        <div className="browse-page">

            <header className="page-heading">
                <div>
                    <span className="eyebrow">Marketplace</span>
                    <h1>Browse products</h1>
                    <p>Thoughtful finds, ready for a second life.</p>
                </div>
            </header>

            {/* Search and Filter Toolbar */}
            <div className="browse-toolbar surface-card">

                <label className="search-field">
                    <Search size={18} />

                    <input
                        type="search"
                        placeholder="Search by name or category"
                        value={searchTerm}
                        onChange={handleSearch}
                    />
                </label>

                <button
                    className="filter-button"
                    onClick={() => setShowFilters(!showFilters)}
                    type="button"
                >
                    <SlidersHorizontal size={17} />
                    Filters
                </button>

            </div>

            {/* Filter Panel */}
            {showFilters && (
                <div className="surface-card filter-panel">

                    <h3>Filter Products</h3>

                    <div className="filter-options">

                        {/* Category */}
                        <div className="filter-group">
                            <label>Category</label>

                            <select
                                value={category}
                                onChange={(e) => setCategory(e.target.value)}
                            >
                                <option value="All">All Categories</option>
                                <option value="Furniture">Furniture</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Sports">Sports</option>
                                <option value="Eco Products">Eco Products</option>
                            </select>
                        </div>

                        {/* Condition */}
                        <div className="filter-group">
                            <label>Condition</label>

                            <select
                                value={condition}
                                onChange={(e) => setCondition(e.target.value)}
                            >
                                <option value="All">All Conditions</option>
                                <option value="New">New</option>
                                <option value="Used - Good">Used - Good</option>
                                <option value="Used - Excellent">Used - Excellent</option>
                            </select>
                        </div>

                        {/* Minimum Price */}
                        <div className="filter-group">
                            <label>Minimum Price (₹)</label>

                            <input
                                type="number"
                                placeholder="Min price"
                                min="0"
                                value={minPrice}
                                onChange={(e) => setMinPrice(e.target.value)}
                            />
                        </div>

                        {/* Maximum Price */}
                        <div className="filter-group">
                            <label>Maximum Price (₹)</label>

                            <input
                                type="number"
                                placeholder="Max price"
                                min="0"
                                value={maxPrice}
                                onChange={(e) => setMaxPrice(e.target.value)}
                            />
                        </div>

                        {/* Sorting */}
                        <div className="filter-group">
                            <label>Sort By</label>

                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                            >
                                <option value="">Default</option>
                                <option value="lowToHigh">
                                    Price: Low to High
                                </option>
                                <option value="highToLow">
                                    Price: High to Low
                                </option>
                            </select>
                        </div>

                    </div>

                    <button
                        className="filter-button"
                        onClick={clearFilters}
                        type="button"
                    >
                        Clear Filters
                    </button>

                </div>
            )}

            {/* Product Count */}
            <p className="product-count">
                Showing {filteredProducts.length} products
            </p>

            {/* Product Grid */}
            <div className="product-grid">

                {filteredProducts.length > 0 ? (

                    filteredProducts.map((product) => (
                        <TaskCard
                            key={product._id || product.id}
                            product={product}
                        />
                    ))

                ) : (

                    <div className="empty-state">
                        <h3>No products found</h3>
                        <p>
                            Try changing your search or filter options.
                        </p>
                    </div>

                )}

            </div>

        </div>
    );
}

export default BrowseProducts;