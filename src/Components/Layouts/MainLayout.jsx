import { useContext, useEffect } from "react";
import Sidebar from "/src/Components/Common/Sidebar";
import { Outlet } from "react-router";
import AuthContext from "../../context/AuthContext";

const MainLayout = () => {
  const { userTokenLocale, setUserTokenLocale } = useContext(AuthContext);
  useEffect(() => {
    setUserTokenLocale(localStorage.getItem("userToken"));
  }, []);

  return (
    <div className="bg-secondary-300 dark:bg-gray-800 w-full h-screen">
      <Sidebar />
      <main className="w-[calc(100vw-290px)] absolute right-0 py-12.5 px-7.5">
        <Outlet />
      </main>
    </div>
  );
};

export default MainLayout;
