
import React from "react";
import { useOutletContext } from "react-router-dom";

function Dashboard() {
  const { products } = useOutletContext();

  const stats = [
    { title: "Total Products", value: products.length, icon: "📦" },
    { title: "Orders", value: 24, icon: "🛒" },
    { title: "Recycled Items", value: 18, icon: "♻️" },
    { title: "Community Members", value: 120, icon: "👥" }
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800">
        Welcome to ReUseHub! 🌱
      </h1>

      <p className="text-gray-500 mt-2 mb-8">
        Discover, reuse and give products a second life.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

        {stats.map((item) => (
          <div key={item.title}
            className="bg-white p-6 rounded-xl shadow-sm flex justify-between items-center">

            <div>
              <p className="text-gray-500 text-sm">{item.title}</p>
              <h2 className="text-3xl font-bold mt-2">
                {item.value}
              </h2>
            </div>

            <span className="text-3xl bg-green-100 p-3 rounded-xl">
              {item.icon}
            </span>
          </div>
        ))}

      </div>

      <div className="mt-8 bg-green-50 p-6 rounded-xl">
        <h2 className="text-xl font-bold text-green-800">
          🌍 Make a Difference!
        </h2>
        <p className="text-gray-600 mt-2">
          Buy second-hand products, sell unused items and
          contribute to a sustainable environment.
        </p>
      </div>
    </div>
  );
}

export default Dashboard;
