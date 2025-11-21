import React from "react";
import { FaArrowTurnUp } from "react-icons/fa6";

const BTT = () => {
  const [isVisible, setIsVisible] = React.useState(false);
  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
  }, []);

  const scrollTop = () => {
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 100);
  };

  return (
    <div>
      {isVisible && (
        <div className="fixed bottom-10 right-5 z-500">
          <button
            onClick={() => scrollTop()}
            className="cursor-pointer active:scale-90 active:bg-amber-400 rounded-full h-[60px] w-[60px] scale-90 sm:scale-100 bg-gray-200 shadow-2xl flex justify-center items-center"
          >
            <FaArrowTurnUp />
          </button>
        </div>
      )}
    </div>
  );
};

export default BTT;
