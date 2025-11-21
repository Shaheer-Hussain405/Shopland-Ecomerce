import { Link } from "react-router-dom";
import React from "react";
import Logo from "../../assets/images/logo.png";
import { IoMdSearch } from "react-icons/io";
import { FaBasketShopping } from "react-icons/fa6";
import { useState, useEffect, useRef } from "react";
import "./Navbar.css";
import Lowernav from "./Lowernav";
import MobNav from "./MobNav";
import { FaBarsStaggered } from "react-icons/fa6";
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
  },
  {
    id: 2,
    img: Image2,
    title: "Levi's Men's Casual Slim Fit Shirt - Brown",
    price: "110",
  },
  {
    id: 3,
    img: Image3,
    title: "Square Men's Luxury Oyster Perpetual Watch",
    price: "723",
  },
  {
    id: 4,
    img: Image4,
    title: "Aurelia Wear , Classic Brown Linen Women’s Shirt",
    price: "234",
  },
  {
    id: 5,
    img: Image5,
    title: "Ela de Pure – Radiance Glow Hydrating Face Cream",
    price: "23",
  },
];

const Navbar = () => {
  // SearchList Function
  const [query, setQuery] = useState("");
  const [filterd, setFiltered] = useState([]);
  const searchRef = useRef(null);
  const [isOn, setIsOn] = useState(false);

  const Handelsearch = (e) => {
    const prcValue = e.target.value;
    setQuery(prcValue);

    if (prcValue.trim() === "") {
      setFiltered([]);
    } else {
      const Matches = productcards.filter((item) =>
        item.title.toLowerCase().includes(prcValue.toLowerCase())
      );
      setFiltered(Matches); // saves collected data
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setFiltered([]); // close dropdown
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
  }, []);

  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );

  // darkMode
  useEffect(() => {
    const element = document.documentElement;

    if (theme === "dark") {
      element.classList.add("dark");
      // document.documentElement.style.backgroundColor = "#0f172a";
      localStorage.setItem("theme", "dark");
    } else {
      element.classList.remove("dark");
      // document.documentElement.style.backgroundColor = "#fff";
      localStorage.setItem("theme", "light");
    }
  }, [theme]);

  return (
    <div className="min-w-[340px]  sticky top-0 z-[300] ">
      <div className="shadow-md  ">
        {/* upper navbar  */}
        <div className="flex justify-center bg-amber-200/95 py-1 dark:bg-amber-900 text-black dark:text-white ">
          <div className="container flex justify-between items-center mainNav ">
            {/* Logo  */}
            <div>
              <Link
                to="/"
                className="font-bold text-xl sm:text-2xl pl-3 flex items-center sm:gap-2"
              >
                <img src={Logo} alt="" className="w-13" />
                ShopLand
              </Link>
            </div>
            {/* right bar  */}
            <div className="flex items-center gap-3 sm:gap-4">
              {/* search bar */}
              <div className="group relative searchbar ">
                <input
                  ref={searchRef}
                  type="text"
                  id="search"
                  value={query}
                  onChange={Handelsearch}
                  placeholder="Search"
                  className={`peer w-[200px] py-2 px-2 focus:w-[300px]
              transition-all duration-300 dark:border-[#0f172a] border-gray-300
              rounded-full cursor-pointer focus:cursor-text focus:outline-none 
              focus:border focus:border-amber-300 text-sm pr-[2.5rem]
              bg-white dark:bg-[#0f172a] text-black dark:text-white`}
                />
                <IoMdSearch
                  className="absolute top-1/2 -translate-y-1/2
            right-3 text-xl sm:text-2xl text-gray-500 peer-focus:text-amber-300"
                />
                <div
                  className="absolute top-10 left-0 w-full 
              max-h-[240px] bg-white/95 z-[400] shadow-2xl rounded-lg dark:bg-[#0f172a]"
                >
                  {filterd.length > 0 && (
                    <ul className="max-h-[220px] overflow-y-auto my-3 ">
                      {filterd.map((data) => (
                        <li
                          key={data.id}
                          className=" hover:bg-gray-100 dark:hover:bg-gray-500 w-full py-1  h-auto"
                        >
                          <a href="#" className="flex gap-3 items-center">
                            <img
                              src={data.img}
                              alt=""
                              className="max-h-[65px]"
                            />
                            <h2 className="text-sm hover:text-orange-400 dark:hover:text-orange-300 py-3">
                              {data.title}
                            </h2>
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
              {/* Order button  */}
              <button
                className={`hidden bg-gradient-to-r from-amber-500 to-amber-600 p-1 px-2 text-white 
              rounded-full group overflow-hidden sm:flex gap-2 
            items-center active:scale-95 cursor-pointer dark:from-[#0f172a] dark:to-[#0f172a] dark:border-0`}
              >
                <span className=" hidden group-hover:block transition-all duration-300 ">
                  Order
                </span>
                <FaBasketShopping className="text-xl" />
              </button>
              {/* day night button  */}
              <div
                className={`daynight relative w-[57px] h-[20px] bg-amber-600 rounded-full items-center 
              justify-end scale-75 sm:scale-100 select-none sm:flex hidden  ${
                theme === "dark" ? "justify-start" : "justify-end"
              } ${
                  theme === "dark"
                    ? "bg-slate-800 shadow-inner"
                    : "bg-amber-500 shadow-lg"
                }`}
                onClick={() => setTheme(theme === "light" ? "dark" : "light")}
              >
                <div
                  className={`absolute top-1/2 -translate-1/2 left-1 h-[12px] w-[12px] 
                rounded-full transition-all duration-300 ${
                  theme === "dark" ? "translate-x-8" : "-translate-x-0"
                } ${theme === "dark" ? "bg-white" : "bg-slate-900"}`}
                ></div>
                <span
                  className={`px-2 cursor-pointer text-[12px] font-bold ${
                    theme === "dark" ? "hidden" : "block"
                  }`}
                >
                  Night
                </span>
                <span
                  className={`px-2 cursor-pointer text-[12px] text-white font-bold  ${
                    theme === "dark" ? "block" : "hidden"
                  }`}
                >
                  Day
                </span>
              </div>
              {/* bars  */}
              <div>
                <div
                  onClick={() => setIsOn(!isOn)}
                  className="mr-3 p-3 scale-110 sm:hidden"
                >
                  <FaBarsStaggered />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={`${isOn ? "block" : "hidden"}`}>
        <MobNav />
      </div>
    </div>
  );
};

export default Navbar;
