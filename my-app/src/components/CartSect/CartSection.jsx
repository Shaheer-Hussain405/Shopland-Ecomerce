import React, { useState, useEffect, useRef } from "react";
import Navbar from "../navbar/Navbar";
import Lowernav from "../navbar/Lowernav";
import OrderPopup from "./OrderPopup";
import { IoBagHandle } from "react-icons/io5";
import { useCart } from "../../GlobalCompnt/CartContext";
import { MdOutlineCancel } from "react-icons/md";

const Cart = () => {
  const { cartItems } = useCart();
  const { removeItem } = useCart();
  const { clearCart } = useCart();
  const { orderPlace } = useCart();
  const [isOpen, setIsOpen] = useState(false);
  const [total, setTotal] = useState(0);
  const [coppunDisc, setCoppunDisc] = useState(0);
  const coppunRef = useRef(null);
  const [coppunCode, setCoppunCode] = useState("");
  const [applied, setApplied] = useState("");

  const togglePopup = () => {
    if (cartItems.length > 0) {
      setTimeout(() => {
        setIsOpen(true);
        setCoppunDisc(0);
      }, 500);
      orderPlace();
      setTimeout(() => {
        setIsOpen(false);
      }, 3500);
    } else {
      alert("No items in the cart");
    }
  };

  useEffect(() => {
    const newTotal = cartItems.reduce((sum, item) => {
      return sum + Number(item.price); // make sure price is a number
    }, 0);

    setTotal(newTotal);
  }, [cartItems]);

  const getCoppun = (e) => {
    const code = coppunRef.current.value;
    setCoppunCode(code);
  };

  const coppunVerification = () => {
    if (cartItems.length >= 1) {
      if (coppunCode.trim() === "shopland10") {
        setTimeout(() => {
          const discountAmount = total * 0.1; // 10% discount
          setTotal((prev) => prev - discountAmount);
          setCoppunDisc(-discountAmount);
          alert("Coppun Applied Successfully!");
        }, 500);
        setApplied(!applied);
      } else if (coppunCode.trim() === "shopland20") {
        setTimeout(() => {
          const discountAmount = total * 0.2; // 20% discount
          setTotal((prev) => prev - discountAmount);
          setCoppunDisc(-discountAmount);
          alert("Coppun Applied Successfully!");
        }, 500);
        setApplied(!applied);
      } else if (coppunCode === "") {
        alert("Please Enter Coppun Code !");
      } else {
        alert("Invalid Coppun Code ! Try ' shopland10 ' or ' shopland20 ' ");
      }
    } else {
      alert("No items in the cart");
    }
  };

  const fixedTotal = total.toFixed(2);
  const fixedCoppunDisc = coppunDisc.toFixed(2);

  return (
    <div>
      <Navbar />
      <Lowernav />
      <OrderPopup isOpen={isOpen} />
      <div className="bg-gray-100 dark:bg-slate-700 dark:text-white min-w-[340px]">
        <div className="container mx-auto ">
          <h1 className="text-3xl font-bold text-center py-10 mb-10 flex items-center justify-center gap-3 text-orange-400">
            <IoBagHandle /> Cart
          </h1>
          <div className="grid grid-cols-1">
            <div className="">
              {/* header */}
              <div className="text-gray-600 dark:text-white text-default font-semibold flex justify-between border-b-1 border-gray-800 pb-2 px-10">
                <div>
                  <h3>Products</h3>
                </div>
                <div className="flex lg:gap-40 md:mr-20 lg:mr-28">
                  <h3 className="hidden lg:block">Price</h3>
                  <h3>Quantity</h3>
                  <span className="lg:hidden">/</span>
                  <h3>Total</h3>
                </div>
              </div>
              {/* Rendering cart items... */}
              <div>
                {cartItems.length < 1 && (
                  <h2 className="text-xl text-gray-600 dark:text-white font-semibold text-center my-10 py-10">
                    No items in the cart
                  </h2>
                )}
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center border-b-1 border-gray-300 py-4 px-10"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={item.img}
                        alt={item.title}
                        className="lg:w-20 md:w-15 w-10 object-cover"
                      />
                      <h3 className="sm:font-semibold text-sm sm:text-md font-normal max-w-[260px]">
                        {item.title}
                      </h3>
                    </div>
                    <div>
                      <div className="flex sm:flex-row flex-col items-center xl:gap-31 lg:gap-30 sm:gap-5 text-gray-600 dark:text-white">
                        {" "}
                        <h3 className="hidden lg:block">${item.price}</h3>
                        <div className="flex items-center gap-2">
                          <button className="cursor-pointer font-bold p-2">
                            -
                          </button>
                          <span>1</span>
                          <button className="cursor-pointer font-bold p-2">
                            +
                          </button>
                        </div>
                        <h3>${item.price}</h3>
                        {/* remove Item  */}
                        <button
                          onClick={() => removeItem(item)}
                          className="p-2"
                        >
                          <MdOutlineCancel className="text-2xl  cursor-pointer" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="px-2 sm:py-2 py-5 grid grid-cols-1 sm:grid-cols-2 border-t-1 border-gray-300">
                  {/* promo button  */}
                  <div className="flex sm:justify-start justify-center items-center py-6 sm:pr-8 ">
                    <input
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          coppunVerification();
                        }
                      }}
                      ref={coppunRef}
                      onChange={getCoppun}
                      disabled={applied}
                      type="text"
                      className={`dark:text-black rounded-l-sm outline-0 px-3 py-2 w-[230px]  border-gray border-t-1 border-l-1
                      border-b-1 bg-white ${applied && "text-orange-600"} `}
                      placeholder="Enter Promo Code"
                    />
                    <button
                      onClick={() => {
                        coppunVerification();
                      }}
                      disabled={applied}
                      className={` font-semibold text-white rounded-r-sm hover:bg-red-500 py-2 px-5 border-red-500 border-t-1 border-r-1
                      border-b-1 bg-orange-500 ${
                        applied ? "cursor-not-allowed" : "cursor-pointer"
                      } `}
                    >
                      Apply
                    </button>
                  </div>
                  {/* Clear Cart  */}
                  <div className="flex items-center sm:justify-end justify-center">
                    <button
                      onClick={() => {
                        clearCart();
                        setCoppunDisc(0);
                      }}
                      className="cursor-pointer rounded-sm active:scale-95 hover:bg-red-500 py-2 px-7 text-white bg-orange-500 border-1 border-orange-500"
                    >
                      Clear Cart
                    </button>
                  </div>
                </div>

                {/* summery billing  */}

                <div className="max-w-[1100px] mx-auto ">
                  <div className="px-5 py-6 rounded-lg bg-white dark:bg-gray-100 dark:text-black shadow-2xl">
                    {/* Subtotal  */}
                    <div className="py-4 border-b-1 border-gray-300 flex justify-between items-center">
                      <h2 className="text-lg font-semibold">Subtotal</h2>
                      <div>
                        <p className="text-lg font-semibold">${fixedTotal}</p>
                        <span>{fixedCoppunDisc}</span>
                      </div>
                    </div>
                    {/* shipping charges  */}
                    <div className="grid grid-cols-2 py-4 border-b-1 border-gray-300">
                      <div>
                        <h2 className="text-lg font-semibold">Shipping</h2>
                      </div>
                      <div>
                        <div className="flex flex-col items-end">
                          <div>
                            <label className="flex gap-2">
                              <input
                                type="radio"
                                className="bg-white accent-orange-500 outline-0"
                              />
                              <span>Flat rate: $19</span>
                            </label>
                            <label className="flex gap-2">
                              <input
                                type="radio"
                                className="bg-white accent-orange-500 outline-0"
                              />
                              <span>Free Shipping</span>
                            </label>
                          </div>
                          <div className="mt-5 flex flex-col gap-2">
                            <p>Shipping To,</p>
                            <a
                              href=""
                              className="font-semibold text-orange-500"
                            >
                              Add Address
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Total  */}
                    <div className="flex justify-between items-center py-4">
                      <h2 className="text-2xl font-semibold">Total</h2>
                      <p className="text-2xl font-semibold">${fixedTotal}</p>
                    </div>
                    {/* Payment Procedure  */}
                    <div className="max-w-[320px] mx-auto py-4">
                      <button
                        onClick={togglePopup}
                        className="bg-orange-500 rounded-md hover:bg-red-500 active:scale-99 text-white py-2 px-4 w-full"
                      >
                        Proceed To Payment
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
