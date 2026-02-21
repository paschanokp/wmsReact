import React from "react";
import { Snail, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[75vh] bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
      <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
        <Snail size={48} />
      </div>

      <h1 className="text-4xl font-black text-gray-800 mb-4 tracking-tight">
        Welcome to Warehouse Manahement System
      </h1>
      

      <div className="flex flex-col sm:flex-row gap-4">
        <Link 
          to="/products" 
          className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-colors shadow-md shadow-blue-500/30"
        >
          Manage Product <ArrowRight size={18} />
        </Link>
        <Link 
          to="/transaction-history" 
          className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-50 text-gray-700 font-bold rounded-xl border border-gray-200 hover:bg-gray-100 transition-colors"
        >
          Transaction History
        </Link>
      </div>

    </div>
  );
};

export default Home;