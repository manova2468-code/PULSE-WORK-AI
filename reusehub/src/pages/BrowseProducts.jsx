
import React from "react";
import { useOutletContext } from "react-router-dom";
import TaskCard from "../components/TaskCard";

function BrowseProducts() {
  const { products } = useOutletContext();

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800">
        Browse Products 🛍️
      </h1>

      <p className="text-gray-500 mt-2 mb-6">
        Explore affordable second-hand and recycled products.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

        {products.length > 0 ? (
          products.map((product) => (
            <TaskCard key={product.id} product={product} />
          ))
        ) : (
          <p>No products available.</p>
        )}

      </div>
    </div>
  );
}

export default BrowseProducts;
