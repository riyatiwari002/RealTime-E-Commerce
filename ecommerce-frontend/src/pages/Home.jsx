import React, { useState } from "react";
import Carousel from "react-bootstrap/Carousel";
import slider1 from "../assets/slider1.jpg";
import slider2 from "../assets/slider2.jpg";
import ProductCard from "../components/ProductCard";
import "bootstrap/dist/css/bootstrap.min.css";
import { toast } from "react-toastify";
import { useEffect } from "react";
import axios from "axios";
const Home = ({searchText}) => {
  const [allcategory, setAllCategory] = useState([]);

  const [page, setPage] = useState(1);
  const [nextPage, setNextPage] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  const [selectedCategory, setSelectedCategory] = useState({
    name: "",
    catId: "",
  });
  const inputHandler = (e) => {
    const name = e.target.value;
    const matched = allcategory.find((cat) => cat.name === name);
    if (selectedCategory.catId === matched?._id) {
      setSelectedCategory({
        name: "",
        catId: "",
      });
      return;
    }
    setSelectedCategory({ name, catId: matched?._id || ""});
  };

  const getAllCategories = async () => {
    try {
      const response = await axios.get("http://localhost:4000/api/categories");
      const data = response.data.categories ? response.data.categories : [];
      // console.log(data);

      setAllCategory(data);
    } catch (error) {
      toast.error(error?.data?.message);
    }
  };
  useEffect(() => {
    getAllCategories();
  }, []);

  return (
    <div>
      <Carousel data-bs-theme="dark" interval={3000} pause={false}>
        <Carousel.Item>
          <img className="d-block w-100 h-48 sm:h-64 md:h-80 lg:h-96 object-cover" src={slider1} alt="First slide" />
          <Carousel.Caption>
            <h5 className="text-sm sm:text-base md:text-lg lg:text-xl">New Hot Cosmetics</h5>
            <p className="text-xs sm:text-sm md:text-base">UP TO 50% OFF</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100 h-48 sm:h-64 md:h-80 lg:h-96 object-cover" src={slider2} alt="Second slide" />
          <Carousel.Caption>
            <h5 className="text-sm sm:text-base md:text-lg lg:text-xl">Deals are Here!</h5>
            <p className="text-xs sm:text-sm md:text-base">UPTO 50% OFF</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
      <div className="mt-6 sm:mt-8 md:mt-10 px-3 sm:px-4 md:px-6">
        {/* Heading */}
        <h1 className="text-center text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 tracking-wide">
          OUR PRODUCTS
        </h1>

        <div className="flex flex-col lg:flex-row gap-4 sm:gap-5 md:gap-6 mt-6 sm:mt-8 md:mt-10">
          {/* LEFT FILTER SECTION */}
          <div className="w-full lg:w-56 xl:w-64 bg-white shadow-xl rounded-2xl p-3 sm:p-4 border lg:sticky lg:top-20 h-fit">
            <h2 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-gray-800">
              Filter by Category
            </h2>

            <ul className="space-y-2 sm:space-y-3">
                <li className="flex items-center gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
                   <input  className="w-3 h-3 sm:w-4 sm:h-4 accent-blue-600 cursor-pointer" type="checkbox" checked={selectedCategory.catId===""} onChange={()=>setSelectedCategory({name:"",catId:""})} />
                   <span className="text-xs sm:text-sm text-gray-700 font-medium">All Products</span>
                </li>
              {allcategory.map((cat) => (
                <li
                  key={cat._id}
                  className="flex items-center gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
                >
               
                  <input
                    type="checkbox"
                    className="w-3 h-3 sm:w-4 sm:h-4 accent-blue-600 cursor-pointer"
                    value={cat.name}
                    onChange={inputHandler}
                    checked={selectedCategory.catId === cat._id}
                  />
                  <span className="text-xs sm:text-sm text-gray-700 font-medium">
                    {cat.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT PRODUCT GRID */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4 lg:gap-5 p-2 sm:p-3">
              <ProductCard categoryId={selectedCategory.catId}  page={page} setPage={setPage}
  setNextPage={setNextPage}
  setTotalPages={setTotalPages}  searchText={searchText}/>
            </div>
          </div>
        </div>
      </div>


        
  <div>
     <div className="flex justify-center mt-4 sm:mt-5 mb-6 sm:mb-8 md:mb-10 gap-2 sm:gap-3 px-3">

  {/* Previous Button */}
  <button
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
    className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base rounded-lg border 
    ${page === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-amber-950 text-white"}`}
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
    className={`px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm md:text-base rounded-lg border 
    ${!nextPage ? "bg-gray-300 cursor-not-allowed" : "bg-amber-950 text-white"}`}
  >
    Next
  </button>

</div>

  </div>
    </div>
  );
};

export default Home;


