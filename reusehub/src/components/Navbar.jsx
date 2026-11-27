import React from "react";

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">

      {/* Logo */}
      <div className="flex items-center gap-2">
        <span className="text-3xl">♻️</span>
        <h1 className="text-2xl font-bold text-green-700">
          ReUseHub
        </h1>
      </div>

      {/* Search Bar */}
      <div className="hidden md:block w-1/3">
        <input
          type="text"
          placeholder="Search recycled products..."
          className="w-full border border-gray-300 rounded-full px-5 py-2 outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Profile and Notification */}
      <div className="flex items-center gap-5">

        <button className="text-2xl hover:text-green-600">
          🔔
        </button>

        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
            M
          </div>

          <div className="hidden sm:block">
            <p className="font-semibold text-gray-800">
              Manova
            </p>
            <p className="text-xs text-gray-500">
              Marketplace User
            </p>
          </div>
        </div>

      </div>

    </nav>
  );
}

export default Navbar;