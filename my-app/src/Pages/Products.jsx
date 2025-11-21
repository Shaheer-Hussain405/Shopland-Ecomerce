import React from "react";
import Navbar from "../components/navbar/Navbar";
import Lowernav from "../components/navbar/Lowernav";

const Products = () => {
  return (
    <div>
      <Navbar />
      <Lowernav />
      <div>
        <h1 className="text-3xl font-bold text-center mt-10">Products Page</h1>
      </div>
    </div>
  );
};

export default Products;
