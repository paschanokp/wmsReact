import React from "react";
import { NavLink, Link } from "react-router-dom";
import { Snail, Home, History, SlidersHorizontal } from "lucide-react";

const MainNav = () => {
  const navLinkStyle = ({ isActive }) =>
    `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-blue-600 text-white shadow-md" 
        : "text-gray-300 hover:bg-gray-700 hover:text-white" 
    }`;

  return (
    <nav className="bg-gray-900 border-b border-gray-800 shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          <div className="flex items-center gap-8 w-full">
            
            <Link 
              to="/" 
              className="flex items-center gap-3 group transition-transform hover:scale-105"
            >
              <div className="p-2.5 from-blue-500 to-blue-700 rounded-xl shadow-lg text-white group-hover:shadow-blue-500/50 transition-all">
                <Snail size={28} />
              </div>
              <span className="text-xl font-black tracking-wide text-white hidden sm:block">
                Warehouse<span className="text-blue-500">System</span>
              </span>
            </Link>

            <div className="flex items-center gap-2 ml-4">
              <NavLink to="/" className={navLinkStyle}>
                <Home size={18} />
                <span className="hidden md:block">Home</span>
              </NavLink>

              <NavLink to="/transaction-history" className={navLinkStyle}>
                <History size={18} />
                <span className="hidden md:block">Transaction History</span>
              </NavLink>

              <NavLink to="/adjust" className={navLinkStyle}>
                <SlidersHorizontal size={18} />
                <span className="hidden md:block">Adjust Stock</span>
              </NavLink>
            </div>
          </div>

   

        </div>
      </div>
    </nav>
  );
};

export default MainNav;