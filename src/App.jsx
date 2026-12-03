import { RouterProvider } from "react-router";
import { Toaster } from "sonner";
import router from "./lib/routes";
import AuthContext from "./context/AuthContext";
import useAuth from "./lib/Hooks/useAuth";
import { useEffect } from "react";

const App = () => {
  const { userIsLogin } = useAuth();

  return (
    <>
      <AuthContext value={{ userIsLogin }}>
        <Toaster
          richColors
          toastOptions={{
            style: {
              fontFamily: "DM Sans",
            },
          }}
        />
        <RouterProvider router={router} />
      </AuthContext>
    </>
  );
};

export default App;
