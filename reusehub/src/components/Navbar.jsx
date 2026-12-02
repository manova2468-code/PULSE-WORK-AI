
import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <nav className="bg-blue-600 text-white p-4 flex flex-col md:flex-row justify-between items-center shadow-md">

            <h1 className="text-2xl font-bold">
                ♻️ ReUseHub
            </h1>

            <div className="flex flex-wrap items-center gap-6 mt-3 md:mt-0">

                <Link to="/" className="hover:text-yellow-300">
                    Dashboard
                </Link>

                <Link to="/browse" className="hover:text-yellow-300">
                    Browse Products
                </Link>

                <Link to="/add-product" className="hover:text-yellow-300">
                    Add Product
                </Link>

                <Link to="/manage-products" className="hover:text-yellow-300">
                    Manage Products
                </Link>

                <Link to="/login" className="rounded-md border border-white px-4 py-2 hover:bg-white hover:text-blue-600">
                    Login
                </Link>

                <Link to="/register" className="rounded-md bg-yellow-400 px-4 py-2 font-semibold text-blue-900 hover:bg-yellow-300">
                    Register
                </Link>

            </div>

        </nav>
    );
}

export default Navbar;