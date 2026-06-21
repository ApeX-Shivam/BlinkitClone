import React from "react";

const Header = () => {
  return (
    <header className="w-full h-[70px] bg-yellow-400 flex items-center justify-between px-8 shadow-md sticky top-0 z-50">
      
      {/* Logo */}
      <div>
        <h1 className="text-3xl font-bold text-green-700">
          Blinkit
        </h1>
      </div>

      {/* Search Bar */}
      <div className="flex-1 mx-10">
        <input
          type="text"
          placeholder='Search "milk"'
          className="w-full px-4 py-3 rounded-lg outline-none border border-gray-300 focus:border-green-500"
        />
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-4">
        
        <button className="px-5 py-2 bg-white rounded-lg font-medium hover:bg-gray-100 transition">
          Login
        </button>

        <button className="px-5 py-2 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 transition">
          🛒 My Cart
        </button>

      </div>
    </header>
  );
};

export default Header;