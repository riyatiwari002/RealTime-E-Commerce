import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GrTooltip, GrUserAdmin } from "react-icons/gr";
import { IoMdClose } from "react-icons/io";
import { FaTrashAlt, FaPlusCircle } from "react-icons/fa";
import { BsBagDashFill } from "react-icons/bs";
import axios from "axios";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
import { useCart } from "../context/CartContext";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const AdminPanel = () => {
  const { clearCart } = useCart();
  const logout = () => {
    Cookies.remove("userInfo");
    clearCart();
    navigate("/login");
  };
  const navigate = useNavigate();

  const [selectedMenu, setSelectedMenu] = useState("users");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const [formData, setFormdata] = useState({ name: "" });
  const [allCategory, setAllCategory] = useState([]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // ===================== CATEGORY FUNCTIONS =====================
  const handleCategory = (e) => {
    const { name, value } = e.target;
    setFormdata({ ...formData, [name]: value });
  };

  const addCategory = async () => {
    try {
      const { name } = formData;
      if (!name) return toast.warn("Please enter category name");
      const response = await axios.post(
        "http://localhost:4000/api/categories",
        { name }
      );
      toast.success("Category added successfully");
      setAllCategory([...allCategory, response.data.category]);
      setFormdata({ name: "" });
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add category");
    }
  };

  const getAllCategory = async () => {
    try {
      const response = await axios.get("http://localhost:4000/api/categories");
      const data = response.data.categories || [];
      setAllCategory([...data]);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch categories"
      );
    }
  };

  const deleteCategory = async (catId) => {
    try {
      if (!catId) return toast.error("Category ID not found");
      await axios.delete(`http://localhost:4000/api/categories/${catId}`);
      setAllCategory(allCategory.filter((category) => category._id !== catId));
      toast.success("Category deleted successfully ✅");
    } catch (error) {
      toast.error(error.response?.data?.message || "Error deleting category");
    }
  };

  // ===================== PRODUCT FUNCTIONS =====================
  const [allProduct, setAllProduct] = useState([]);

  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryId: "",
    image: null,
  });

  const handleProductChange = (e) => {
    const { name, value } = e.target;
    setProductData({ ...productData, [name]: value });
  };

  const handleImageChange = (e) => {
    setProductData({ ...productData, image: e.target.files[0] });
  };

  const addProduct = async () => {
    try {
      const { name, description, price, stock, categoryId, image } =
        productData;
      const formDataToSend = new FormData();
      formDataToSend.append("name", name);
      formDataToSend.append("description", description);
      formDataToSend.append("price", price);
      formDataToSend.append("stock", stock);
      formDataToSend.append("categoryId", categoryId);
      formDataToSend.append("Image", image);

      const response = await axios.post(
        "http://localhost:4000/api/products",
        formDataToSend
      );

      setAllProduct([...allProduct, response.data.product]);
      toast.success("Product added successfully ✅");

      setProductData({
        name: "",
        description: "",
        price: "",
        stock: "",
        categoryId: "",
        image: null,
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Error adding product");
    }
  };

  
  const getAllProduct = async () => {
    try {
      const response = await axios.get(`http://localhost:4000/api/products?page=${page}`);
      const data = response.data.getAllPro ? response.data.getAllPro : [];
      setAllProduct(data);
    } catch (error) {
      console.error(error?.data?.message || "failed");
      toast.error(
        error.response?.data?.message ||
          "something went wrong while fetching data"
      );
    }
  };

  const [editMode, setEditMode] = useState(false);
  const [editId, setEditId] = useState(null);

  const handleEdit = (product) => {
    setEditMode(true);
    setEditId(product._id);
    setProductData({
      name: product.name,
      categoryId: product.categoryId,
      description: product.description,
      price: product.price,
      stock: product.stock,
      image: product.image,
    });
  };
  const updateProduct = async () => {
    try {
      const { description, price, stock } = productData;
      const updateProduct = { description, price, stock };

      const response = await axios.put(
        `http://localhost:4000/api/products/${editId}`,
        updateProduct
      );
      toast.success("product updated successfully");
      setEditMode(false);
      setEditId(null);
      setProductData({
        name: "",
        description: "",
        price: "",
        stock: "",
        categoryId: "",
        image: null,
      });
      getAllProduct();
    } catch (error) {
      console.error(error.response?.data || "failed");
      toast.error(
        error.response?.data?.message ||
          "something went wrong while updating product"
      );
    }
  };

  const deleteProduct = async (productId) => {
    try {
      if (!productId) {
        return toast.warn("Product Id is not found");
      }
      const response = await axios.delete(
        `http://localhost:4000/api/products/${productId}`
      );
      setAllProduct(allProduct.filter((product) => product._id !== productId));
      toast.success("Product deleted successfully✅");
    } catch (error) {
      console.error(error.response?.data);
      toast.error(
        error.response?.data?.message ||
          "something went wrong while deleting data"
      );
    }
  };

  const [allUsers, setAllUsers] = useState([]);
  const getAllUser = async () => {
    try {
      const response = await axios.get("http://localhost:4000/api/admin/users");
      const data = response.data.getAllUsers ? response.data.getAllUsers : [];
      const users = data.filter((u) => u.role !== "admin");
      setAllUsers(users);
    } catch (error) {
      console.error(error.response?.data);
      toast.error(
        error.response?.data?.message ||
          "something went wrong while fetching data"
      );
    }
  };

  const changeUserStatus = async (userId, curStatus) => {
    try {
      const newStatus = curStatus === "active" ? "inactive" : "active";
      const response = await axios.patch(
        `http://localhost:4000/api/admin/user/${userId}/status`,
        { status: newStatus }
      );

      setAllUsers((prev) =>
        prev.map((u) => (u._id === userId ? { ...u, status: newStatus } : u))
      );
    } catch (error) {
      console.error(error.response?.data);
      toast.error(
        error.response?.data?.message ||
          "something went wrong while fetching data"
      );
    }
  };

  // ================================= ORDERS SECTION - CORRECTED =================
  const [orders, setOrders] = useState([]);
  const [filterOrder, setFilterOrder] = useState([]);
  const [orderUser, setOrderUser] = useState({
    name: "",
    userId: "",
  });

  const handleOrders = (e) => {
    const value = e.target.value;
    const matched = allUsers.find((u) => u.name === value);

    setOrderUser({
      name: value,
      userId: matched?._id || "",
    });
  };

  const filterOrdersByUserName = () => {
    if (!orderUser.userId) return setFilterOrder([...orders]);
    const filtered = orders.filter((o) => o.userId === orderUser.userId);
    setFilterOrder(filtered);
  };

  const [page,setPage]=useState(1);
  const [nextPage,setNextPage]=useState(null);
  const [totalPages,setTotalPages]=useState(1);
  const fetchOrders = async (page=1) => {
    try {
       
      const res = await axios.get(`http://localhost:4000/api/orders?page=${page}`);
      setOrders(res.data.orders || []);
      setFilterOrder(res.data.orders || []);
      setPage(res.data.page);
      setNextPage(res.data.nextPage);
      setTotalPages(res.data.totalPages);
    } catch {
      toast.error("Failed to load orders");
    }
  };

  //  CORRECTED STATUS UPDATE FUNCTION
  const updateOrderStatus = async (orderId, currentStatus) => {
    let newStatus;

    // Fixed the status progression logic
    if (currentStatus === "Pending") {
      newStatus = "Shipped";
    } else if (currentStatus === "Shipped") {
      newStatus = "Delivered";
    } else {
      newStatus = "Delivered"; // Or handle other cases as needed
    }

    try {
      const response = await axios.put(
        `http://localhost:4000/api/orders/${orderId}`,
        { status: newStatus }
      );

      // Update both orders and filterOrder states to keep them in sync
      setOrders((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );
      setFilterOrder((prev) =>
        prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
      );

      toast.success("Order status updated successfully");
    } catch (error) {
      toast.error("Failed to update order status");
    }
  };

  // Clear filter function
  const clearFilter = () => {
    setOrderUser({ name: "", userId: "" });
    setFilterOrder(orders);
  };
  // ===============================report section api===============
const [data,setData]=useState('');

  const selectHandler=(e)=>{
   setData(e.target.value);
  }

  const [summary, setSummary] = useState([]);
  const [dailySales,setDailySales]=useState([]);
  const [monthlySales,setMonthlySales]=useState([]);

  const getSalesReport = async () => {
    const reponse = await axios.get("http://localhost:4000/api/admin/reports");
    setSummary(reponse.data.summary);
    const formatedDailySales=reponse.data.dailySales.map((daily)=>({
      date:daily._id,
      sales:daily.totalOrders,
      revenue:daily.totalRevenue,
      
    }))
    setDailySales(formatedDailySales);
    const formatedMonthlySales=reponse.data.monthlySales.map((monthly)=>({
      date:monthly._id,
      sales:monthly.totalOrders,
      revenue:monthly.totalRevenue

    }))
    setMonthlySales(formatedMonthlySales);
  };
  // ========================= FIRST LOAD ===========================
  useEffect(() => {
    getAllCategory();
    getAllProduct(page);
    getAllUser();
    fetchOrders(page);
    getSalesReport();
  }, [page]);

  return (
    <div className="flex bg-gray-100 text-gray-800 h-screen text-center">
      {/* Sidebar */}
      <div
        className={`fixed md:static z-20 bg-white shadow-lg p-5 flex flex-col justify-between transition-transform duration-300 ${
          isSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0 lg:fixed top-0 h-100"
        }`}
      >
        <div>
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-2">
              <GrUserAdmin className="text-2xl text-pink-600" />
              <h2 className="text-xl font-bold text-gray-800">Admin Panel</h2>
            </div>
            <IoMdClose
              onClick={toggleSidebar}
              className="text-xl cursor-pointer md:hidden"
            />
          </div>

          <ul className="space-y-3">
            {["users", "reports", "products", "categories", "orders"].map(
              (item) => (
                <li
                  key={item}
                  onClick={() => setSelectedMenu(item)}
                  className={`capitalize px-4 py-2 rounded-md cursor-pointer text-sm font-semibold transition ${
                    selectedMenu === item
                      ? "bg-pink-600 text-white"
                      : "hover:bg-pink-100"
                  }`}
                >
                  {item}
                </li>
              )
            )}
          </ul>
        </div>

        <button
          onClick={logout}
          className="bg-red-500 text-white py-2 rounded-md hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 pt-6 md:ml-100 mr-10 overflow-y-auto">
        {/* USERS SECTION */}
        {selectedMenu === "users" && (
          <div className="w-full container">
            <h2 className="text-xl font-semibold mb-4">All Registered Users</h2>
            <table className="w-full border border-gray-300 bg-white rounded-lg overflow-hidden">
              <thead className="bg-pink-100 text-gray-800">
                <tr>
                  <th className="py-2 px-3 text-left">Name</th>
                  <th className="py-2 px-3 text-left">Email</th>
                  <th className="py-2 px-3 text-left">Role</th>
                  <th className="py-2 px-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {allUsers.map((u) => (
                  <tr
                    key={u._id}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    <td className="py-2 px-3">{u.name}</td>
                    <td className="py-2 px-3">{u.email}</td>
                    <td className="py-2 px-3 capitalize">{u.role}</td>
                    <td className="py-2 px-3">
                      <span
                        onClick={() => changeUserStatus(u._id, u.status)}
                        className={`px-3 py-1 rounded-full text-sm cursor-pointer ${
                          u.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {u.status === "active" ? "Active" : "Inactive"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* CATEGORY SECTION */}
        {selectedMenu === "categories" && (
          <div>
            <h2 className="text-xl font-semibold mb-6">Manage Categories</h2>

            <div className="flex gap-3 items-center mb-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleCategory}
                placeholder="Enter category name"
                className="border border-gray-300 rounded-md px-3 py-2 w-64 focus:outline-pink-400"
              />
              <button
                onClick={addCategory}
                className="flex items-center gap-2 bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition"
              >
                <FaPlusCircle /> Add
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {allCategory.map((category) => (
                <div
                  key={category._id}
                  className="flex justify-between items-center bg-white border border-gray-200 rounded-md p-4 shadow-sm hover:shadow-md transition"
                >
                  <span className="font-medium text-gray-800 capitalize">
                    {category.name}
                  </span>
                  <button
                    onClick={() => deleteCategory(category._id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRODUCTS SECTION */}
        {selectedMenu === "products" && (
          <div>
            <h2 className="text-xl font-semibold mb-6">Add New Product</h2>

            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  value={productData.name}
                  onChange={handleProductChange}
                  disabled={editMode}
                  placeholder="Product Name"
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  type="text"
                  name="description"
                  value={productData.description}
                  onChange={handleProductChange}
                  placeholder="Product Description"
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  type="number"
                  name="price"
                  value={productData.price}
                  onChange={handleProductChange}
                  placeholder="Price"
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
                <input
                  type="number"
                  name="stock"
                  value={productData.stock}
                  onChange={handleProductChange}
                  placeholder="Stock"
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
                <select
                  name="categoryId"
                  value={productData.categoryId}
                  onChange={handleProductChange}
                  disabled={editMode}
                  className="border border-gray-300 rounded-md px-3 py-2"
                >
                  <option value="">Select Category</option>
                  {allCategory.map((cat) => (
                    <option key={cat._id} value={cat._id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <input
                  type="file"
                  name="image"
                  onChange={handleImageChange}
                  disabled={editMode}
                  className="border border-gray-300 rounded-md px-3 py-2"
                />
              </div>

              <button
                onClick={editMode ? updateProduct : addProduct}
                className="mt-5 flex items-center gap-2 bg-pink-600 text-white px-5 py-2 rounded-md hover:bg-pink-700 transition"
              >
                <FaPlusCircle /> {editMode ? "Update Product" : "Add product"}
              </button>
            </div>
            {/* PRODUCTS LIST */}
            <div className="mt-10">
              <h2 className="text-2xl font-semibold mb-4">Product List</h2>

              <div className="overflow-x-auto shadow-lg rounded-lg">
                <table className="min-w-full border border-gray-300">
                  <thead className="bg-pink-600 text-white">
                    <tr>
                      <th className="px-4 py-2 text-left">Name</th>
                      <th className="px-4 py-2 text-left">Price</th>
                      <th className="px-4 py-2 text-left">Stock</th>
                      <th className="px-4 py-2 text-left">Description</th>
                      <th className="px-4 py-2 text-left">Image</th>
                      <th className="px-4 py-2 text-left">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allProduct.map((product) => (
                      <tr
                        key={product._id}
                        className="border-b hover:bg-gray-100 transition"
                      >
                        <td className="px-4 py-3">{product.name}</td>
                        <td className="px-4 py-3">{product.price}</td>
                        <td className="px-4 py-3">{product.stock}</td>
                        <td className="px-4 py-3">{product.description}</td>
                        <td className="px-4 py-3">
                          <div className="flex justify-center">
                            <img
                              src={`http://localhost:4000/images/${product.image}`}
                              className="w-20 h-20 border rounded"
                              alt={product.name}
                            />
                          </div>
                        </td>
                        <td className="px-4 py-3 space-x-3">
                          <div className=" flex gap-4 justify-center">
                            <button
                              className="px-3 py-1  bg-blue-600 text-white rounded hover:bg-blue-700 "
                              onClick={() => handleEdit(product)}
                            >
                              Update
                            </button>
                            <button
                              className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                              onClick={() => deleteProduct(product._id)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
             <div className="flex justify-center mt-5 mb-10 gap-3 ">

  {/* Previous Button */}
  <button
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
    className={`px-4 py-2 rounded-lg border 
    ${page === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-pink-600 text-white"}`}
  >
    Previous
  </button>

  {/* Current Page Indicator */}
  <span className="font-bold text-lg">
    Page {page} of {totalPages}
  </span>

  {/* Next Button */}
  <button
    disabled={!nextPage}
    onClick={() => setPage(nextPage)}
    className={`px-4 py-2 rounded-lg border 
    ${!nextPage ? "bg-gray-300 cursor-not-allowed" : "bg-pink-600 text-white"}`}
  >
    Next
  </button>

</div>
          </div>
        )}

        {/* ORDERS SECTION - CORRECTED */}
        {selectedMenu === "orders" && (
          <div className="bg-gray-50 min-h-screen p-6">
            <div className="max-w-6xl mx-auto">
              {/* Header */}
              <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-200">
                <h2 className="text-2xl font-semibold text-blue-600">
                  Orders Management
                </h2>
              </div>

              {/* Search Section */}
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6 border border-gray-100">
                <p className="text-gray-700 font-medium mb-3">
                  Search Orders by User Name
                </p>

                <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center">
                  <div className="flex-1 w-full">
                    <input
                      list="user-list"
                      value={orderUser.name}
                      onChange={handleOrders}
                      className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter user name"
                    />

                    <datalist id="user-list">
                      {allUsers.map((u) => (
                        <option key={u._id} value={u.name} />
                      ))}
                    </datalist>
                  </div>

                  <button
                    className="bg-pink-600 hover:bg-pink-700 text-white px-6 py-3 rounded-md font-medium transition-colors duration-200 shadow-sm hover:shadow-md whitespace-nowrap"
                    onClick={filterOrdersByUserName}
                  >
                    Filter Orders
                  </button>
                </div>
              </div>

              {/* Orders Count */}
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                Orders ({filterOrder.length})
              </h3>

              {/* Orders List */}
              {filterOrder.length > 0 ? (
                <div className="space-y-4">
                  {filterOrder.map((item) => (
                    <div
                      key={item._id}
                      className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden"
                    >
                      <div className="p-6">
                        <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                          {/* Product Image + Quantity */}
                          <div className="flex items-center gap-4 lg:w-1/4">
                            <div className="relative">
                              <img
                                src={`http://localhost:4000/images/${item.products[0]?.productImage}`}
                                alt="Product"
                                className="w-20 h-20 lg:w-24 lg:h-24 object-cover rounded-lg border-2 border-gray-100 "
                              />
                            </div>
                            
                          </div>
                          

                          {/* Product Info */}
                          <div className="flex-1 lg:w-1/3">
                            <p className="text-lg font-semibold text-red-500 mb-1 line-clamp-1">
                              {item.products[0]?.productName}
                            </p>
                            <p className="text-gray-500 text-sm">
                              <span className="font-medium text-gray-700">
                                Order ID:{" "}
                              </span>
                              {item._id}
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                              <span className="text-xs font-medium px-2 py-1 bg-pink-200 text-black-800 rounded-full">
                                Qty: {item.products[0]?.quantity}
                              </span>
                            </div>
                          </div>

                          {/* Price */}
                          <div className="lg:w-1/6">
                            <p className="text-2xl font-bold text-green-600 tracking-wide bg-green-50 px-4 py-2 rounded-lg inline-block">
                              ₹{item.totalAmount.toFixed(2)}
                            </p>
                          </div>

                          {/* Date + Status */}
                          <div className="lg:w-1/4 text-right">
                            <p className="text-gray-600 text-sm mb-2">
                              <span className="font-medium text-gray-800">
                                Order Date:{" "}
                              </span>
                              {new Date(item.createdAt).toLocaleDateString(
                                "en-IN",
                                {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                }
                              )}
                            </p>
                            <span
                              onClick={() =>
                                updateOrderStatus(item._id, item.status)
                              }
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
                /* No Orders State */
                <div className="bg-white rounded-xl shadow-sm p-12 text-center">
                  <div className="max-w-md mx-auto">
                    <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <BsBagDashFill className="text-5xl text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-700 mb-2">
                      No orders found
                    </h3>
                    <p className="text-gray-500 mb-6">
                      {orderUser.name
                        ? `No orders found for "${orderUser.name}"`
                        : "No orders available"}
                    </p>
                    {orderUser.name && (
                      <button
                        onClick={clearFilter}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-md font-medium transition-colors"
                      >
                        Clear Filter
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
               <div className="flex justify-center mt-5 mb-10 gap-3 ">

  {/* Previous Button */}
  <button
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
    className={`px-4 py-2 rounded-lg border 
    ${page === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-pink-600 text-white"}`}
  >
    Previous
  </button>

  {/* Current Page Indicator */}
  <span className="font-bold text-lg">
    Page {page} of {totalPages}
  </span>

  {/* Next Button */}
  <button
    disabled={!nextPage}
    onClick={() => setPage(nextPage)}
    className={`px-4 py-2 rounded-lg border 
    ${!nextPage ? "bg-gray-300 cursor-not-allowed" : "bg-pink-600 text-white"}`}
  >
    Next
  </button>

</div>
          </div>
        )}
        {/* ============Resports section=============================== */}
        {selectedMenu === "reports" && (
          <div className="container bg-gray-200 shadow-xl mt-10 p-10">
            <h1 className="pt-4">Reports & Analytics</h1>
            <div className="flex justify-evenly mt-20 ">
            
              <div className="bg-green-600 w-60 h-40 text-white text-2xl p-10 rounded-2xl">
                Total Orders <br></br>{summary.totalOrders}📦
              </div>
                <div className="bg-pink-600 w-60 h-40 text-white text-2xl p-10 rounded-2xl">
                Total Revenue &#8377; {summary.totalRevenue} 💰
              </div>
              <div className="bg-blue-600 w-60 h-40 text-white text-2xl p-10 rounded-2xl">
                Total Sales Quantity<br></br> <span>{summary.totalSalesQuantity} ✅</span>
              </div>
            </div>
            <div className="flex justify-end mt-8 mb-10">
              <select
                
                className="border-2 bg-black text-white text-4xl p-2" value={data}  onChange={selectHandler} 
              >
                <option value="">Filter Reports By Date || Month</option>
                <option value="date">Get Salses By Date</option>
                <option value="month">Get Sales By Month</option>
              </select>
            </div>
            {/* ====================charts================= */}
            <div>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data==="date"?dailySales:monthlySales}>
                  <CartesianGrid strokeyDashArray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="#2563eb"
                    strokeWidth={3}
                  ></Line>
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#ef4444"
                    strokeWidth={3}
                  ></Line>
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div>
              <button className="bg-pink-600 text-white text-3xl pt-2 pb-2 pr-4 pl-4 mt-3 rounded" onClick={() => window.open("http://localhost:4000/api/admin/csv")}>Download CSV Report</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
