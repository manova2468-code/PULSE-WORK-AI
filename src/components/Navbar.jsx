
import React from "react";

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">

      <div className="flex items-center gap-2">
        <span className="text-3xl">♻️</span>
        <h1 className="text-2xl font-bold text-green-700">
          ReUseHub
        </h1>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-xl">🔔</span>

        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center font-bold">
            M
          </div>

          <div className="hidden sm:block">
            <p className="font-semibold">Manova</p>
            <p className="text-xs text-gray-500">Marketplace User</p>
          </div>
        </div>
      </div>

    </nav>
  );
}

export default Navbar;
