import { createContext, useContext, useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import { toast } from "react-toastify";
import Cookies from "js-cookie";
const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const token = Cookies.get("userInfo");
  const [cartItems, setCartItems] = useState([]);
  const [userId, setUserId] = useState(localStorage.getItem("userId"));
  const clearCart = () => setCartItems([]);

  const addToCart = async (product) => {
    try {
      if (!userId) return toast.error("User not logged in!");

      const newCart = {
        name: product.name,
        description: product.description,
        price: product.price,
        productId: product.productId || product._id,
        quantity: 1,
        userId,
        cartImage: product.image,
      };

      const response = await axios.post(
        "http://localhost:4000/api/cart",
        newCart
      );

      const updatedItem = response.data.updatedCart || response.data.addToCart;

      if (!updatedItem) return;

      setCartItems((prev) => {
        const exists = prev.find((i) => i.productId === updatedItem.productId);

        if (exists) {
          //  QUANTITY UPDATE
          return prev.map((i) =>
            i.productId === updatedItem.productId
              ? {
                  ...i,
                  quantity: updatedItem.quantity,
                  price: updatedItem.price,
                }
              : i
          );
        }

        // NEW ADD
        return [...prev, updatedItem];
      });

      toast.success(response.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  const getCartItems = async (userId) => {
    try {
      const response = await axios.get(
        `http://localhost:4000/api/cart/${userId}`,
        { headers: token ? { Authorization: `Bearer ${token}` } : {} }
      );
      const data = response.data.getCartByUserId
        ? response.data.getCartByUserId
        : [];
      setCartItems(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "something went wrong");
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      const storedId = localStorage.getItem("userId");
      if (storedId !== userId) {
        setUserId(storedId);
      }
    }, 500);
    getCartItems(userId);
    return () => clearInterval(interval);
  }, [userId]);

  const removeCart = async (cartId) => {
    try {
      const response = await axios.delete(
        `http://localhost:4000/api/cart/item/${cartId}`
      );

      const oldItem = cartItems.find((item) => item._id === cartId);

      if (response.data.removedItem) {
        setCartItems((prev) =>
          prev.map((item) =>
            item._id === cartId
              ? { ...item, quantity: response.data.removedItem.quantity }
              : item
          )
        );

        toast.warn("quantity reduced");
      } else {
        setCartItems(cartItems.filter((item) => item._id !== cartId));

        toast.error("cart removed successfully");
      }
    } catch (error) {
      console.error(error.response?.data?.message);
      toast.error(error.response?.data?.message);
    }
  };

  const removeOrderItem = async (cartId) => {
    try {
      console.log(cartId);

      const response = await axios.delete(
        `http://localhost:4000/api/cart/carts/${cartId}`
      );
      setCartItems((prev) => prev.filter((item) => item._id !== cartId));
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };
  const deleteCart = async (userId) => {
    try {
      const response = await axios.delete(
        `http://localhost:4000/api/cart/clear/${userId}`
      );
      setCartItems([]);
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        getCartItems,
        removeCart,
        clearCart,
        removeOrderItem,
        deleteCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
