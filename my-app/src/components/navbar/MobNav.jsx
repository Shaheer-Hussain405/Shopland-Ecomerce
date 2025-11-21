import React from "react";
import { Link } from "react-router-dom";

const MobNav = () => {
  return (
    <div className="bg-white min-w-[340px] sm:hidden">
      <div className=" fixed  bg-white w-full h-full flex flex-col items-center z-600">
        <nav className="flex flex-col gap-8 justify-start items-center mt-15">
          <Link to="/" className="text-xl font-semibold">
            Home
          </Link>
          <Link to="/Products" className="text-xl font-semibold">
            Top Rated
          </Link>
          <Link to="/products" className="text-xl font-semibold">
            Mens Wear
          </Link>
          <Link to="/products" className="text-xl font-semibold">
            Electronics
          </Link>
          <Link to="/cart" className="text-xl font-semibold">
            Cart
          </Link>
          <Link to="/devteam" className="text-xl font-semibold">
            Dev-Team
          </Link>
        </nav>

        <div className="text-center text-[12px] text-gray-400 mt-25">
          <span>Designed & Developed By @Shaheer-Hussain</span>
        </div>
      </div>
    </div>
  );
};

export default MobNav;
