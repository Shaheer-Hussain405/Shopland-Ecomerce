import React from "react";
import { FaQuoteLeft } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const testimonials = [
  {
    id: 1,
    name: "Sophia Johnson",
    image: "https://i.pravatar.cc/150?img=32",
    profession: "Verified Buyer",
    comment:
      "Loved my shopping experience! The product arrived quickly and was exactly as described. Will definitely order again.",
  },
  {
    id: 2,
    name: "Michael Chen",
    image: "https://i.pravatar.cc/150?img=12",
    profession: "Regular Customer",
    comment:
      "Great quality products at reasonable prices. The checkout process was smooth and easy.",
  },
  {
    id: 3,
    name: "Aisha Khan",
    image: "https://i.pravatar.cc/150?img=45",
    profession: "Happy Shopper",
    comment:
      "Customer support was very helpful when I had a question about my order. Really satisfied with the service.",
  },
  {
    id: 4,
    name: "Daniel Smith",
    image: "https://i.pravatar.cc/150?img=18",
    profession: "Fashion Enthusiast",
    comment:
      "I was impressed with the packaging and delivery speed. The products look even better in real life!",
  },
  {
    id: 5,
    name: "Maria Gonzalez",
    image: "https://i.pravatar.cc/150?img=55",
    profession: "Verified Buyer",
    comment:
      "This store has become my go-to for online shopping. Reliable, trustworthy, and the deals are amazing!",
  },
];

const settings = {
  infinite: true,
  initialSlide: 0, // default for desktop
  slidesToScroll: 1,
  autoplay: true,
  speed: 5000,
  autoplaySpeed: 0,
  cssEase: "linear",
  arrows: false,
  pauseOnHover: true,
  responsive: [
    {
      breakpoint: 1424, // screens <= 1024px
      settings: {
        slidesToShow: 4,
      },
    },
    {
      breakpoint: 1024, // screens <= 1024px
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 768, // screens <= 768px (tablet)
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 480, // screens <= 480px (mobile)
      settings: {
        slidesToShow: 1,
      },
    },
  ],
};

const Reviews = () => {
  return (
    <div className="min-w-[340px] p-4 py-10 dark:text-white dark:bg-slate-900">
      <div className="container mx-auto">
        <div className="border-b-3 border-yellow-500 flex flex-col gap-2 sm:px-20 px-10 pb-10">
          <p className="text-center">What Our Customer say</p>
          <h1 className="text-center font-bold text-4xl lg:text-3xl xl:text-4xl text-amber-600">
            Reviews
          </h1>
          <p className="text-gray-400 text-center text-sm">
            Don’t just take our word for it! Check out reviews from customers
            who’ve already tried this product. Their stories, ratings, and tips
            might help you decide if it’s right for you.
          </p>
        </div>
        <div className="mt-10 py-5">
          <Slider {...settings}>
            {testimonials.map((testimonial) => (
              <div className="w-full">
                <div>
                  <div className="relative pt-10" key={testimonial.id}>
                    <div
                      className="rounded-lg flex flex-col justify-evenly text-white gap-3
                     bg-amber-600/70 pt-10 p-3 h-[250px] mx-3 z-10"
                    >
                      <p className="text-center">{testimonial.comment}</p>
                      <div className="flex justify-center">
                        <span className="text-sm">
                          <span className="text-lg text-green-300 mr-2">
                            {testimonial.name}
                          </span>
                          {testimonial.profession}
                        </span>
                      </div>
                    </div>
                    <div
                      className="absolute left-[50%] -translate-x-[50%] top-0 rounded-full h-[80px] 
                    w-[80px] bg-blue-300 border-5 border-white "
                    >
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-full h-full rounded-full object-cover"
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

export default Reviews;
