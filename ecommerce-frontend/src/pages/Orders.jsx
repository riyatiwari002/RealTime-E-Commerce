import React, {  useEffect, useState } from "react";
import { replace, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { BsBagDashFill } from "react-icons/bs";

const Orders = () => {
  const location = useLocation();
  const orderData = location.state;
  const {removeOrderItem}=useCart();
  const navigate=useNavigate();

  // 
  // Calculate prices
  const unitPrice = orderData?orderData.price/orderData.quantity:0;
  const totalPrice = unitPrice*(orderData?orderData.quantity:0);
  const shipping = 50;
  const tax = totalPrice * 0.18;
  const finalTotal = totalPrice + tax + shipping;

  const addOrder = async (orderData) => {
    try {
      const userId = localStorage.getItem("userId");

      if (!userId) {
        return toast.error("User not logged in!");
      }

        
      // const actualPrice=orderData.price/orderData.quantity;
      const newOrder = {
        userId,
        products: [
          {
            productId:  orderData.productId,
            quantity: orderData.quantity,
            price: unitPrice,
            productImage:orderData.cartImage,
            productDescription:orderData.description,
            productName:orderData.name
          }
        ],
        totalAmount: finalTotal,
      };

      console.log("ORDER DATA:", newOrder);

      const response = await axios.post(
        "http://localhost:4000/api/orders",
        newOrder
      );
      toast.success("Order confirmed successfully");
        removeOrderItem(orderData._id);
        navigate('/');

    } catch (error) {
      console.error(error?.response?.data?.message);
      toast.error(error?.response?.data?.message);
    }
  };

  const [allOrder,setAllOrder]=useState([]);
  const getAllOrdersOfUser=async()=>{
    try {
      const userId=localStorage.getItem("userId");
      if(!userId)
      {
        return toast.warn("Please login First");
      }
      const response=await axios.get(`http://localhost:4000/api/orders/${userId}`);
      const data=response.data.getAllOrdersOfUser?response.data.getAllOrdersOfUser:[];
      setAllOrder(data);
      console.log(allOrder);
      
      

    } catch (error) {
      toast.error(error?.data?.message);
    }
  }
  useEffect(()=>{
    getAllOrdersOfUser();
  },[]);
  
  return (
    <div className="p-6">
      

    {!orderData ? (
      <p className="text-center  text-2xl text-red-600"></p>
    ):(
      <div>
        <div className="mt-10 p-6 shadow-xl rounded-lg bg-white max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">Order Details</h2>

        <div className="flex gap-6">
          <img
            src={`http://localhost:4000/images/${orderData.cartImage}`}
            className="w-40 h-40 object-cover border rounded"
          />

          <div>
            <p className="text-xl font-semibold">
              <b>Product Name:</b> {orderData.name}
            </p>

            <p className="text-lg mt-2">
              <b>Description:</b> {orderData.description}
            </p>

            <p className="text-lg mt-2">
              <b>UnitPrice:</b> ₹{unitPrice}
            </p>
            <p className="text-lg mt-2">
              <b>Qty:</b> {orderData.quantity}
            </p>


            <div className="flex justify-between mt-20 bg-pink-200 border rounded-xl p-2">
              <p className="text-xl font-semibold">SubTotal</p>
              <p className="text-xl font-semibold">₹{totalPrice}</p>
            </div>

          </div>
        </div>
      </div>
      {/* ==========================cart pricing=== */}
      <div className="mt-20  overflow-x-auto shadow-lg rounded-lg p-8 bg-white border container">
        <h1 className="text-2xl font-bold text-gray-800 mb-2">🛒 Cart Details</h1>
        <hr className="mb-6" />


        {/* Platform Fee */}
        <div className="flex justify-between mb-3 text-lg">
          <p className="text-gray-600">SubTotal of Product Price ({orderData.quantity})</p>
          <p className="font-semibold text-gray-800">₹{totalPrice}</p>
        </div>

        {/* Delivery Fee */}
        <div className="flex justify-between mb-3 text-lg">
          <p className="text-gray-600">Shipping Charge</p>
          <p className="font-semibold text-green-600">{shipping}</p>
        </div>

        <div className="flex justify-between mb-3 text-lg">
          <p className="text-gray-600"> TAX (18%)</p>
          <p className="font-semibold text-green-600">{tax}</p>
        </div>
        <div className="flex justify-between mb-3 text-lg">
          <p className="text-gray-600"> Final Total</p>
          <p className="font-semibold text-green-600">{finalTotal}</p>
        </div>


        {/* Button */}
        <div className="flex justify-center">
          <button onClick={() => addOrder(orderData)}
            className="bg-pink-600 hover:bg-pink-700 transition-all text-white py-3 px-12 rounded-xl text-2xl font-semibold shadow-md"
          >
            Confirm Order
          </button>
        </div>
      </div>
        </div>
    )}
    {/* ================================order list========================== */}
   
  <div className="p-6">
  <h1 className="text-center mt-4 pb-4">My Orders</h1>
    {allOrder.length > 0 ? (
      <div className="space-y-4">
        {allOrder.map((item) => (
          <div
            key={item._id}
            className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden container"
          >
            <div className="p-6">
              <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                
                {/* Product Image */}
                <div className="flex items-center gap-4 lg:w-1/4">
                  <img
                    src={`http://localhost:4000/images/${item.products[0]?.productImage}`}
                    className="w-20 h-20 lg:w-24 lg:h-24 object-cover rounded-lg border-2 border-gray-100"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1 lg:w-1/3">
                  <p className="text-lg font-semibold text-red-500 mb-1 line-clamp-1">
                    {item.products[0]?.productName}
                  </p>

                  
                  <div className="mt-2">
                    <span className="text-xs font-medium px-2 py-1 bg-pink-200 rounded-full">
                      Qty: {item.products[0]?.quantity}
                    </span>
                  </div>
                </div>

                {/* Price */}
                <div className="lg:w-1/6">
                  <p className="text-2xl font-bold text-green-600 bg-green-50 px-4 py-2 rounded-lg">
                    ₹{item.totalAmount?.toFixed(2)}
                  </p>
                </div>

                {/* Date + Status */}
                <div className="lg:w-1/4 text-right">
                  <p className="text-gray-600 text-sm mb-2">
                    <span className="font-medium text-gray-800">Order Date: </span>
                    {new Date(item.createdAt).toLocaleDateString("en-IN", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                    })}
                  </p>

                  <span
                    className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium cursor-pointer ${
                      item.status === "Delivered"
                        ? "bg-green-100 text-green-800"
                        : item.status === "Shipped"
                        ? "bg-blue-100 text-blue-800"
                        : item.status === "Pending"
                        ? "bg-yellow-100 text-yellow-800"
                        : item.status === "Cancelled"
                        ? "bg-red-100 text-red-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    ) : (
      /* No Orders */
      <div className="bg-white rounded-xl shadow-sm p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <BsBagDashFill className="text-5xl text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">
            No orders found
          </h3>
        </div>
      </div>
    )}

  </div> 


    </div>
  );
};

export default Orders;
