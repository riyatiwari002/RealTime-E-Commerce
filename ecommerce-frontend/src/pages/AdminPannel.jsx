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
    <div className="flex bg-gray-100 text-gray-800 min-h-screen text-center overflow-x-hidden">
      {/* Mobile Menu Button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-30 md:hidden bg-pink-600 text-white p-2 rounded-lg shadow-lg"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      {/* Overlay for mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed md:static z-20 bg-white shadow-lg p-3 sm:p-4 md:p-5 flex flex-col justify-between transition-transform duration-300 w-64 sm:w-72 h-screen ${
          isSidebarOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div>
          <div className="flex justify-between items-center mb-6 sm:mb-8">
            <div className="flex items-center gap-2">
              <GrUserAdmin className="text-xl sm:text-2xl text-pink-600" />
              <h2 className="text-lg sm:text-xl font-bold text-gray-800">Admin Panel</h2>
            </div>
            <IoMdClose
              onClick={toggleSidebar}
              className="text-lg sm:text-xl cursor-pointer md:hidden"
            />
          </div>

          <ul className="space-y-2 sm:space-y-3">
            {["users", "reports", "products", "categories", "orders"].map(
              (item) => (
                <li
                  key={item}
                  onClick={() => setSelectedMenu(item)}
                  className={`capitalize px-3 sm:px-4 py-1.5 sm:py-2 rounded-md cursor-pointer text-xs sm:text-sm font-semibold transition ${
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
          className="bg-red-500 text-white py-1.5 sm:py-2 text-xs sm:text-sm rounded-md hover:bg-red-600 transition"
        >
          Logout
        </button>
      </div>

      {/* Main Content */}
      <div className="flex-1 pt-16 md:pt-6 px-3 sm:px-6 md:px-10 overflow-y-auto w-full">
        {/* USERS SECTION */}
        {selectedMenu === "users" && (
          <div className="w-full">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">All Registered Users</h2>
            <div className="overflow-x-auto shadow-lg rounded-lg">
              <table className="w-full border border-gray-300 bg-white rounded-lg overflow-hidden min-w-[600px]">
                <thead className="bg-pink-100 text-gray-800">
                  <tr>
                    <th className="py-2 px-2 sm:px-3 text-left text-xs sm:text-sm">Name</th>
                    <th className="py-2 px-2 sm:px-3 text-left text-xs sm:text-sm">Email</th>
                    <th className="py-2 px-2 sm:px-3 text-left text-xs sm:text-sm">Role</th>
                    <th className="py-2 px-2 sm:px-3 text-left text-xs sm:text-sm">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {allUsers.map((u) => (
                    <tr
                      key={u._id}
                      className="border-t hover:bg-gray-50 transition"
                    >
                      <td className="py-2 px-2 sm:px-3 text-xs sm:text-sm">{u.name}</td>
                      <td className="py-2 px-2 sm:px-3 text-xs sm:text-sm break-all">{u.email}</td>
                      <td className="py-2 px-2 sm:px-3 capitalize text-xs sm:text-sm">{u.role}</td>
                      <td className="py-2 px-2 sm:px-3">
                        <span
                          onClick={() => changeUserStatus(u._id, u.status)}
                          className={`px-2 sm:px-3 py-1 rounded-full text-xs cursor-pointer ${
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
          </div>
        )}

        {/* CATEGORY SECTION */}
        {selectedMenu === "categories" && (
          <div className="w-full">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Manage Categories</h2>

            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 items-stretch sm:items-center mb-6">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleCategory}
                placeholder="Enter category name"
                className="border border-gray-300 rounded-md px-3 py-2 w-full sm:w-64 text-xs sm:text-sm focus:outline-pink-400"
              />
              <button
                onClick={addCategory}
                className="flex items-center justify-center gap-2 bg-pink-600 text-white px-4 py-2 rounded-md hover:bg-pink-700 transition text-xs sm:text-sm"
              >
                <FaPlusCircle /> Add
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {allCategory.map((category) => (
                <div
                  key={category._id}
                  className="flex justify-between items-center bg-white border border-gray-200 rounded-md p-3 sm:p-4 shadow-sm hover:shadow-md transition"
                >
                  <span className="font-medium text-gray-800 capitalize text-xs sm:text-sm">
                    {category.name}
                  </span>
                  <button
                    onClick={() => deleteCategory(category._id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <FaTrashAlt className="text-sm sm:text-base" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PRODUCTS SECTION */}
        {selectedMenu === "products" && (
          <div className="w-full">
            <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Add New Product</h2>

            <div className="bg-white p-4 sm:p-5 md:p-6 rounded-lg shadow-lg border border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="text"
                  name="name"
                  value={productData.name}
                  onChange={handleProductChange}
                  disabled={editMode}
                  placeholder="Product Name"
                  className="border border-gray-300 rounded-md px-3 py-2 text-xs sm:text-sm"
                />
                <input
                  type="text"
                  name="description"
                  value={productData.description}
                  onChange={handleProductChange}
                  placeholder="Product Description"
                  className="border border-gray-300 rounded-md px-3 py-2 text-xs sm:text-sm"
                />
                <input
                  type="number"
                  name="price"
                  value={productData.price}
                  onChange={handleProductChange}
                  placeholder="Price"
                  className="border border-gray-300 rounded-md px-3 py-2 text-xs sm:text-sm"
                />
                <input
                  type="number"
                  name="stock"
                  value={productData.stock}
                  onChange={handleProductChange}
                  placeholder="Stock"
                  className="border border-gray-300 rounded-md px-3 py-2 text-xs sm:text-sm"
                />
                <select
                  name="categoryId"
                  value={productData.categoryId}
                  onChange={handleProductChange}
                  disabled={editMode}
                  className="border border-gray-300 rounded-md px-3 py-2 text-xs sm:text-sm"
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
                  className="border border-gray-300 rounded-md px-3 py-2 text-xs sm:text-sm"
                />
              </div>

              <button
                onClick={editMode ? updateProduct : addProduct}
                className="mt-4 sm:mt-5 flex items-center gap-2 bg-pink-600 text-white px-4 sm:px-5 py-2 rounded-md hover:bg-pink-700 transition text-xs sm:text-sm"
              >
                <FaPlusCircle /> {editMode ? "Update Product" : "Add product"}
              </button>
            </div>
            {/* PRODUCTS LIST */}
            <div className="mt-6 sm:mt-8 md:mt-10 w-full">
              <h2 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6">Product List</h2>

              <div className="overflow-x-auto shadow-lg rounded-lg">
                <table className="min-w-full border border-gray-300 bg-white">
                  <thead className="bg-pink-600 text-white">
                    <tr>
                      <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm">Name</th>
                      <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm">Price</th>
                      <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm">Stock</th>
                      <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm hidden md:table-cell">Description</th>
                      <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm">Image</th>
                      <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allProduct.map((product) => (
                      <tr
                        key={product._id}
                        className="border-b hover:bg-gray-100 transition"
                      >
                        <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-xs sm:text-sm">{product.name}</td>
                        <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-xs sm:text-sm">{product.price}</td>
                        <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-xs sm:text-sm">{product.stock}</td>
                        <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-xs sm:text-sm hidden md:table-cell">{product.description}</td>
                        <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                          <div className="flex justify-center">
                            <img
                              src={`http://localhost:4000/images/${product.image}`}
                              className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 border rounded object-cover"
                              alt={product.name}
                            />
                          </div>
                        </td>
                        <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                          <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4 justify-center">
                            <button
                              className="px-2 sm:px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-xs sm:text-sm whitespace-nowrap"
                              onClick={() => handleEdit(product)}
                            >
                              Update
                            </button>
                            <button
                              className="px-2 sm:px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-xs sm:text-sm"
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
             <div className="flex justify-center mt-4 sm:mt-5 mb-6 sm:mb-8 md:mb-10 gap-2 sm:gap-3 ">

  {/* Previous Button */}
  <button
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
    className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg border 
    ${page === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-pink-600 text-white"}`}
  >
    Previous
  </button>

  {/* Current Page Indicator */}
  <span className="font-bold text-sm sm:text-base md:text-lg flex items-center">
    Page {page} of {totalPages}
  </span>

  {/* Next Button */}
  <button
    disabled={!nextPage}
    onClick={() => setPage(nextPage)}
    className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg border 
    ${!nextPage ? "bg-gray-300 cursor-not-allowed" : "bg-pink-600 text-white"}`}
  >
    Next
  </button>

</div>
          </div>
        )}

        {/* ORDERS SECTION - CORRECTED */}
        {selectedMenu === "orders" && (
          <div className="w-full">
            <div className="max-w-7xl mx-auto">
              {/* Header */}
              <div className="flex justify-between items-center mb-4 sm:mb-6 pb-4 border-b border-gray-200">
                <h2 className="text-xl sm:text-2xl font-semibold text-pink-600">
                  Orders Management
                </h2>
              </div>

              {/* Search Section */}
              <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 mb-4 sm:mb-6 border border-gray-100">
                <p className="text-gray-700 font-medium mb-3 text-sm sm:text-base">
                  Search Orders by User Name
                </p>

                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 items-stretch sm:items-center">
                  <div className="flex-1 w-full">
                    <input
                      list="user-list"
                      value={orderUser.name}
                      onChange={handleOrders}
                      className="w-full px-3 sm:px-4 py-2 sm:py-3 text-sm sm:text-base border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent transition-all duration-200"
                      placeholder="Enter user name"
                    />

                    <datalist id="user-list">
                      {allUsers.map((u) => (
                        <option key={u._id} value={u.name} />
                      ))}
                    </datalist>
                  </div>

                  <button
                    className="bg-pink-600 hover:bg-pink-700 text-white px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-md font-medium transition-colors duration-200 shadow-sm hover:shadow-md whitespace-nowrap"
                    onClick={filterOrdersByUserName}
                  >
                    Filter Orders
                  </button>
                </div>
              </div>

              {/* Orders Count */}
              <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">
                Orders ({filterOrder.length})
              </h3>

              {/* Orders List */}
              {filterOrder.length > 0 ? (
                <div className="space-y-3 sm:space-y-4">
                  {filterOrder.map((item) => (
                    <div
                      key={item._id}
                      className="bg-white rounded-lg sm:rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 overflow-hidden"
                    >
                      <div className="p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                          {/* Product Image + Quantity */}
                          <div className="flex items-center gap-3 sm:gap-4 sm:w-auto">
                            <div className="relative flex-shrink-0">
                              <img
                                src={`http://localhost:4000/images/${item.products[0]?.productImage}`}
                                alt="Product"
                                className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 object-cover rounded-lg border-2 border-gray-100"
                              />
                            </div>
                          </div>

                          {/* Product Info */}
                          <div className="flex-1 min-w-0">
                            <p className="text-base sm:text-lg font-semibold text-pink-600 mb-1 truncate">
                              {item.products[0]?.productName}
                            </p>
                            <p className="text-gray-500 text-xs sm:text-sm break-all">
                              <span className="font-medium text-gray-700">
                                Order ID:{" "}
                              </span>
                              {item._id}
                            </p>
                            <div className="mt-2 flex items-center gap-2">
                              <span className="text-xs font-medium px-2 py-1 bg-pink-100 text-pink-800 rounded-full">
                                Qty: {item.products[0]?.quantity}
                              </span>
                            </div>
                          </div>

                          {/* Price */}
                          <div className="sm:w-auto">
                            <p className="text-lg sm:text-xl md:text-2xl font-bold text-green-600 tracking-wide bg-green-50 px-3 sm:px-4 py-2 rounded-lg inline-block">
                              ₹{item.totalAmount.toFixed(2)}
                            </p>
                          </div>

                          {/* Date + Status */}
                          <div className="sm:w-auto sm:text-right">
                            <p className="text-gray-600 text-xs sm:text-sm mb-2">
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
                              className={`inline-flex items-center px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-medium cursor-pointer ${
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
                <div className="bg-white rounded-lg sm:rounded-xl shadow-sm p-6 sm:p-12 text-center">
                  <div className="max-w-md mx-auto">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <BsBagDashFill className="text-4xl sm:text-5xl text-gray-400" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-semibold text-gray-700 mb-2">
                      No orders found
                    </h3>
                    <p className="text-sm sm:text-base text-gray-500 mb-6">
                      {orderUser.name
                        ? `No orders found for "${orderUser.name}"`
                        : "No orders available"}
                    </p>
                    {orderUser.name && (
                      <button
                        onClick={clearFilter}
                        className="bg-pink-600 hover:bg-pink-700 text-white px-4 sm:px-6 py-2 text-sm sm:text-base rounded-md font-medium transition-colors"
                      >
                        Clear Filter
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
               <div className="flex justify-center mt-4 sm:mt-5 mb-6 sm:mb-10 gap-2 sm:gap-3">

  {/* Previous Button */}
  <button
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
    className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg border 
    ${page === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-pink-600 text-white hover:bg-pink-700"}`}
  >
    Previous
  </button>

  {/* Current Page Indicator */}
  <span className="font-bold text-sm sm:text-base flex items-center">
    Page {page} of {totalPages}
  </span>

  {/* Next Button */}
  <button
    disabled={!nextPage}
    onClick={() => setPage(nextPage)}
    className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm rounded-lg border 
    ${!nextPage ? "bg-gray-300 cursor-not-allowed" : "bg-pink-600 text-white hover:bg-pink-700"}`}
  >
    Next
  </button>

</div>
          </div>
        )}
        {/* ============Reports section=============================== */}
        {selectedMenu === "reports" && (
          <div className="w-full">
            <div className="bg-gray-200 shadow-xl p-4 sm:p-6 md:p-8 rounded-lg">
            <h1 className="text-xl sm:text-2xl md:text-3xl font-bold mb-6 sm:mb-8">Reports & Analytics</h1>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            
              <div className="bg-green-600 w-full h-32 sm:h-36 md:h-40 text-white text-sm sm:text-base md:text-xl lg:text-2xl p-4 sm:p-6 rounded-2xl flex flex-col justify-center items-center">
                <span className="font-semibold">Total Orders</span>
                <span className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">{summary.totalOrders} 📦</span>
              </div>
              <div className="bg-pink-600 w-full h-32 sm:h-36 md:h-40 text-white text-sm sm:text-base md:text-xl lg:text-2xl p-4 sm:p-6 rounded-2xl flex flex-col justify-center items-center">
                <span className="font-semibold">Total Revenue</span>
                <span className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">₹{summary.totalRevenue} 💰</span>
              </div>
              <div className="bg-blue-600 w-full h-32 sm:h-36 md:h-40 text-white text-sm sm:text-base md:text-xl lg:text-2xl p-4 sm:p-6 rounded-2xl flex flex-col justify-center items-center">
                <span className="font-semibold">Total Sales Quantity</span>
                <span className="text-2xl sm:text-3xl md:text-4xl font-bold mt-2">{summary.totalSalesQuantity} ✅</span>
              </div>
            </div>
            <div className="flex justify-center sm:justify-end mt-6 sm:mt-8 mb-6 sm:mb-8">
              <select
                className="border-2 bg-black text-white text-xs sm:text-sm md:text-base lg:text-lg px-3 py-2 rounded w-full sm:w-auto max-w-md" 
                value={data}  
                onChange={selectHandler} 
              >
                <option value="">Filter Reports By Date || Month</option>
                <option value="date">Get Sales By Date</option>
                <option value="month">Get Sales By Month</option>
              </select>
            </div>
            {/* ====================charts================= */}
            <div className="w-full overflow-x-auto bg-white p-4 rounded-lg shadow-md">
              <ResponsiveContainer width="100%" height={250} minWidth={300}>
                <LineChart data={data==="date"?dailySales:monthlySales}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" tick={{ fontSize: 10 }} angle={-45} textAnchor="end" height={80} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="sales"
                    stroke="#2563eb"
                    strokeWidth={2}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#ef4444"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-6 flex justify-center sm:justify-start">
              <button 
                className="bg-pink-600 hover:bg-pink-700 text-white text-sm sm:text-base md:text-lg px-4 sm:px-6 py-2 sm:py-3 rounded-lg shadow-md transition-colors w-full sm:w-auto" 
                onClick={() => window.open("http://localhost:4000/api/admin/csv")}
              >
                Download CSV Report
              </button>
            </div>
          </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
