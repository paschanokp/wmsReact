import React from "react";
import { NavLink } from "react-router-dom";
import {
  ShoppingBag,
  PackageSearch,
  UserRoundPen,
  Handbag,
  LayoutDashboard,
} from "lucide-react";

const Sidebar = () => {
  const navLinkStyle = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
        : "text-gray-400 hover:bg-gray-800 hover:text-white"
    }`;

  return (
    <div className="bg-gray-900 w-64 text-gray-100 flex flex-col h-screen border-r border-gray-800 shadow-2xl relative z-10">
      <div className="h-20 bg-gray-900 border-b border-gray-800 flex items-center justify-center gap-3 px-6">
        <div className="p-2 from-blue-500 to-blue-700 rounded-lg shadow-lg">
          <LayoutDashboard size={20} className="text-white" />
        </div>
        <span className="text-xl font-black tracking-wide text-white">
          Manage<span className="text-blue-500">Panel</span>
        </span>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto custom-scrollbar">
        <NavLink to="products" end className={navLinkStyle}>
          <PackageSearch size={20} />
          <span>Manage Products</span>
        </NavLink>

        <NavLink to="customers" className={navLinkStyle}>
          <UserRoundPen size={20} />
          <span>Manage Customers</span>
        </NavLink>

        <NavLink to="purchases" className={navLinkStyle}>
          <ShoppingBag size={20} />
          <span>Purchase Orders</span>
        </NavLink>

        <NavLink to="sale" className={navLinkStyle}>
          <Handbag size={20} />
          <span>Sale Orders</span>
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
