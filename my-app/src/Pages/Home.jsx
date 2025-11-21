import React from "react";
import Navbar from ".././components/navbar/Navbar.jsx";
import Lowernav from ".././components/navbar/Lowernav.jsx";
import Hero from ".././components/Hero/Hero.jsx";
import Products from ".././components/products/Products.jsx";
import TopProducts from ".././components/products/TopProducts.jsx";
import Winter from ".././components/Winter Sect/Winter.jsx";
import Subscribe from ".././components/Subscribe Sect/subscribe.jsx";
import TopSelling from ".././components/products/TopSelling.jsx";
import Reviews from ".././components/Ratings & Reviews/Reviews.jsx";
import CartBtn from ".././components/CartButton/CartBtn.jsx";
import BTT from ".././components/BackToTop/BTT.jsx";
import Footer from "../components/Footer/Footer.jsx";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Lowernav />
      <Hero />
      <Products />
      <TopProducts />
      <Winter />
      <Subscribe />
      <TopSelling />
      <Reviews />
      <CartBtn />
      <BTT />
      <Footer />
    </div>
  );
};

export default Home;
