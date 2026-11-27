import React from "react";

function Sidebar({ activePage, setActivePage }) {

  const menuItems = [
    { name: "Dashboard", icon: "🏠" },
    { name: "Browse Products", icon: "🛍️" },
    { name: "My Listings", icon: "📦" },
    { name: "Orders", icon: "🛒" },
    { name: "Recycled Products", icon: "♻️" },
    { name: "Profile", icon: "👤" },
    { name: "Settings", icon: "⚙️" }
  ];

  return (
    <aside className="w-full md:w-64 bg-white min-h-full p-5 border-r">

      <h2 className="text-gray-400 uppercase text-xs font-bold mb-5">
        Main Menu
      </h2>

      <div className="space-y-2">

        {menuItems.map((item) => (
          <button
            key={item.name}
            onClick={() => setActivePage(item.name)}
            className={`flex items-center gap-3 w-full p-3 rounded-lg text-left transition
              ${
                activePage === item.name
                  ? "bg-green-100 text-green-700 font-semibold"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <span className="text-xl">{item.icon}</span>
            {item.name}
          </button>
        ))}

      </div>

      {/* Green Message */}
      <div className="mt-10 bg-green-50 p-4 rounded-xl">

        <h3 className="font-semibold text-green-800">
          🌱 Go Green!
        </h3>

        <p className="text-sm text-gray-600 mt-2">
          Every reused product helps reduce environmental waste.
        </p>

      </div>

    </aside>
  );
}

export default Sidebar;