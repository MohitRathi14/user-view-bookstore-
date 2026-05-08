import { useState, useEffect, useRef } from "react";
import Login from "./Login";
import { ShoppingCart, User, LogOut } from "lucide-react";


function NavBar() {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
 

  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem("userData");
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  });

  return (
    <header className="bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2">
          <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-2 rounded-xl">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="white"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v17l-9-4-9 4V4z"
              />
            </svg>
          </div>
          <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent ">
            BookStore
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-10">
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium text-decoration-none">
            Home
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium text-decoration-none">
            Books
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium text-decoration-none">
            Categories
          </a>
          <a href="#" className="text-gray-700 hover:text-blue-600 font-medium text-decoration-none">
            About
          </a>
        </div>

        {/* Search + User / Login + Cart */}
        <div className="flex items-center gap-5">
          {/* Search Box */}
          <div className="hidden md:flex items-center bg-gray-100 rounded-full shadow-sm ring-1 ring-gray-200 overflow-hidden">
            <input
              aria-label="Search"
              type="search"
              placeholder="Search books, authors..."
              className="pl-3 pr-0 py-2 w-64 bg-transparent text-sm placeholder-gray-500 focus:outline-none"
            />
            <button
              className="text-blue-600 px-4 py-1 bg-white hover:bg-gray-50 shadow-sm transform hover:-translate-y-0.5 transition border border-blue-600 border-l-0"
              style={{
                borderRadius: "20px",
                marginRight: "8px",
              }}
            >
              Search
            </button>
          </div>

          {/* If not logged in → Sign In */}
          {!user && (
            <button
              onClick={() => setShowLoginModal(true)}
              className="hidden md:inline-flex items-center px-6 py-2.5 bg-gradient-to-r from-blue-500 to-purple-900 text-white font-semibold rounded-lg shadow-md hover:opacity-90 hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-300 border border-blue-700"
              style={{ borderRadius: "1rem" }}
            >
              Log In
            </button>
           
          )}

          {/* If logged in → Cart + Profile */}
          {user && (
            <div className="hidden md:flex items-center gap-3">
              {/* Cart */}
              <button
                className="relative inline-flex items-center text-gray-800 p-2 rounded-full hover:bg-gray-100 transition"
                title="Cart"
              >
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-white bg-pink-500 rounded-full shadow">
                  3
                </span>
              </button>

              {/* Profile Dropdown */}
              <ProfileDropdown user={user} />
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-gray-800 rounded-full bg-gray-100 hover:bg-gray-200 transition border border-gray-300"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Open menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden px-4 pb-4">
          <div className="bg-white rounded-xl shadow-lg p-4">
            <input
              aria-label="Search mobile"
              className="w-full px-3 py-2 border rounded-full mb-3"
              placeholder="Search books, authors..."
            />
            <div className="flex flex-col gap-3">
              <a href="#" className="block text-gray-700 font-medium text-decoration-none">
                Home
              </a>
              <a href="#" className="block text-gray-700 font-medium text-decoration-none">
                Books
              </a>
              <a href="#" className="block text-gray-700 font-medium text-decoration-none">
                Categories
              </a>
              <a href="#" className="block text-gray-700 font-medium text-decoration-none">
                About
              </a>
              <div className="pt-2">
                {!user ? (
                  <button
                    onClick={() => {
                      setShowLoginModal(true);
                      setMobileOpen(false);
                    }}
                    className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-5 rounded-lg shadow hover:opacity-90 transition"
                  >
                    Sign In
                  </button>
                ) : (
                  <div className="flex items-center justify-between px-2">
                    <div className="flex items-center gap-2">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-400 via-pink-400 to-amber-300 flex items-center justify-center text-sm font-semibold text-white shadow">
                        {user.firstName || user.name
                          ? user.firstName
                            ? user.firstName.charAt(0).toUpperCase()
                            : user.name.charAt(0).toUpperCase()
                          : "U"}
                      </div>
                      <span className="text-gray-700 font-medium">
                        {user.firstName || user.name}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Login Modal */}
      {showLoginModal && (
        <Login
          onLogin={(data) => {
            setUser(data);
            setShowLoginModal(false);
          }}
        />
      )}
    </header>
  );
}

/* ------------------- ProfileDropdown Component ------------------- */
function ProfileDropdown({ user }) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Avatar Button */}
      <div
        className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center font-semibold text-white shadow-md transition-transform transform hover:scale-105 cursor-pointer border-2 border-white"
        title="Profile"
        onClick={() => setOpen(!open)}
      >
        {user.firstName || user.name
          ? user.firstName
            ? user.firstName.charAt(0).toUpperCase()
            : user.name.charAt(0).toUpperCase()
          : "U"}
      </div>

      {/* Dropdown */}
      {open && (
        <div
          className="absolute right-0 mt-3 w-56 bg-white/90 backdrop-blur-md border border-gray-200 rounded-2xl shadow-2xl transition-all duration-200 z-50 animate-fadeIn"
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-gray-200 rounded-t-2xl bg-gradient-to-r from-indigo-50 via-purple-50 to-pink-50">
            <p className="text-gray-900 font-semibold text-sm">
              {user.firstName || user.name || "User"}
            </p>
            <p className="text-xs text-gray-500 truncate">{user.email}</p>
          </div>

          {/* Menu Items */}
          <div className="flex flex-col py-2">
            <button
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-indigo-50 hover:text-indigo-700 transition-all duration-150"
              onClick={() => alert("Go to profile")}
            >
              <User className="w-5 h-5 text-indigo-500" />
              Profile
            </button>

            <button
              className="flex items-center gap-3 px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-150"
              onClick={() => {
                localStorage.removeItem("userData");
                window.location.reload();
              }}
            >
              <LogOut className="w-5 h-5 text-red-500" />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default NavBar;
