import { createBrowserRouter } from "react-router";
// import { RouterProvider } from "react-router";
import MainLayout from "../Components/Layouts/MainLayout";
import Dashboard from "../pages/Dashboard/page";
import Table from "../pages/Table/page";
import LoginLayout from "../Components/Layouts/LoginLayout";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Dashboard />,
        handle: { breadcrumb: "Dashboard" },
      },
      {
        path: "table",
        element: <Table />,
        handle: { breadcrumb: "Table" },
      },
    ],
  },
  { path: "login", element: <LoginLayout /> },
]);

export default router;
