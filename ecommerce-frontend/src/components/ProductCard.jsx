import React from "react";
import slider1 from "../assets/slider1.jpg";
import { BsArrowRight } from "react-icons/bs";
import { useState,useEffect } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useCart } from "../context/CartContext";
const ProductCard = ({ product,categoryId,page,setPage,setNextPage, setTotalPages,searchText }) => {
  const {addToCart}=useCart()
  const [allProduct, setAllProduct] = useState([]);
  

  const getAllProduct = async (page = 1) => {
  try {
    let url = `http://localhost:4000/api/products?page=${page}`;

    // Agar categoryId hai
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
    toast.error(error.response?.data?.message || "something went wrong");
  }
};

  useEffect(() => {
  getAllProduct(page);
}, [categoryId, page]);

  const finalProducts=product?[product,...allProduct]:allProduct;
  const filteredProducts=allProduct.filter((item)=>
    item.name.toLowerCase().includes(searchText.toLowerCase()) || item.description.toLowerCase().includes(searchText.toLowerCase()));
  return (
   <>
 {filteredProducts.length === 0 ? (
  <div className="w-full h-[60vh] flex items-center justify-center">
    <p className="bg-red-500 font-semibold text-white px-12 py-3 rounded-md text-lg shadow-md">
      No Products Found
    </p>
  </div>
) : (

    <>
     {filteredProducts.map((product)=>(
     <div className="w-90 rounded-2xl p-7 text-center transform hover:scale-105 transition-transform duration-500 bg-white shadow-xl border-t-2.5 border-black-400 border" key={product._id}>
      <div>
        <img src={`http://localhost:4000/images/${product.image}`} alt="" className="w-700 h-45 rounded-2xl" />
      </div>

      <div className="mt-2">
        <p className="text-2xl">{product.name}</p>
        <p className=" text-green-800 font-bold text-lg">{product.description}</p>
        {product.stock>4?(
           <p className="text-blue-500 font-bold mb-1 text-sm">Stock: {product.stock}</p>
        ):product.stock>0?(
           <p className="text-orange-500 font-bold mb-1 text-sm">Only {product.stock} Available</p>
        ):(
           <p className="text-red-500 font-bold mb-1 text-sm">UnAvailable</p>
        )}
        <h4>₹{product.price}</h4>
      </div>
      <div className="mt-4 flex justify-center">
       <button
  onClick={() => addToCart(product)}
  disabled={product.stock === 0}
  className={`flex items-center gap-2 border border-black rounded px-5 py-2 
    ${product.stock === 0 
      ? "bg-gray-400 cursor-not-allowed text-gray-700" 
      : "bg-amber-950 text-white hover:bg-amber-900"} 
    transition-all duration-300`}
>
  <BsArrowRight className="text-lg" />
  <span className="text-white">{product.stock === 0 ? "Out of Stock" : "Add To Cart"}</span>
</button>


      </div>
      
    </div>
    
   ))} 
    </>
  )}

   </>
  );
};

export default ProductCard;


