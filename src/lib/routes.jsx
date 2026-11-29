import { createBrowserRouter } from "react-router";
// import { RouterProvider } from "react-router";
import MainLayout from "../Components/Layouts/MainLayout";

const router = createBrowserRouter([{ path: "/", element: <MainLayout /> }]);

export default router;
