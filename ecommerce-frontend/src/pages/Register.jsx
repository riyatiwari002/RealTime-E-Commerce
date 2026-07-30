import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import loginbg from '../assets/loginbg.avif';
import { ToastContainer, toast } from 'react-toastify';
import axios from 'axios';

const Register = () => {

  const [error,setError]=useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    password: '',
    confirmPassword: '',
  });

  const handleClick = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });


  setError((prevError)=>({
    ...prevError,
    [name]:""
  }))
    };

  const register = async () => {
    try {
      const { name, email, address, password, confirmPassword } = formData;
      let newError={};
      if(!email.match(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/))
      {
         newError.email="invalid email";

      }
      if(name==='' ||  !name)
      {
        newError.name="name is required"
      }
      if(address==='')
      {
        newError.address="address is required"
      }
     if(/^\s+$/.test(password))
     {
      newError.password="password should not contain space"
     }

     if(password!==confirmPassword)
     {
      newError.confirmPassword="confirm password must be same as password"
     }
        if (Object.keys(newError).length > 0) {
      setError(newError);
      return;
    }

    setError({}); 
      const createUser = { name, email, address, password, confirmPassword };

      const response = await axios.post("http://localhost:4000/api/auth/register", createUser);
      
      toast.success(response.data.message || "Account created successfully!");

      setFormData({
        name: '',
        email: '',
        address: '',
        password: '',
        confirmPassword: '',
      });

    } catch (error) {
      console.error("Registration Error:",error.message);
      toast.error(error.response?.data?.message || "Something went wrong while registering!");
    }
  };

  return (
    <div className='relative min-h-screen flex justify-center items-center px-3 sm:px-4 md:px-6'>
      {/* Background image */}
      <img src={loginbg} alt="" className='absolute inset-0 w-full h-full object-cover' />
      <div className="absolute bg-black/30"></div>

      {/* Register Box */}
      <div className="relative z-10 w-full max-w-xs sm:max-w-sm md:max-w-md bg-white p-5 sm:p-6 md:p-7 rounded-2xl my-6">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 sm:mb-5 md:mb-6 text-center">
          Create Account 👋
        </h2>

        <div className='space-y-3 sm:space-y-4 md:space-y-6'>
          <div>
            <label className='block text-gray-700 font-semibold mb-1 text-xs sm:text-sm md:text-base'>UserName</label>
            <input type="text" placeholder='Enter UserName' name="name" value={formData.name} onChange={handleClick}
              className='w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-400 focus:outline-none' />
              {error.name && (
                <p className="text-red-500 text-xs sm:text-sm mt-1">{error.name}</p>
              )}
          </div>

          <div>
            <label className='block text-gray-700 font-semibold mb-1 text-xs sm:text-sm md:text-base'>Enter Your Email</label>
            <input type="email" placeholder='Enter Your Email' name="email" value={formData.email} onChange={handleClick}
              className='w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-400 focus:outline-none' />
             {error.email && (
  <p className="text-red-500 text-xs sm:text-sm mt-1">
    {error.email}
  </p>
)}

          </div>

          <div>
            <label className='block text-gray-700 font-semibold mb-1 text-xs sm:text-sm md:text-base'>Address</label>
            <input type="text" placeholder='Enter Your Address' name="address" value={formData.address} onChange={handleClick}
              className='w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-400 focus:outline-none' />
              {error.address && (
                <p className="text-red-500 text-xs sm:text-sm mt-1">{error.address}</p>
              )}
          </div>

          <div>
            <label className='block text-gray-700 font-semibold mb-1 text-xs sm:text-sm md:text-base'>Password</label>
            <input type="password" placeholder='Enter Your Password' name="password" value={formData.password} onChange={handleClick}
              className='w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-400 focus:outline-none' />
              {error.password && (
                <p className="text-red-500 text-xs sm:text-sm mt-1">{error.password}</p>
              )}
          </div>

          <div>
            <label className='block text-gray-700 font-semibold mb-1 text-xs sm:text-sm md:text-base'>Confirm Password</label>
            <input type="password" placeholder='Enter Your Confirm Password' name="confirmPassword" value={formData.confirmPassword} onChange={handleClick}
              className='w-full px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-400 focus:outline-none' />
               {error.confirmPassword && (
                <p className="text-red-500 text-xs sm:text-sm mt-1">{error.confirmPassword}</p>
              )}
          </div>

          <button type="submit"
            className='w-full bg-pink-500 text-white font-semibold py-1.5 sm:py-2 text-xs sm:text-sm md:text-base rounded-md hover:bg-pink-600 transition-all duration-300'
            onClick={register}>
            Register
          </button>
        </div>

        <p className='text-center text-gray-600 mt-4 sm:mt-5 md:mt-6 text-xs sm:text-sm pt-2'>
          Already have an account? <Link to='/login' className='text-pink-600 font-semibold hover:underline'>Login Here</Link>
        </p>

      </div>
    </div>
  );
};

export default Register;
