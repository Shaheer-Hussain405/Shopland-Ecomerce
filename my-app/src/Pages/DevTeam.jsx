import React from "react";
import profile from "../Assets/images/DevTeam/profile.png";
import Navbar from ".././components/navbar/Navbar.jsx";
export const DevTeam = () => {
  const contactClip = () => {
    navigator.clipboard.writeText("+923700953601");
    setTimeout(() => {
      alert("Contact Copied to Clipboard");
    }, 500);
  };

  return (
    <div className="min-w-[340px]">
      <Navbar />
      <div className="flex justify-center items-center py-20">
        <div className="card rounded-lg bg-white shadow-2xl dark:bg-slate-900 dark:text-white p-3 pt-5">
          <img src={profile} className="w-50 object-contain" alt="profile" />
          <div className="text-center mt-3 flex flex-col gap-1">
            <h1 className="text-lg font-semibold">Shaheer Hussain</h1>
            <p className="text-gray-500">Front-End Developer</p>
            <span className="contact ">+923700953601</span>
            <button
              onClick={contactClip}
              className="active:scale-95 active:bg-blue-500 w-full py-1 mt-2 text-white bg-green-600 rounded-lg"
            >
              Copy Contact
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DevTeam;
