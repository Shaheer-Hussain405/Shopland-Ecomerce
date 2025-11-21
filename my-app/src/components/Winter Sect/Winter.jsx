import React, { useLayoutEffect } from "react";
import Winterimg from "../../assets/images/Winter/Winter-Image.png";
import icon1 from "../../assets/images/Winter/Trust Icons/Quality.png";
import icon2 from "../../assets/images/Winter/Trust Icons/Safe-Payment.png";
import icon3 from "../../assets/images/Winter/Trust Icons/Fast-Delivery.png";
import icon4 from "../../assets/images/Winter/Trust Icons/Return-Prc.png";

const customerTrust = [
  {
    id: 1,
    img: icon1,
    title: "Premium Quality",
  },
  {
    id: 2,
    img: icon2,
    title: "Secure Payments",
  },
  {
    id: 3,
    img: icon3,
    title: "Fast Delivery",
  },
  {
    id: 4,
    img: icon4,
    title: "7-Day Easy Returns",
  },
];

const Winter = () => {
  return (
    <div className="p-4 py-10 min-w-[340px] dark:bg-slate-700 dark:text-white">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div
            className="bg-[linear-gradient(45deg,#60a5fa,#93c5fd,#ffffff)] max-w-[400px] min-w-[250px] w-full flex justify-center items-end mx-auto
          drop-shadow-[-10px_10px_12px_rgba(0,0,0,1)] rounded-md"
          >
            <img src={Winterimg} alt="Winter" className="w-50" />
          </div>

          <div className="lg:pr-20 sm:pr-5 pl-5">
            <div className="TagLine flex flex-col gap-3 md:my-0 my-8 text-center md:text-start">
              <h1 className="lg:text-4xl md:text-2xl text-3xl font-bold md:whitespace-nowrap">
                Winter Sale Up To 50% OFF
              </h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Winter vibes, hot deals! Shop your favorite cozy outfits and
                save big. Don’t let the cold catch you unprepared.
              </p>
            </div>
            <div className="flex justify-center md:justify-start ">
              <div className="Customer-Trust flex flex-col gap-2 justify-evenly pt-3">
                {customerTrust.map((data) => (
                  <div
                    key={data.id}
                    className="relative flex gap-3 items-center"
                  >
                    <div className="bg-amber-500 rounded-full h-[50px] w-[50px] flex justify-center items-center">
                      <img src={data.img} alt="" className="w-9" />
                    </div>
                    <div className="Services-title">
                      <h4 className="font-semibold">{data.title}</h4>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Winter;
