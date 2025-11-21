import React from "react";
import { Link } from "react-router-dom";
import { IoIosHeart } from "react-icons/io";
import { FaCartShopping } from "react-icons/fa6";
import { FaAngleDoubleRight } from "react-icons/fa";
import { useState, useEffect } from "react";
import { useCart } from "../../GlobalCompnt/CartContext";
import Image1 from "../../assets/images/Products/image1.png";
import Image2 from "../../assets/images/Products/image2.png";
import Image3 from "../../assets/images/Products/image3.png";
import Image4 from "../../assets/images/Products/image4.png";
import Image5 from "../../assets/images/Products/image5.png";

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
  {
    id: 4,
    img: Image4,
    title: "Aurelia Wear , Classic Brown Linen Women’s Shirt",
    price: "234",
    likes: "609",
    discount: "5",
  },
  {
    id: 5,
    img: Image5,
    title: "Ela de Pure – Radiance Glow Hydrating Face Cream",
    price: "23",
    likes: "6031",
    discount: "50",
  },
  // {
  //   id: 6,
  //   img: Image6,
  //   title: "",
  //   price: "",
  //   likes: "1034",
  //   discount: "New Collection",
  // },
  // {
  //   id: 7,
  //   img: Image7,
  //   title: "",
  //   price: "",
  //   likes: "4421",
  //   discount: "30",
  // },
  // {
  //   id: 8,
  //   img: Image8,
  //   title: "",
  //   price: "",
  //   likes: "5462",
  //   discount: "25",
  // },
];

const Products = ({ product }) => {
  const { addToCart } = useCart();
  const [post, setPost] = useState(productcards);
  const [like, setLike] = useState([]);

  const Likeshandel = (id) => {
    setLike((prev) => ({
      ...prev,
      [id]: !prev[id], // toggle only this product’s like
    }));

    setPost(
      post.map(
        (data) =>
          data.id === id
            ? {
                ...data,
                likes: like[id]
                  ? Number(data.likes) - 1
                  : Number(data.likes) + 1,
              }
            : data // saving likecount To memory
      )
    );
  };

  return (
    <div
      className="min-w-[340px] p-4 dark:bg-[#0f172af6] dark:text-white"
      id="trendy-Prc"
    >
      <section className="container mx-auto">
        {/* header Section */}
        <div className="text-center my-3 pb-7">
          <p className="py-1 text-sm lg:text-xl ">
            Top Quality Products For You
          </p>
          <h1
            className="py-1 text-amber-500  text-4xl lg:text-5xl
          font-bold"
          >
            Products
          </h1>
          <p className="py-2 text-sm lg:text-xm text-gray-600">
            Shop the latest men’s and women’s fashion, footwear, and accessories
            – discover trendy styles at unbeatable prices
          </p>
        </div>
        {/* body -- Product items  */}
        <div>
          <div
            className="flex overflow-x-auto sm:overflow-x-visible  sm:grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4
            xl:grid-cols-5
            place-items-center  "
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
                  className="w-70 flex-shrink-0 sm:w-60 my-2 flex flex-col justify-between relative 
                mx-3 sm:shadow-2xl rounded-3xl dark:border-gray-500 dark:border"
                  key={data.id}
                >
                  {/* upper elements */}
                  <div className="flex justify-between items-center w-full px-3 pt-3 select-none">
                    <div
                      className="text-xl flex gap-1 cursor-pointer"
                      onClick={() => {
                        Likeshandel(data.id);
                      }}
                    >
                      <IoIosHeart
                        className={`  scale-105 
                    ${like[data.id] ? "text-pink-700" : "text-gray-400"}`}
                      />
                      <span
                        className={`text-sm  select-none  ${
                          like[data.id]
                            ? "text-black dark:text-white"
                            : "text-gray-400"
                        }`}
                      >
                        {data.likes}
                      </span>
                    </div>
                    <div className="rounded-xl py-1 px-3 bg-indigo-500 text-white ">
                      <span>{data.discount}%</span>
                    </div>
                  </div>
                  {/* product-image  */}
                  <div className="flex justify-center items-center select-none">
                    <img src={data.img} alt="" className="w-40" />
                  </div>
                  {/* Footer bar  */}
                  <div className="p-2 dark:bg-gray-400  ">
                    <div className="text-center ">
                      <p className="text-end  text-xl mx-3 ">
                        <span className="text-red-500">{discountPrice}$</span>
                        <span className="text-sm px-1  line-through ">
                          {data.price}$
                        </span>
                      </p>
                      <h1 className="dark:text-gray-800 md:sm lg:text-sm xl:text-base font-bold py-2">
                        <a href="#" className="">
                          {fixedTitle}
                        </a>
                      </h1>
                    </div>
                    <div className="flex justify-evenly">
                      <Link
                        to="cart"
                        onClick={() => addToCart(data)}
                        className="flex items-center rounded-xl py-2 px-3 bg-[#65ca9c] text-white
                  font-bold text-xs xl:text-sm active:scale-95 hover:bg-blue-600 "
                      >
                        Buy Now
                      </Link>
                      {/* cart button  */}
                      <button
                        onClick={() => addToCart(data)}
                        className={`py-2 px-3 flex gap-2 items-center text-gray-400
                    hover:text-black cursor-pointer hover:bg-gray-300 rounded-xl
                    active:scale-95 dark:text-gray-700`}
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
        <div className="text-white flex justify-center py-3 my-2">
          <Link
            to="/products"
            className="group py-2 px-3 rounded-2xl bg-amber-600 
          flex justify-between items-center whitespace-nowrap w-[170px] 
          hover:w-[200px] transition-width duration-300 overflow-hidden cursor-default active:scale-95"
          >
            View more Products
            <FaAngleDoubleRight className="scale-0 group-hover:scale-100 transition-all duration-300 " />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Products;
