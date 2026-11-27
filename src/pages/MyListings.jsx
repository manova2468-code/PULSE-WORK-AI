
import React from "react";
import { useOutletContext } from "react-router-dom";
import TaskCard from "../components/TaskCard";

function MyListings() {

  const { products } = useOutletContext();

  const myProducts = products.filter(
    (product) => product.isMine
  );

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800">
        My Listings 📦
      </h1>

      <p className="text-gray-500 mt-2 mb-6">
        Manage the products you have listed.
      </p>

      {myProducts.length > 0 ? (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myProducts.map((product) => (
            <TaskCard
              key={product.id}
              product={product}
            />
          ))}
        </div>

      ) : (

        <div className="bg-white rounded-xl p-10 text-center shadow-sm">
          <p className="text-4xl mb-3">📦</p>
          <h2 className="text-xl font-semibold">
            No listings yet!
          </h2>
          <p className="text-gray-500 mt-2">
            Add your first second-hand product.
          </p>
        </div>

      )}

    </div>
  );
}

export default MyListings;
