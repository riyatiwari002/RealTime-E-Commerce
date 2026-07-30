import React, { useState } from "react";
import Cookies from "js-cookie";
import loginbg from "../assets/loginbg.avif";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
const Login = () => {
  const [error, setError] = useState({});
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const login = async () => {
    try {
      const { email, password } = formData;
      let newError = {};

      if (!email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)) {
        newError.email = "invalid email";
      }
      if (!password) {
        newError.password = "Password is required";
      } else if (/^\s+$/.test(password)) {
        newError.password = "Password should not contain only spaces";
      }

      if (Object.keys(newError).length > 0) {
        setError(newError);
        return;
      }
      const getData = { email, password };
      const response = await axios.post(
        "http://localhost:4000/api/auth/login",
        getData
      );
      const { token, user } = response.data;

      if (token) {
        Cookies.set("userInfo", token, { expires: 1 });
        localStorage.setItem("userId", user._id);
      }

      if (user.status === "active") {
        if (user.role === "user") {
          navigate("/");
          toast.success(response.data.message || "User login successfully");
        } else {
          navigate("/adminpannel");
          toast.success(response.data.message || "Admin login successfully");
        }
      } else {
        toast.warn("Wait for admin approval");
      }

      setFormData({
        email: "",
        password: "",
      });
    } catch (error) {
      console.error(error.response?.data);
      toast.error(
        error.response?.data?.message || "something went wrong while logging"
      );
    }
  };
  return (
    <div className="relative min-h-screen flex justify-center items-center px-3 sm:px-4 md:px-6">
      {/* Background Image */}
      <img
        src={loginbg}
        alt="login background"
        className="absolute inset-0 w-full h-full object-cover "
      />

      <div className="absolute  bg-black/30"></div>

      {/* Login Box */}
      <div className="relative z-10 w-full max-w-xs sm:max-w-sm md:max-w-md bg-white p-6 sm:p-8 md:p-10 rounded-2xl">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-5 md:mb-6 text-center">
          Welcome Back 👋
        </h2>
        <p className="text-center text-gray-500 mb-4 sm:mb-5 md:mb-6 text-xs sm:text-sm">
          Login to explore our exclusive beauty products ✨
        </p>

        <div className="space-y-4 sm:space-y-5 md:space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-1 text-xs sm:text-sm md:text-base">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-400 focus:outline-none"
            />
            {error.email && (
              <p className="text-red-500 text-xs sm:text-sm mt-1">{error.email}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-1 text-xs sm:text-sm md:text-base">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-400 focus:outline-none"
            />
            {error.password && (
              <p className="text-red-500 text-xs sm:text-sm mt-1">{error.password}</p>
            )}
          </div>

          <button
            type="submit"
            onClick={login}
            className="w-full bg-pink-500 text-white font-semibold py-1.5 sm:py-2 text-xs sm:text-sm md:text-base rounded-md hover:bg-pink-600 transition-all duration-300"
          >
            Login
          </button>
        </div>

        <p className="text-center text-gray-600 mt-4 sm:mt-5 md:mt-6 text-xs sm:text-sm pt-3 sm:pt-4">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-pink-600 font-semibold hover:underline"
          >
            Register Here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
