
import React from "react";
import { NavLink } from "react-router-dom";

function Sidebar() {

  const menuItems = [
    { name: "Dashboard", path: "/", icon: "🏠" },
    { name: "Browse Products", path: "/products", icon: "🛍️" },
    { name: "Add Product", path: "/add-product", icon: "➕" },
    { name: "My Listings", path: "/my-listings", icon: "📦" },
    { name: "Orders", path: "/orders", icon: "🛒" },
    { name: "Manage Products", path: "/manage-products", icon: "📝" },
  ];

  return (
    <aside className="w-full md:w-64 bg-white border-r p-5 md:min-h-screen">

      <h2 className="text-xs font-bold text-gray-400 mb-5">
        MAIN MENU
      </h2>

      <div className="flex flex-row flex-wrap md:flex-col gap-2">

        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 p-3 rounded-lg transition ${
                isActive
                  ? "bg-green-100 text-green-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-100"
              }`
            }
          >
            <span className="text-xl">{item.icon}</span>
            <span>{item.name}</span>
            
          </NavLink>
        ))}

      </div>

      <div className="hidden md:block mt-10 bg-green-50 p-4 rounded-xl">
        <h3 className="font-bold text-green-800">
          🌱 Go Green!
        </h3>
        <p className="text-sm text-gray-600 mt-2">
          Reuse today for a better tomorrow.
        </p>
      </div>

    </aside>
  );
}

export default Sidebar;
