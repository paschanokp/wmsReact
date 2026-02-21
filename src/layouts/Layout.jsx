import React from "react";
import { Outlet } from "react-router-dom";
import MainNav from "../components/MainNav";
import Sidebar from "../components/Sidebar";

const Layout = () => {
  return (
    <div className="flex h-screen">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <MainNav />
        <main
          className="flex-1 p-6
         bg-gray-100 overflow-y-auto"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
