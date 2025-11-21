import React from "react";
import bannerimg from "../../assets/images/Subscribe/banner-subscribe.png";

const bannerImg = {
  backgroundImage: `url(${bannerimg})`,
  backgroundPosition: "left",
  backgroundRepeat: "no-repeat",
  backgroundSize: "cover",
  height: "100%",
  width: "100%",
};

const subscribe = () => {
  return (
    <div className=" p-3 py-8 min-w-[340px]" style={bannerImg}>
      <div className="container mx-auto backdrop-blur-4xl">
        <div className="flex flex-col gap-4 justify-center">
          <div>
            <h1
              className="lg:text-4xl font-semibold md:text-2xl sm:text-lg
             text-white text-center"
            >
              Get Notified About New Collections
            </h1>
          </div>
          <div className="max-w-[600px] w-full mx-auto">
            <input
              type="email"
              placeholder="abc@email.com"
              className="border-0 outline-0
            py-3 px-4 w-full bg-white "
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default subscribe;
