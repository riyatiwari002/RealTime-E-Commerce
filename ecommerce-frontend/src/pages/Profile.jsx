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
    <div className="mt-30 px-6 container">
      {/* =============header====== */}
      <div className="text-center">
        <div className="m-auto flex justify-center mb-4">
          <div className="w-24 h-24 rounded-full bg-pink-600  flex items-center justify-center">
            <span className="text-5xl font-bold text-white select-none">
              {loginUser?.name?.charAt(0)?.toUpperCase() || ""}
            </span>
          </div>
        </div>
        <p className="font-bold text-3xl">{loginUser.name}</p>
        <span className="text-gray-600">
          View And Update Your personal Information
        </span>
      </div>
      {/* ===========form section=== */}
      <div className="flex flex-col lg:flex-row gap-8 items-start mt-10 mb-10">
        <div className="shadow shadow-white-600 px-4 py-4 w-full lg:w-1/2">
          <p className="font-bold text-2xl">Profile details</p>

          <div className="space-y-4 mb-5">
            <div className="flex items-center space-x-4">
              <CgProfile className="bg-pink-500 text-4xl rounded-2xl text-white p-2" />

              <div>
                <p className="text-gray-600 text-sm">Name</p>
                <p className="font-bold text-lg">{loginUser.name}</p>
              </div>
            </div>
          </div>

          {/* ========================email=== */}
          <div className="space-y-4 mb-5">
            <div className="flex items-center space-x-4">
              <AiOutlineMail className="bg-pink-500 text-4xl rounded-2xl text-white p-2" />

              <div>
                <p className="text-gray-600 text-sm">Email</p>
                <p className="font-bold text-lg">{loginUser.email}</p>
              </div>
            </div>
          </div>
          {/* ========addresss */}
          <div className="space-y-4 mb-5">
            <div className="flex items-center space-x-4">
              <IoLocationOutline className="bg-pink-500 text-4xl rounded-2xl text-white p-2" />

              <div>
                <p className="text-gray-600 text-sm">Address</p>
                <p className="font-bold text-lg">{loginUser.address}</p>
              </div>
            </div>
            <div>
              <div className="p-3 bg-green-100 rounded-lg flex gap-8">
                <RiLockPasswordLine className="text-xl text-red-600" />
                <button
                  className="font-semibold text-3xl "
                  onClick={changePassword}
                >
                  {!edit ? "Change Password" : " Change profile"}
                </button>
              </div>
            </div>
            <p className="bg-pink-100 px-2 py-4 rounded-2xl">
              <span className="font-bold">Note:</span>Your Information is secure
              and will only be used for account management purposes.
            </p>
          </div>
          {/* =============== */}
        </div>

        {/* update profile */}

        {!edit ? (
          <div className="shadow shadow-white-600 w-full lg:w-1/2 px-12 py-8 mt-0">
            <p className="font-bold text-2xl">Update Profile</p>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Full Name"
                  className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-pink-400 mb-3"
                  value={formData.name}
                  onChange={handleChange}
                />
                {error.name && (
                  <p className="text-red-500 text-sm mt-1">{error.name}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-gray-6700 font-medium mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Email..."
                  className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-pink-400 mb-3 "
                  value={formData.email}
                  onChange={handleChange}
                />
                {error.email && (
                  <p className="text-red-500 text-sm mt-1">{error.email}</p>
                )}
              </div>
              <div>
                <label
                  htmlFor="address"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Address
                </label>
                <textarea
                  name="address"
                  id="address"
                  rows="3"
                  className="w-full border border-gray-300 rounded-md px-3 py-3 outline-none focus:ring-2 focus:ring-pink-400 mb-3"
                  value={formData.address}
                  onChange={handleChange}
                ></textarea>
              </div>
              {/* =========================update password=== */}

              <div>
                <button
                  className="w-full bg-pink-600 text-white font-semibold py-3 rounded-xl transition-all duration-300"
                  onClick={updateProfileInfo}
                >
                  Update Profile
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="shadow shadow-white-600 w-full lg:w-1/2 px-12 py-8 mt-0">
            <p className="font-bold text-2xl">Update Password</p>
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="old"
                  className="block text-gray-700 font-medium mb-2"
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
                  className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-pink-400 mb-3"
                />
                
              </div>
              <div>
                <label
                  htmlFor="new"
                  className="block text-gray-6700 font-medium mb-2"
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
                  className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-pink-400 mb-3 "
                />
                {error.newPassword && <p className="text-red-500 text-sm mt-1">{error.newPassword}</p>}
              </div>
              <div>
                <label
                  htmlFor="confirm"
                  className="block text-gray-700 font-medium mb-2"
                >
                  Confirm New Password
                </label>
                <input
                  type="password"
                  name="confirmPassword"
                  id="confirm"
                  onChange={handlePassword}
                  value={updatedPassword.confirmPassword}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 outline-none focus:ring-2 focus:ring-pink-400 mb-3"
                  placeholder="Confirm new Password"
                ></input>
                {error.confirmPassword && <p className="text-red-500 text-sm mt-1">{error.confirmPassword}</p>}
              </div>
              {/* =========================update password=== */}

              <div>
                <button
                  className="w-full bg-pink-600 text-white font-semibold py-3 rounded-xl transition-all duration-300"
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
