import React, { useState, useEffect, useRef } from "react";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineManageAccounts } from "react-icons/md";
import { BsHandbag } from "react-icons/bs";
import logo from "../assets/logo.png";
import { Link, useNavigate } from "react-router-dom";
import Cookies from "js-cookie";

//  Import CartContext
import { useCart } from "../context/CartContext";

const Navbar = ({setSearchText}) => {

  const [isLogin, setIsLogin] = useState(!!Cookies.get("userInfo"));

  useEffect(() => {
    const interval = setInterval(() => {
      setIsLogin(!!Cookies.get("userInfo"));
    }, 500);
    return () => clearInterval(interval);
  }, []);
  const navigate = useNavigate();

  const { cartItems, clearCart } = useCart();

  const logout = () => {
    Cookies.remove("userInfo");
    localStorage.removeItem("userId");
    clearCart();
    setIsLogin(false);
    navigate("/", { replace: true });
  };

  const [showSearch, setShowSearch] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const menuRef = useRef(null);

  // Auto-close dropdown
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setShowProfileMenu(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // search disable===
  const searchDisabled=()=>{
    setShowSearch(false);
    setSearchText("");
  }
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50 w-full">
      <div className="max-w-7xl mx-auto flex justify-evenly gap-60 items-center px-6 py-3 relative">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Logo"
            className="w-40 h-20 rounded-xl object-cover hover:scale-105 transition-transform duration-300"
          />
          <span className="text-xl md:text-2xl font-semibold text-pink-600 tracking-wide">
            <span className="text-amber-500">
              <em>Beauty</em>
            </span>
            <span>
              <em>Products</em>
            </span>
          </span>
        </Link>

        {/* Center Menu */}
        <ul className="hidden md:flex gap-10 text-gray-700 font-medium text-md">
          <li className="hover:text-pink-500 cursor-pointer transition-colors">
            <Link to="/">HOME</Link>
          </li>

          <li className="hover:text-pink-500 cursor-pointer transition-colors">
            BRANDS
          </li>
        </ul>

        {/* Right Icons */}
        <div className="flex items-center space-x-8 text-gray-700 relative">
          {/* Profile Dropdown */}
          <div className="relative" ref={menuRef}>
            <MdOutlineManageAccounts
              className="text-3xl cursor-pointer hover:text-pink-500 transition"
              onClick={() => setShowProfileMenu(!showProfileMenu)}
            />

            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-md border border-gray-200 animate-fadeIn">
                <ul className="text-gray-700 text-sm font-medium">
                  {isLogin ? (
                    <div>
                      <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                        <Link to="profile"> My Profile</Link>
                      </li>
                      <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                        <Link to="/order">My Orders</Link>
                      </li>
                      <li
                        className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-500"
                        onClick={logout}
                      >
                        Logout
                      </li>
                    </div>
                  ) : (
                    <div>
                      {" "}
                      <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                        <Link to="/register">Register</Link>
                      </li>
                      <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer">
                        <Link to="/login">Login</Link>
                      </li>
                    </div>
                  )}
                </ul>
              </div>
            )}
          </div>

          {/* ⭐ CART ICON WITH RED BADGE */}
          <div
            className="cursor-pointer hover:text-pink-500 transition relative"
            onClick={() => navigate("/cart")}
          >
            <BsHandbag className="text-2xl" />

            {/* RED BADGE */}
            {cartItems.length > 0 ? (
              <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-semibold rounded-full px-2 py-0.5 shadow-lg">
                {cartItems.length}
              </span>
            ) : (
              <div className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-semibold rounded-full px-2 py-0.5 shadow-lg">
                0
              </div>
            )}
          </div>

          {/* Search */}
          <div
            className="cursor-pointer hover:text-pink-500 transition"
            onClick={() => setShowSearch(!showSearch)}
          >
            <IoIosSearch className="text-2xl" />
          </div>
        </div>

        {/* Overlay Search Bar */}
        {showSearch && (
          <div className="absolute inset-0 bg-white flex items-center justify-center px-6">
            <Link to="/" className="flex items-center gap-2 mr-5">
              <img
                src={logo}
                alt="Logo"
                className="w-28 h-16 rounded-lg object-cover"
              />
              <span className="text-lg font-semibold text-pink-600 tracking-wide">
                <span className="text-amber-500">
                  <em>Beauty</em>
                </span>
                <span>
                  <em>Products</em>
                </span>
              </span>
            </Link>

            <div className="flex items-center bg-slate-100 rounded-md px-3 py-2 w-[70%] shadow-md">
              <IoIosSearch className="text-gray-600 text-4xl pr-3" />
              <input
                type="text"
                placeholder="Search for Products, Brands and More"
                className="ml-2 bg-transparent outline-none text-sm w-full"
                autoFocus onChange={(e)=>setSearchText(e.target.value)}
               
              />
              <button
                onClick={() => searchDisabled()}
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
