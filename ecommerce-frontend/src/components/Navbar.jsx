import React, { useState, useEffect, useRef } from "react";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineManageAccounts } from "react-icons/md";
import { BsHandbag } from "react-icons/bs";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";
import { useCart } from "../context/CartContext";

const Navbar = ({ setSearchText }) => {
  const [isLogin, setIsLogin] = useState(!!Cookies.get("userInfo"));
  const [showSearch, setShowSearch] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const menuRef = useRef(null);
  const navigate = useNavigate();
  const { cartItems, clearCart } = useCart();

  useEffect(() => {
    const interval = setInterval(() => {
      setIsLogin(!!Cookies.get("userInfo"));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const logout = () => {
    Cookies.remove("userInfo");
    localStorage.removeItem("userId");
    clearCart();
    setIsLogin(false);
    navigate("/", { replace: true });
  };

  const searchDisabled = () => {
    setShowSearch(false);
    setSearchText("");
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto flex justify-between items-center 
      px-3 sm:px-4 md:px-6 lg:px-8 
      py-2 sm:py-2 md:py-2 lg:py-2 relative">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 flex-shrink-0">
          <img
            src={logo}
            alt="Logo"
            className="w-20 h-10 sm:w-22 sm:h-11 md:w-24 md:h-12 lg:w-24 lg:h-12 
            rounded-lg object-cover transition-transform duration-300 hover:scale-105"
          />
          <span className="hidden sm:block text-sm md:text-base lg:text-lg font-semibold text-pink-600 tracking-wide">
            <span className="text-amber-500">
              <em>Beauty</em>
            </span>
            <span>
              <em>Products</em>
            </span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden lg:flex gap-6 text-gray-700 font-medium text-sm">
          <li className="hover:text-pink-500 transition-colors">
            <Link to="/">HOME</Link>
          </li>
          <li className="hover:text-pink-500 transition-colors cursor-pointer">
            BRANDS
          </li>
        </ul>

        {/* Right Icons */}
        <div className="flex items-center space-x-4 text-gray-700 relative">
          {/* Profile */}
          <div className="relative" ref={menuRef}>
            <MdOutlineManageAccounts
              className="text-xl lg:text-xl cursor-pointer hover:text-pink-500 transition"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            />

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-44 bg-white shadow-lg rounded-md border border-gray-200">
                <ul className="text-gray-700 text-sm font-medium">
                  {isLogin ? (
                    <>
                      <li className="px-4 py-2 hover:bg-gray-100">
                        <Link to="profile">My Profile</Link>
                      </li>
                      <li className="px-4 py-2 hover:bg-gray-100">
                        <Link to="/order">My Orders</Link>
                      </li>
                      <li
                        className="px-4 py-2 hover:bg-gray-100 text-red-500 cursor-pointer"
                        onClick={logout}
                      >
                        Logout
                      </li>
                    </>
                  ) : (
                    <>
                      <li className="px-4 py-2 hover:bg-gray-100">
                        <Link to="/register">Register</Link>
                      </li>
                      <li className="px-4 py-2 hover:bg-gray-100">
                        <Link to="/login">Login</Link>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            )}
          </div>

          {/* Cart */}
          <div
            className="relative cursor-pointer hover:text-pink-500 transition"
            onClick={() => navigate("/cart")}
          >
            <BsHandbag className="text-lg lg:text-lg" />

            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] 
            font-semibold rounded-full px-2 py-0.5 shadow-lg">
              {cartItems.length}
            </span>
          </div>

          {/* Search */}
          <div
            className="cursor-pointer hover:text-pink-500 transition"
            onClick={() => setShowSearch(!showSearch)}
          >
            <IoIosSearch className="text-lg lg:text-lg" />
          </div>
        </div>

        {/* Overlay Search */}
        {showSearch && (
          <div className="absolute inset-0 bg-white flex items-center justify-center px-4">
            <div className="flex items-center bg-slate-100 rounded-md px-3 py-2 w-full max-w-2xl shadow-md">
              <IoIosSearch className="text-gray-600 text-2xl pr-2" />
              <input
                type="text"
                placeholder="Search Products..."
                className="bg-transparent outline-none text-sm w-full"
                autoFocus
                onChange={(e) => setSearchText(e.target.value)}
              />
              <button
                onClick={searchDisabled}
                className="ml-3 text-gray-500 hover:text-red-500 font-semibold"
              >
                ✕
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;