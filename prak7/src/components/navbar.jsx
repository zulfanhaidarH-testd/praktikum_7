import React from "react";
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
        

        <div className="flex items-center gap-3">
          <img 
            src="/react.svg" 
            alt="logo" 
            className="w-10 h-10"
          />
          <h1 className="text-xl font-semibold text-blue-700">ruang ekspresi</h1>

          <div className="border-r border-blue-400 h-8 ml-4"></div>
        </div>


        <div className="flex gap-8 text-gray-600 font-medium">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/program">Program</Link>
          <Link to="/project">Project</Link>
          <Link to="/testimonials">Testimonials</Link>
          <Link to="/contact">Contact</Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;
