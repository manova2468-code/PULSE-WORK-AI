import React from "react";

function TaskCard({ product }) {

  return (
    <div className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition duration-300">

      {/* Product Image */}
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-48 object-cover"
      />

      <div className="p-4">

        {/* Category and Condition */}
        <div className="flex justify-between items-center">

          <span className="bg-green-100 text-green-700 text-xs px-3 py-1 rounded-full">
            {product.category}
          </span>

          <span className="text-xs text-gray-500">
            {product.condition}
          </span>

        </div>

        {/* Product Details */}
        <h3 className="text-lg font-bold text-gray-800 mt-3">
          {product.name}
        </h3>

        <p className="text-sm text-gray-500 mt-1">
          {product.description}
        </p>

        {/* Price and Status */}
        <div className="flex justify-between items-center mt-4">

          <h2 className="text-xl font-bold text-green-700">
            ₹{product.price}
          </h2>

          <span className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full">
            Available
          </span>

        </div>

        {/* Button */}
        <button className="w-full bg-green-600 text-white py-2 rounded-lg mt-4 hover:bg-green-700 transition">
          View Product
        </button>

      </div>

    </div>
  );
}

export default TaskCard;