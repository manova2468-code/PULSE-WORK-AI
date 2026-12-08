import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Leaf, Search, Bell, ChevronDown } from "lucide-react";

function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [showNotifications, setShowNotifications] = useState(false);
    const [showProfile, setShowProfile] = useState(false);

    if (["/", "/login", "/register"].includes(location.pathname)) {
        return null;
    }

    const handleSearch = (e) => {
        e.preventDefault();

        navigate(`/browse?search=${encodeURIComponent(search.trim())}`);
    };

    return (
        <nav className="topbar">

            <Link to="/dashboard" className="brand">
                <span className="brand-mark">
                    <Leaf size={20} strokeWidth={2.4} />
                </span>

                <span>ReUse<span>Hub</span></span>
            </Link>

            <div className="topbar-actions">

                {/* Product Search */}
                <form className="topbar-search" onSubmit={handleSearch}>
                    <Search size={17} />

                    <input
                        type="text"
                        placeholder="Search products"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </form>

                {/* Notifications */}
                <div className="navbar-dropdown">
                    <button
                        className="icon-button"
                        aria-label="Notifications"
                        onClick={() => {
                            setShowNotifications(!showNotifications);
                            setShowProfile(false);
                        }}
                    >
                        <Bell size={19} />
                        <span className="notification-dot" />
                    </button>

                    {showNotifications && (
                        <div className="dropdown-menu">
                            <strong>Notifications</strong>
                            <p>No notifications yet.</p>
                        </div>
                    )}
                </div>

                {/* Profile */}
                <div className="navbar-dropdown">
                    <button
                        className="profile-button"
                        aria-label="Open profile menu"
                        onClick={() => {
                            setShowProfile(!showProfile);
                            setShowNotifications(false);
                        }}
                    >
                        <span className="avatar">MG</span>

                        <span className="profile-copy">
                            <strong>MANOVA G</strong>
                            <small>Member</small>
                        </span>

                        <ChevronDown size={16} />
                    </button>

                    {showProfile && (
                        <div className="dropdown-menu">
                            <Link to="/dashboard">Dashboard</Link>
                            <Link to="/my-listings">My Listings</Link>
                            <Link to="/login">Logout</Link>
                        </div>
                    )}
                </div>

            </div>
        </nav>
    );
}

export default Navbar;