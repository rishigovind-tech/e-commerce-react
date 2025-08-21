import React from "react";
import banner from "../../assets/banner.svg"; // Import your image

const Dashboard = () => {
  return (
    <div className=" flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden ">
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-6 sm:space-y-8">
              <div className="w-full flex justify-center lg:justify-start">
                <button className="text-blue-500 bg-blue-100 hover:shadow-xl text-xs sm:text-sm md:text-base font-bold px-4 sm:px-6 py-2 sm:py-3 rounded-full tracking-wider hover:text-white hover:bg-black transition-all duration-300 transform hover:scale-105">
                  Hi Admin
                </button>
              </div>

              
              <div className="w-full">
                <h1 className="text-3xl sm:text-4xl md:text-4xl lg:text-4xl xl:text-4xl 2xl:text-4xl font-bold text-purple-900 leading-tight">
                  Welcome Back, <br className="hidden sm:block" />
                  Admin! <br className="hidden sm:block" />
                  Manage Your Dashboard Effortlessly.
                </h1>
              </div>

              
              <div className="w-full mt-4">
                <p className="text-gray-600 text-sm sm:text-base md:text-lg">
                  Quickly access analytics, manage users, and monitor activities
                  from your admin dashboard.
                </p>
              </div>
            </div>
          </div>

          
          <div className="flex justify-center lg:justify-end mt-8 lg:mt-0">
            <img
              src={banner}
              alt="hero"
              className="w-full max-w-md sm:max-w-lg lg:max-w-full rounded-2xl object-contain"
              style={{ maxHeight: "80vh" }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
