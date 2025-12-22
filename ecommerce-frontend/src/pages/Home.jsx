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
          <img className="d-block w-100" src={slider1} alt="First slide" />
          <Carousel.Caption>
            <h5>New Hot Cosmetics</h5>
            <p>UP TO 50% OFF</p>
          </Carousel.Caption>
        </Carousel.Item>
        <Carousel.Item>
          <img className="d-block w-100" src={slider2} alt="Second slide" />
          <Carousel.Caption>
            <h5>Deals are Here!</h5>
            <p>UPTO 50% OFF</p>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>
      <div className="mt-10">
        {/* Heading */}
        <h1 className="text-center text-3xl font-bold text-gray-800 tracking-wide">
          OUR PRODUCTS
        </h1>

        <div className="flex gap-6 mt-10">
          {/* LEFT FILTER SECTION */}
          <div className="w-72 bg-white shadow-xl rounded-2xl p-5 border sticky top-5 h-fit">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Filter by Category
            </h2>

            <ul className="space-y-3">
                <li className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer">
                   <input  className="w-4 h-4 accent-blue-600 cursor-pointer" type="checkbox" checked={selectedCategory.catId===""} onChange={()=>setSelectedCategory({name:"",catId:""})} />All Products
                </li>
              {allcategory.map((cat) => (
                <li
                  key={cat._id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-100 cursor-pointer"
                >
               
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-blue-600 cursor-pointer"
                    value={cat.name}
                    onChange={inputHandler}
                    checked={selectedCategory.catId === cat._id}
                  />
                  <span className="text-gray-700 text-sm font-medium">
                    {cat.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT PRODUCT GRID */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-3">
              <ProductCard categoryId={selectedCategory.catId}  page={page} setPage={setPage}
  setNextPage={setNextPage}
  setTotalPages={setTotalPages}  searchText={searchText}/>
            </div>
          </div>
        </div>
      </div>


        
  <div>
     <div className="flex justify-center mt-5 mb-10 gap-3 ">

  {/* Previous Button */}
  <button
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
    className={`px-4 py-2 rounded-lg border 
    ${page === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-amber-950 text-white"}`}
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


