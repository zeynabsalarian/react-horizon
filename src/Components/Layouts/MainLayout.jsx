import Sidebar from "/src/Components/Common/Sidebar";
import { Outlet } from "react-router";

const MainLayout = () => {
  return (
    <div className="bg-secondary-300 w-full h-screen">
      <Sidebar />
      <main className="w-[calc(100vw-290px)] absolute right-0 py-12.5 px-7.5">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
