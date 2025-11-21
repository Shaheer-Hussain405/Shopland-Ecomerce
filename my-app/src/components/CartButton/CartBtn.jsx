import { Link } from "react-router-dom";
import React, { useState } from "react";
import { MdOutlineShoppingCart } from "react-icons/md";
import { useCart } from "../../GlobalCompnt/CartContext";

const CartBtn = () => {
  const { cartItems } = useCart();
  const count = cartItems.length;

  return (
    <div>
      <div>
        {count > 0 && (
          <Link
            to="/cart"
            className="z-500 flex justify-center items-center h-[60px] w-[60px] fixed
        left-4 sm:left-10 scale-90 sm:scale-100 bottom-10 hover:bg-amber-200 rounded-full bg-[#e6f7ff]
        active:scale-95"
          >
            <MdOutlineShoppingCart className="text-2xl" />

            <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              {count}
            </div>
          </Link>
        )}
      </div>
    </div>
  );
};

export default CartBtn;
