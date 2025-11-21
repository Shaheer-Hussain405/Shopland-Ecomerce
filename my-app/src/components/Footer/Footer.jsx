import React from "react";
import { Link } from "react-router-dom";
import { IoLogoYoutube } from "react-icons/io";
import { FaFacebookSquare } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";

const Footer = () => {
  return (
    <div className="bg-[#131313] rounded-t-lg min-w-[340px]">
      <div className="container mx-auto text-white p-3 pb-0 pt-10 ">
        <div className=" grid grid-cols-1   md:grid-cols-3">
          <div className="flex flex-col gap-6  mt-10">
            <div>
              <h4 className="text-xl font-semibold mb-2">Signup to ShopLand</h4>
              <p className="text-gray-200">
                Join our community by signing up today and get instant access to
                member-only discounts, exclusive product launches, and special
                seasonal offers.
              </p>
            </div>
            <div className="flex justify-between py-3 px-4 border-1 border-white rounded-lg w-full max-w-md">
              <input
                type="text"
                className="w-full border-0 outline-0 pr-3"
                placeholder="enter email address"
              />
              <button className="whitespace-nowrap text-black rounded-2xl active:scale-95 py-1 bg-white px-5">
                sign up
              </button>
            </div>
            <button className="active:scale-95 rounded-2xl py-2 bg-white px-4 w-fit text-black font-semibold">
              Login to your account
            </button>
          </div>
          <div className="flex md:gap-5  gap-20 md:my-0 my-10  mx-auto">
            <div className="flex flex-col  gap-2  mt-10">
              <h1 className="font-semibold">Join our community</h1>
              <div className="social flex flex-col  gap-2 text-white">
                <p className="flex gap-2 items-center">
                  <IoLogoYoutube /> Youtube
                </p>
                <p className="flex gap-2 items-center">
                  <FaFacebookSquare /> Facebook
                </p>
                <p className="flex gap-2 items-center">
                  <AiFillInstagram /> Instagram
                </p>
              </div>
            </div>
            <div className="flex flex-col  gap-2  mt-10">
              <h1 className="font-semibold">Shop</h1>
              <div className="flex flex-col gap-2">
                <p>Electronics & Gadgets</p>
                <p>Home & Living</p>
                <p>Clothing & Apparel</p>
                <p>Books & Stationery</p>
                <p>Sports & Outdoors</p>
              </div>
            </div>
          </div>
          <div className="bg-[#1f1f1f] rounded-lg p-8 md:mt-0 mt-10 ">
            <div className="flex flex-col h-full justify-between">
              <div>
                <h3>customer service</h3>
                <div className="text-[12px] text-gray-200">
                  <p>Mon - Fri</p>
                  <p>10 AM - 6 PM pacific time</p>
                </div>
              </div>
              <div>
                <h3>phone</h3>
                <div className="text-[12px] text-gray-200">
                  +92 3700 953 601
                </div>
              </div>
              <div>
                <h3>email</h3>
                <div className="text-[12px] text-gray-200">
                  <p>@shaheer120@shopland.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="copyright_port py-1 mt-5">
          <div className="text-center text-sm">
            <p>
              @Copyright_2025 <a href="#"> shoplandco.com</a>|
              <span className="text-blue-300">
                <em> SSO Certified </em>
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Footer;
