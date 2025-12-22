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
    <div className="p-6">
      <h2 className="text-3xl font-bold text-center">Your Cart Items</h2>
   {cartItems.length!==0 && (
       <div className="flex justify-end">
        <button onClick={()=>deleteCart(userId)} className=" bg-red-600 cursor-pointer font-semibold text-white p-2 m-2 rounded ">Clear Cart</button>
      </div>
   )}

      {cartItems.length === 0 ? (
        <p className="mt-4 text-gray-600 text-center">No items in cart</p>
      ) : (
        <div className="mt-10">
          <h2 className="text-2xl font-semibold mb-4">Product List</h2>

          <div className="overflow-x-auto shadow-lg rounded-lg">
            <table className="min-w-full border border-gray-300">
              <thead className="bg-pink-600 text-white">
                <tr>
                  <th className="px-4 py-2 text-left">Name</th>
                  <th className="px-4 py-2 text-left">Price</th>
                  <th className="px-4 py-2 text-left">Quantity</th>
                  <th className="px-4 py-2 text-left">Description</th>
                  <th className="px-4 py-2 text-left">Image</th>
                  <th className="px-4 py-2 text-left">Action</th>
                </tr>
              </thead>

              <tbody>
                {cartItems.map((item) => (
                  <tr
                    key={item._id}
                    className="border-b hover:bg-gray-100 transition"
                  >
                    <td className="px-4 py-3">{item.name}</td>
                    <td className="px-4 py-3">₹{item.price}</td>
                    {/* ➕ ➖ Button Section */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => removeCart(item._id)}
                          className="bg-red-300 px-2 py-1 rounded text-xl font-bold"
                        >
                          −
                        </button>

                        <span className="px-3">{item.quantity}</span>

                        <button
                          onClick={() => addToCart(item)}
                          className="bg-green-300 px-2 py-1 rounded text-xl font-bold"
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="px-4 py-3">{item.description}</td>

                    <td className="px-4 py-3">
                      <img
                        src={`http://localhost:4000/images/${item.cartImage}`}
                        className="w-20 h-20 border rounded object-cover"
                      />
                    </td>

                    <td className="px-4 py-3 flex gap-2">
                      <button
                        className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
                        onClick={() => orderNow(item)}
                      >
                        Oder Now
                      </button>
                      <button className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                        onClick={() => removeOrderItem(item._id)}>Remove</button>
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
