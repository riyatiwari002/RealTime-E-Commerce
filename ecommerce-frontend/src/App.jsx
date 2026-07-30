import React from 'react'
import Navbar from './components/Navbar.jsx'
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';
import Login from './pages/Login.jsx'
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Register from './pages/Register.jsx';
import AdminPannel from './pages/AdminPannel.jsx';
import Cart from './pages/Cart.jsx';
import Cookies from 'js-cookie';
import Orders from './pages/Orders.jsx';
import Profile from './pages/Profile.jsx';
import { useState } from 'react';

const ProtectedRoute = ({ element }) => {
  const userInfo = Cookies.get("userInfo");
  return userInfo ? element : <Navigate to="/login" replace />;
};

const AppContent = () => {
  const location = useLocation();
  const hideNavbar = location.pathname === '/adminpannel';

  // serach state===
  const [searchText,setSearchText]=useState("");

  return (
    <>
      {!hideNavbar && <Navbar setSearchText={setSearchText}/>}

      
      <Routes>
        <Route path='/' element={<Home  searchText={searchText}/>} />
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />

        <Route path='/cart' element={<Cart key={location.pathname} />} />

        <Route
          path='/adminpannel'
          element={<ProtectedRoute element={<AdminPannel />} />}
        />
        <Route path='/order' element={<ProtectedRoute element={<Orders />} ></ProtectedRoute>}/>
        <Route path='/profile' element={<ProtectedRoute element={<Profile />} ></ProtectedRoute>}/>


        <Route path='*' element={<Navigate to='/' replace />} />
      </Routes>
    </>
  );
};

const App = () => {
  return (
    <Router>
      <AppContent />
      
      <ToastContainer autoClose={2000} position='top-center' />
    </Router>
  );
};


export default App;






