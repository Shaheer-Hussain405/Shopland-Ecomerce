import { Link } from "react-router-dom";
import { Link as ScrollLink } from "react-scroll";
import React from "react";
import "./Navbar.css";
import { RiArrowDropDownLine } from "react-icons/ri";

const Menubar = [
  {
    id: 1,
    Name: "Home",
    Link: "/",
  },
  {
    id: 2,
    Name: "Top Rated",
    Link: "/products",
  },
  {
    id: 3,
    Name: "Mens Wear",
    Link: "/products",
  },
  {
    id: 4,
    Name: "Electronics",
    Link: "/products",
  },
  {
    id: 1,
    Name: "Cart",
    Link: "/cart",
  },
];

const Dropdowntrends = [
  {
    id: 1,
    Name: "Trending Products",
    Link: "trendy-Prc",
  },
  {
    id: 2,
    Name: "Best Selling",
    Link: "/#",
  },
  {
    id: 3,
    Name: "Top Rated",
    Link: "/#",
  },
];

const Lowernav = () => {
  return (
    <div className="dark:bg-[#0f172a] text-black dark:text-white  bg-white/90 hidden sm:block">
      <div className=" container mx-auto pt-1 px-1 lg:px-20 ">
        <ul className="flex justify-between  decoration-0 outline-0 relative">
          {Menubar.map((data) => (
            <li className=" w-full page-navigations" key={data.id}>
              <Link className="block" to={data.Link}>
                {data.Name}
              </Link>
            </li>
          ))}

          <li className=" trend-nav page-navigations">
            <a href="#" className=" group flex justify-center items-center ">
              Trending
              <RiArrowDropDownLine
                className="text-2xl group-hover:rotate-180 
              transition-all duration-300"
              />
              <div
                className="dropdown-nav absolute z-[1000] top-10 text-sm 
                scale-0 group-hover:scale-100  transition-all duration-300 bg-white 
                rounded-bl-[10px] rounded-br-[10px] overflow-hidden 
                dark:bg-[#0f172a]"
              >
                <ul className="text-black dark:text-white decoration-0 outline-0">
                  {Dropdowntrends.map((data) => (
                    <li key={data.id}>
                      <ScrollLink className="block" href="#trendy-Prc">
                        {data.Name}
                      </ScrollLink>
                    </li>
                  ))}
                </ul>
              </div>
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Lowernav;
