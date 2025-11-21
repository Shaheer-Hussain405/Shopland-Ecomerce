import React from "react";

const OrderPopup = ({ isOpen }) => {
  if (!isOpen) return null;

  return (
    <div>
      <div>
        <div className="fixed inset-0 bg-black/30 flex items-center justify-center z-50">
          <div className="rounded-b-lg rounded-t-lg border-b-5 border-b-amber-600 relaive flex justify-center border-x-1 border-x-black w-[340px] bg-gray-100 p-4  ">
            <div className="w-[336px] border-x-2 border-black px-5">
              <div className="py-2 mb-2 px-2 bg-amber-500 rounded-2xl">
                <h1 className="text-white font-semibold">
                  Your Order is Placed Successfully!
                </h1>
              </div>
              <div className="py-2 px-3 border-t-1 border-gray-300">
                <p>
                  Thank you for shopping with Shopland! We appreciate your trust
                  and can’t wait to serve you again.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderPopup;
