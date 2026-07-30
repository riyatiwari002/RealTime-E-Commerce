import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems, removeCart, addToCart ,removeOrderItem,deleteCart} = useCart();
  const navigate = useNavigate();

  const orderNow = (item) => {
    if (!item) return;
    navigate("/order", { state: item });
  };

  const userId=localStorage.getItem("userId");
  return (
    <div className="p-3 sm:p-4 md:p-6">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-center">Your Cart Items</h2>
   {cartItems.length!==0 && (
       <div className="flex justify-end">
        <button onClick={()=>deleteCart(userId)} className="bg-red-600 cursor-pointer font-semibold text-white px-3 sm:px-4 py-1.5 sm:py-2 m-2 rounded text-xs sm:text-sm md:text-base">Clear Cart</button>
      </div>
   )}

      {cartItems.length === 0 ? (
        <p className="mt-4 text-gray-600 text-center text-sm sm:text-base">No items in cart</p>
      ) : (
        <div className="mt-6 sm:mt-8 md:mt-10">
          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-3 sm:mb-4">Product List</h2>

          <div className="overflow-x-auto shadow-lg rounded-lg">
            <table className="min-w-full border border-gray-300">
              <thead className="bg-pink-600 text-white">
                <tr>
                  <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm md:text-base">Name</th>
                  <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm md:text-base">Price</th>
                  <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm md:text-base">Quantity</th>
                  <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm md:text-base hidden md:table-cell">Description</th>
                  <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm md:text-base">Image</th>
                  <th className="px-2 sm:px-3 md:px-4 py-2 text-left text-xs sm:text-sm md:text-base">Action</th>
                </tr>
              </thead>

              <tbody>
                {cartItems.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b hover:bg-gray-100 transition"
                  >
                    <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-xs sm:text-sm md:text-base">{item.name}</td>
                    <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-xs sm:text-sm md:text-base">₹{item.price}</td>
                    {/* ➕ ➖ Button Section */}
                    <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                      <div className="flex items-center gap-1 sm:gap-2 md:gap-3">
                        <button
                          onClick={() => removeCart(item._id)}
                          className="bg-red-300 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-base sm:text-lg md:text-xl font-bold"
                        >
                          −
                        </button>

                        <span className="px-1 sm:px-2 md:px-3 text-xs sm:text-sm md:text-base">{item.quantity}</span>

                        <button
                          onClick={() => addToCart(item)}
                          className="bg-green-300 px-1.5 sm:px-2 py-0.5 sm:py-1 rounded text-base sm:text-lg md:text-xl font-bold"
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3 text-xs sm:text-sm md:text-base hidden md:table-cell">{item.description}</td>

                    <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                      <img
                        src={`http://localhost:4000/images/${item.cartImage}`}
                        className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 border rounded object-cover"
                      />
                    </td>

                    <td className="px-2 sm:px-3 md:px-4 py-2 sm:py-3">
                      <div className="flex flex-col sm:flex-row gap-1 sm:gap-2">
                        <button
                          className="px-2 sm:px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-xs sm:text-sm whitespace-nowrap"
                          onClick={() => orderNow(item)}
                        >
                          Order Now
                        </button>
                        <button className="px-2 sm:px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 text-xs sm:text-sm"
                          onClick={() => removeOrderItem(item._id)}>Remove</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
