import React from "react";

const Hero = () => {
  return (
    <div className="relative w-full h-[80vh] md:h-[90vh] mt-18" id="Hero">
      {/* Desktop & Mobile Images */}
      <img
        src="/banner.png"
        alt="Hero Banner Desktop"
        className="hidden md:block w-full h-full object-cover object-center"
      />
      <img
        src="/banner-small.png"
        alt="Hero Banner Mobile"
        className="block md:hidden w-full h-full object-cover object-center"
      />

      {/* Overlay Text */}
      <div className="container mx-auto absolute inset-0 flex flex-col items-start justify-center px-6 md:px-16">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">
          Welcome to MenFashion
        </h1>
        <p className="text-lg md:text-xl text-gray-200 mb-6 drop-shadow-lg">
          Discover the latest styles and trends
        </p>
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold text-sm md:text-base">
          Shop Now
        </button>
      </div>
    </div>
  );
};

export default Hero;
