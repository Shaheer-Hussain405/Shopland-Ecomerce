import React from "react";
import Image1 from "../../assets/images/Hero/image1.png";
import Image2 from "../../assets/images/Hero/image2.png";
import Image3 from "../../assets/images/Hero/image3.png";
import Image3ext from "../../assets/images/Hero/image3Ext.png";
import Slider from "react-slick";

const Heroimg = [
  {
    id: 1,
    img: Image1,
    title: "Upto 30% off on all Women's Wear",
    para: "Don’t miss out! Grab elegant women’s wear with discounts up to 30%.",
  },
  {
    id: 2,
    img: Image2,
    title: "50% off on all Men's Wear",
    para: "Upgrade your style with our exclusive offer! Shop the latest men's fashion at half the price. Limited time only – don't miss out!",
  },
  {
    id: 3,
    img: Image3,
    ext: Image3ext,
    title: "Crystal-Clear Sounds",
    para: "Level up your audio game! Enjoy crystal-clear sound and all-day comfort with our premium headsets.",
  },
];

const Hero = () => {
  var settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  return (
    <div>
      <div
        className=" overflow-hidden relative min-h-[500px] sm:min-h-[600px] flex
      justify-center items-center bg-gray-100 min-w-[340px]  dark:bg-[#0f172a] text-black dark:text-white"
      >
        {/* hero-bg-element */}
        <div
          className="sm:h-[700px] sm:w-[700px] h-[650px] w-[650px] bg-amber-200 absolute z-1 right-10 dark:bg-amber-900
        -top-1/2 rotate-45 rounded-4xl"
        ></div>
        {/* hero-sliders   */}
        <div className="container mx-auto z-50">
          <Slider {...settings}>
            {Heroimg.map((data) => (
              <div className="w-full">
                <div className="grid grid-cols-1 sm:grid-cols-2  z-10">
                  {/* text content  */}
                  <div
                    className="flex justify-center flex-col gap-4 text-center
          sm:text-left order-2 sm:order-1 py-10 sm:pb-0 px-5"
                  >
                    <h1
                      data-aos="zoom-in"
                      data-aos-duration="400"
                      className="sm:text-5xl text-4xl lg:text-7xl font-bold"
                    >
                      {data.title}
                    </h1>
                    <p
                      data-aos="zoom-in"
                      data-aos-duration="400"
                      className="text-sm"
                    >
                      {data.para}
                    </p>
                    <button
                      data-aos="fade-up"
                      data-aos-duration="450"
                      data-aos-delay="600"
                      className="bg-gradient-to-r from-amber-700 to-amber-500 
            py-2 px-4 rounded-full active:scale-95 text-white font-bold 
            hover:bg-gradient-to-l sm:self-start self-center"
                    >
                      Order Now
                    </button>
                  </div>
                  {/* text content  */}
                  <div className="order-1 sm:order-2 z-20 flex justify-center">
                    <div className="relative">
                      <img
                        data-aos="zoom-in"
                        data-aos-duration="400"
                        data-aos-delay="200"
                        src={data.img}
                        alt=""
                        className=" py-5 sm:py-0 object-contain "
                      />
                      <img
                        src={data.ext}
                        alt=""
                        className="absolute bottom-1/4 sm:-left-1/4 -left-1/6 scale-95"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </div>
  );
};

export default Hero;
