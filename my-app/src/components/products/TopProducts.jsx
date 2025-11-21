import React from "react";
import { Link } from "react-router-dom";
import { IoIosHeart } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import { FaCrown } from "react-icons/fa";
import { FaAngleDoubleRight } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useCart } from "../../GlobalCompnt/CartContext";
import Image1 from "../../assets/images/Products/image1.png";
import Image2 from "../../assets/images/Products/image2.png";
import Image3 from "../../assets/images/Products/image3.png";

const productcards = [
  {
    id: 1,
    img: Image1,
    title: "Sony WH-1000XM5 Wireless Industry headset ",
    price: "358",
    likes: 2905,
    discount: "20",
  },
  {
    id: 2,
    img: Image2,
    title: "Levi's Men's Casual Slim Fit Shirt - Brown",
    price: "110",
    likes: "3350",
    discount: "45",
  },
  {
    id: 3,
    img: Image3,
    title: "Square Men's Luxury Oyster Perpetual Watch",
    price: "723",
    likes: "4909",
    discount: "10",
  },
];

const TopProducts = (products) => {
  const { addToCart } = useCart();
  const [post, setPost] = useState(productcards);

  return (
    <div className="min-w-[340px] py-4 dark:bg-[#0f172af6] dark:text-white">
      <div>
        {/* heading */}
        <div className="bg-yellow-500 dark:bg-yellow-700 mb-8 py-2">
          <div className=" my-3 text-center sm:text-start container mx-auto  px-4 sm:px-0">
            <p
              data-aos="fade-right"
              data-aos-duration="500"
              className="py-1 text-white text-sm lg:text-xl "
            >
              Top Rated Products For You
            </p>
            <h1
              data-aos="fade-right"
              data-aos-duration="500"
              data-aos-delay="200"
              className="py-1 text-3xl sm:text-5xl
          font-bold text-white"
            >
              Top Rated Products
            </h1>
            <p
              data-aos="fade-right"
              data-aos-duration="300"
              data-aos-delay="300"
              className="py-2 text-sm lg:text-xm text-white"
            >
              Shop the latest men’s and women’s fashion, footwear, and
              accessories – discover trendy styles at unbeatable prices
            </p>
          </div>
        </div>
        {/* Trending Items  */}
        <div className="p-4 py-6">
          <div
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3
            place-items-center container mx-auto "
            data-aos="fade-up"
          >
            {post.map((data) => {
              const discount = Number(data.price * data.discount) / 100;
              const discountPrice = String(data.price - discount);
              const fixedTitle =
                data.title.length > 45
                  ? data.title.slice(0, 45) + "..."
                  : data.title;

              return (
                <div
                  className="group w-70 my-2 flex flex-col justify-between relative 
                        mx-3 shadow-2xl rounded-3xl overflow-hidden dark:border-gray-500 dark:border hover:bg-yellow-600 hover:scale-110 transition-all duration-200"
                  key={data.id}
                >
                  {/* upper elements */}
                  <div className="flex justify-between items-center w-full px-3 pt-3 select-none">
                    <div className="TopRated ">
                      <FaCrown className="text-yellow-600 group-hover:text-black w-8" />
                    </div>
                    <div className="rounded-xl py-1 px-3 bg-indigo-500 text-white ">
                      <span>{data.discount}%</span>
                    </div>
                  </div>
                  {/* product-image  */}
                  <div className="flex justify-center items-center select-none">
                    <img
                      src={data.img}
                      alt=""
                      className="w-40 group-hover:scale-115 transition-all duration-300"
                    />
                  </div>
                  {/* Footer bar  */}
                  <div className="p-2 dark:bg-gray-400  ">
                    <div className="text-center ">
                      <p className="text-end  text-xl mx-3 ">
                        <span className="text-red-500 group-hover:text-white">
                          {discountPrice}$
                        </span>
                        <span className="text-sm px-1  line-through ">
                          {data.price}$
                        </span>
                      </p>
                      <h1 className="dark:text-gray-800 group-hover:text-white md:sm lg:text-sm xl:text-base font-bold py-2">
                        <a href="#" className="">
                          {fixedTitle}
                        </a>
                      </h1>
                    </div>
                    <div className="flex justify-evenly">
                      <Link
                        to="cart"
                        onClick={() => addToCart(data)}
                        className="flex justify-center items-center rounded-xl py-2 px-3 bg-[#65ca9c] text-white
                          font-bold text-xs xl:text-sm active:scale-95 hover:bg-blue-600 "
                      >
                        Buy Now
                      </Link>
                      {/* cart button  */}
                      <button
                        onClick={() => addToCart(data)}
                        className={`py-2 px-3 flex gap-2 items-center text-gray-400
                            hover:text-black cursor-pointer hover:bg-gray-300 rounded-xl
                            active:scale-95 dark:text-gray-700 group-hover:text-white
                            dark:group-hover:text-gray-700`}
                      >
                        <FaCartShopping />
                        <span className="">Add to cart</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="text-white flex justify-center py-3 my-1">
          <Link
            to="/products"
            className="group py-2 px-3 rounded-2xl bg-amber-600 
                  flex justify-between items-center whitespace-nowrap w-[80px] 
                  hover:w-[120px] transition-width duration-300 overflow-hidden cursor-default active:scale-95"
          >
            View All
            <FaAngleDoubleRight className="scale-0 group-hover:scale-100 transition-all duration-300 " />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TopProducts;
