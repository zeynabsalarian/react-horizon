import { useContext, useEffect } from "react";
import AuthContext from "../../context/AuthContext";
import Sidebar from "/src/Components/Common/Sidebar";
import { Outlet, useNavigate } from "react-router";

const MainLayout = () => {
  const { userIsLogin } = useContext(AuthContext);
  const navigate = useNavigate();
  // console.log(userIsLogin());
  useEffect(() => {
    userIsLogin() ? navigate("/") : navigate("/login");
  }, []);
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
