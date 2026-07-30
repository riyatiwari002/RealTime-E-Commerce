import React, { useState, useEffect } from "react";
import { BsArrowRight } from "react-icons/bs";
import { toast } from "react-toastify";
import axios from "axios";
import { useCart } from "../context/CartContext";

const ProductCard = ({
  product,
  categoryId,
  page,
  setPage,
  setNextPage,
  setTotalPages,
  searchText,
}) => {
  const { addToCart } = useCart();
  const [allProduct, setAllProduct] = useState([]);

  const getAllProduct = async (page = 1) => {
    try {
      let url = `http://localhost:4000/api/products?page=${page}`;

      if (categoryId) {
        url = `http://localhost:4000/api/products/${categoryId}?page=${page}`;
      }

      const response = await axios.get(url);

      setAllProduct(response.data.getAllPro || []);
      setPage(response.data.page);
      setNextPage(response.data.nextPage);
      setTotalPages(response.data.totalPages);
    } catch (error) {
      console.error(error?.data?.message || "failed");
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  useEffect(() => {
    getAllProduct(page);
  }, [categoryId, page]);

  const filteredProducts = allProduct.filter(
    (item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase()) ||
      item.description.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <>
      {filteredProducts.length === 0 ? (
        <div className="w-full h-[40vh] flex items-center justify-center col-span-full">
          <p className="bg-red-500 font-semibold text-white px-6 py-2 rounded-md text-sm shadow-md">
            No Products Found
          </p>
        </div>
      ) : (
        filteredProducts.map((product) => (
          <div
            key={product._id}
            className="w-full max-w-[240px] sm:max-w-[100px] md:max-w-[280px]
            bg-white rounded-xl shadow-md hover:shadow-xl
            transition-all duration-300 hover:-translate-y-1
            flex flex-col overflow-hidden"
          >
            {/* Image */}
            <div className="w-full h-[160px] flex items-center justify-center bg-gray-100">
  <img
    src={`http://localhost:4000/images/${product.image}`}
    alt={product.name}
    className="max-h-full max-w-full object-contain transition duration-300 hover:scale-105"
  />
</div>

            {/* Content */}
            <div className="flex flex-col flex-grow p-3 text-center">
              <p className="text-sm sm:text-base font-semibold truncate">
                {product.name}
              </p>

              <p className="text-green-700 text-xs sm:text-sm line-clamp-2 mt-1 min-h-[32px]">
                {product.description}
              </p>

              {/* Stock */}
              <div className="mt-1">
                {product.stock > 4 ? (
                  <p className="text-blue-500 text-xs font-semibold">
                    Stock: {product.stock}
                  </p>
                ) : product.stock > 0 ? (
                  <p className="text-orange-500 text-xs font-semibold">
                    Only {product.stock} left
                  </p>
                ) : (
                  <p className="text-red-500 text-xs font-semibold">
                    Out of Stock
                  </p>
                )}
              </div>

              {/* Price */}
              <h4 className="text-sm sm:text-base font-bold mt-1">
                ₹{product.price}
              </h4>

              {/* Button */}
              <div className="mt-auto pt-2">
                <button
                  onClick={() => addToCart(product)}
                  disabled={product.stock === 0}
                  className={`w-full flex items-center justify-center gap-2 border rounded px-3 py-1.5 text-xs
                  ${
                    product.stock === 0
                      ? "bg-gray-400 cursor-not-allowed text-gray-700"
                      : "bg-amber-950 text-white hover:bg-amber-900"
                  }
                  transition duration-300`}
                >
                  <BsArrowRight />
                  {product.stock === 0 ? "Out of Stock" : "Add To Cart"}
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </>
  );
};

export default ProductCard;