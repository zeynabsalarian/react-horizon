import React from "react";
import Sidebar from "/src/Components/Common/Sidebar";
import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <div className="bg-secondary-300 w-full h-screen">
      {/* <div>MainLayout</div> */}
      <Sidebar />
      <main className="w-[calc(100vw-290px)] absolute right-0">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
