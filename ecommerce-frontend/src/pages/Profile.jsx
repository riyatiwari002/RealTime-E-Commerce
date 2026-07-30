import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { CgProfile } from "react-icons/cg";
import { AiOutlineMail } from "react-icons/ai";
import { IoLocationOutline } from "react-icons/io5";
import { RiLockPasswordLine } from "react-icons/ri";
import Cookies from 'js-cookie';
const Profile = () => {
    const token=Cookies.get("userInfo");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
  });

  const [error, setError] = useState("");
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    console.log(formData);
    setError((prev) => ({ ...prev, [name]: "" }));
  };

  const [loginUser, setLoginUser] = useState({});  

  const loginUserInfo = async () => {
    try {
      const userId = localStorage.getItem("userId");
      const response = await axios.get(
        `http://localhost:4000/api/auth/loginUser/${userId}`,
        {headers:{Authorization:`Bearer ${token}`}}
      );
      const data = response.data.user ? response.data.user : {};

      setLoginUser(data);
    } catch (error) {
      toast.warn(error?.data?.message);
    }
  };

  const updateProfileInfo = async (e) => {
    e.preventDefault();
    try {
      const userId = localStorage.getItem("userId");
      if (!userId) {
        toast.warn("User ID not found! Please login again.");
        return;
      }

      let newError = {};
      const { name, email, address } = formData;
      if (!email.trim()) newError.email = "Email is required";
      else {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) newError.email = "Invalid email address!";
      }
      if (!name) {
        newError.name = "Name is required";
      }
      if (Object.keys(newError).length > 0) {
        setError(newError);
        return;
      }
      const response = await axios.put(
        `http://localhost:4000/api/auth/update/${userId}`,
        { name, email, address },

        {
          headers:{Authorization:`Bearer ${token}`}
        }
      );
      setLoginUser(response.data.userInfo);
      toast.success("Profile updated successfully!");
      // setFormData((prev) => ({
      //   ...prev,
      // }));
    } catch (error) {
      alert(error?.data?.message);
    }
  };

  useEffect(() => {
    loginUserInfo();
  }, []);

  useEffect(() => {
    if (loginUser) {
      setFormData({
        name: loginUser.name || "",
        email: loginUser.email || "",
        address: loginUser.address || "",
      });
    }
  }, [loginUser]);

  const [edit, setEdit] = useState(false);

  // reset password
  const changePassword = () => {
    setEdit((change) => !change);
  };

  const [updatedPassword, setUpdatedPassword] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handlePassword = (e) => {
    const { name, value } = e.target;
    setUpdatedPassword({ ...updatedPassword, [name]: value });
    setError((prev)=>({...prev,[name]:""}))
  };

  const updatePassword = async (e) => {
    try {
      const { oldPassword, newPassword, confirmPassword } = updatedPassword;
      let newError = {};
      if (newPassword.length < 5)
        newError.newPassword = "Password must be at least 6 characters!";
      if (/\s/.test(newPassword))
        newError.newPassword = "Password should not contain spaces!";

      if(newPassword!==confirmPassword)
      {
        newError.confirmPassword="Newpassword and confirmPassword must be same";
      }
      if(Object.keys(newError).length>0)
      {
        setError(newError);
        return;
      }
      e.preventDefault();
      const userId = localStorage.getItem("userId");
      if (!userId) {
        toast.warn("User Id  not found ! Please login first");
        return;
      }
      const updatePasswordFilled = {
        oldPassword: updatedPassword.oldPassword,
        newPassword: updatedPassword.newPassword,
        confirmPassword: updatedPassword.confirmPassword,
      };
      const response = await axios.put(
        `http://localhost:4000/api/auth/updatePassword/${userId}`,
        updatePasswordFilled,
        {headers:{Authorization: `Bearer ${token}`}}
      );
      setLoginUser(response.data.user);
      setUpdatedPassword({oldPassword:"",newPassword:"",confirmPassword:""})
      toast.success("password updated successfully");
    } catch (error) {
      // toast.warn(error?.data?.message);
      console.error(
        "Update failed:",
        error?.response?.data?.message || error.message
      );
    }
  };
  return (
    <div className="mt-6 sm:mt-10 md:mt-20 lg:mt-30 px-3 sm:px-4 md:px-6">
      {/* =============header====== */}
      <div className="text-center">
        <div className="m-auto flex justify-center mb-3 sm:mb-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 rounded-full bg-pink-600  flex items-center justify-center">
            <span className="text-3xl sm:text-4xl md:text-5xl font-bold text-white select-none">
              {loginUser?.name?.charAt(0)?.toUpperCase() || ""}
            </span>
          </div>
        </div>
        <p className="font-bold text-xl sm:text-2xl md:text-3xl">{loginUser.name}</p>
        <span className="text-gray-600 text-xs sm:text-sm md:text-base">
          View And Update Your personal Information
        </span>
      </div>
      {/* ===========form section=== */}
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8 items-start mt-6 sm:mt-8 md:mt-10 mb-6 sm:mb-8 md:mb-10">
        <div className="shadow shadow-white-600 px-3 sm:px-4 py-3 sm:py-4 w-full lg:w-1/2">
          <p className="font-bold text-lg sm:text-xl md:text-2xl">Profile details</p>

          <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-5">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <CgProfile className="bg-pink-500 text-3xl sm:text-4xl rounded-2xl text-white p-1.5 sm:p-2 flex-shrink-0" />

              <div>
                <p className="text-gray-600 text-xs sm:text-sm">Name</p>
                <p className="font-bold text-sm sm:text-base md:text-lg">{loginUser.name}</p>
              </div>
            </div>
          </div>

          {/* ========================email=== */}
          <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-5">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <AiOutlineMail className="bg-pink-500 text-3xl sm:text-4xl rounded-2xl text-white p-1.5 sm:p-2 flex-shrink-0" />

              <div className="min-w-0 flex-1">
                <p className="text-gray-600 text-xs sm:text-sm">Email</p>
                <p className="font-bold text-sm sm:text-base md:text-lg break-all">{loginUser.email}</p>
              </div>
            </div>
          </div>
          {/* ========addresss */}
          <div className="space-y-3 sm:space-y-4 mb-4 sm:mb-5">
            <div className="flex items-center space-x-3 sm:space-x-4">
              <IoLocationOutline className="bg-pink-500 text-3xl sm:text-4xl rounded-2xl text-white p-1.5 sm:p-2 flex-shrink-0" />

              <div>
                <p className="text-gray-600 text-xs sm:text-sm">Address</p>
                <p className="font-bold text-sm sm:text-base md:text-lg">{loginUser.address}</p>
              </div>
            </div>
            <div>
              <div className="p-2 sm:p-3 bg-green-100 rounded-lg flex gap-3 sm:gap-4 md:gap-8 items-center">
                <RiLockPasswordLine className="text-lg sm:text-xl text-red-600 flex-shrink-0" />
                <button
                  className="font-semibold text-base sm:text-xl md:text-2xl lg:text-3xl"
                  onClick={changePassword}
                >
                  {!edit ? "Change Password" : " Change profile"}
                </button>
              </div>
            </div>
            <p className="bg-pink-100 px-2 py-3 sm:py-4 rounded-2xl text-xs sm:text-sm">
              <span className="font-bold">Note:</span>Your Information is secure
              and will only be used for account management purposes.
            </p>
          </div>
          {/* =============== */}
        </div>

        {/* update profile */}

        {!edit ? (
          <div className="shadow shadow-white-600 w-full lg:w-1/2 px-4 sm:px-8 md:px-12 py-4 sm:py-6 md:py-8 mt-0">
            <p className="font-bold text-lg sm:text-xl md:text-2xl">Update Profile</p>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-gray-700 font-medium mb-1 sm:mb-2 text-xs sm:text-sm md:text-base"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Full Name"
                  className="w-full border border-gray-300 rounded-md px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base outline-none focus:ring-2 focus:ring-pink-400 mb-2 sm:mb-3"
                  value={formData.name}
                  onChange={handleChange}
                />
                {error.name && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1">{error.name}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-700 font-medium mb-1 sm:mb-2 text-xs sm:text-sm md:text-base"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email..."
                  className="w-full border border-gray-300 rounded-md px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base outline-none focus:ring-2 focus:ring-pink-400 mb-2 sm:mb-3"
                  value={formData.email}
                  onChange={handleChange}
                />
                {error.email && (
                  <p className="text-red-500 text-xs sm:text-sm mt-1">{error.email}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="address"
                  className="block text-gray-700 font-medium mb-1 sm:mb-2 text-xs sm:text-sm md:text-base"
                >
                  Address
                </label>
                <textarea
                  name="address"
                  id="address"
                  rows="3"
                  className="w-full border border-gray-300 rounded-md px-2 sm:px-3 py-2 sm:py-3 text-xs sm:text-sm md:text-base outline-none focus:ring-2 focus:ring-pink-400 mb-2 sm:mb-3"
                  value={formData.address}
                  onChange={handleChange}
                ></textarea>
              </div>
              {/* =========================update password=== */}

              <div>
                <button
                  className="w-full bg-pink-600 text-white font-semibold py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm md:text-base rounded-xl transition-all duration-300"
                  onClick={updateProfileInfo}
                >
                  Update Profile
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="shadow shadow-white-600 w-full lg:w-1/2 px-4 sm:px-8 md:px-12 py-4 sm:py-6 md:py-8 mt-0">
            <p className="font-bold text-lg sm:text-xl md:text-2xl">Update Password</p>
            <div className="space-y-3 sm:space-y-4">
              <div>
                <label
                  htmlFor="old"
                  className="block text-gray-700 font-medium mb-1 sm:mb-2 text-xs sm:text-sm md:text-base"
                >
                  Old Password
                </label>
                <input
                  type="password"
                  name="oldPassword"
                  id="old"
                  onChange={handlePassword}
                  value={updatedPassword.oldPassword}
                  placeholder="Old Password"
                  className="w-full border border-gray-300 rounded-md px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base outline-none focus:ring-2 focus:ring-pink-400 mb-2 sm:mb-3"
                />
                
              </div>
              <div>
                <label
                  htmlFor="new"
                  className="block text-gray-700 font-medium mb-1 sm:mb-2 text-xs sm:text-sm md:text-base"
                >
                  New Password
                </label>
                <input
                  type="password"
                  name="newPassword"
                  id="new"
                  onChange={handlePassword}
                  value={updatedPassword.newPassword}
                  placeholder="New Password"
                  className="w-full border border-gray-300 rounded-md px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base outline-none focus:ring-2 focus:ring-pink-400 mb-2 sm:mb-3"
                />
                {error.newPassword && <p className="text-red-500 text-xs sm:text-sm mt-1">{error.newPassword}</p>}
              </div>
              <div>
                <label
                  htmlFor="confirm"
                  className="block text-gray-700 font-medium mb-1 sm:mb-2 text-xs sm:text-sm md:text-base"
                >
                  Confirm New Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  id="confirm"
                  onChange={handlePassword}
                  value={updatedPassword.confirmPassword}
                  className="w-full border border-gray-300 rounded-md px-2 sm:px-3 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base outline-none focus:ring-2 focus:ring-pink-400 mb-2 sm:mb-3"
                  placeholder="Confirm new Password"
                ></input>
                {error.confirmPassword && <p className="text-red-500 text-xs sm:text-sm mt-1">{error.confirmPassword}</p>}
              </div>
              {/* =========================update password=== */}

              <div>
                <button
                  className="w-full bg-pink-600 text-white font-semibold py-2 sm:py-2.5 md:py-3 text-xs sm:text-sm md:text-base rounded-xl transition-all duration-300"
                  onClick={updatePassword}
                >
                  Update Password
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ======================update password==== */}
    </div>
  );
};

export default Profile;
