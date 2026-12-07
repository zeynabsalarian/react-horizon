import { RouterProvider } from "react-router";
import { Toaster } from "sonner";
import router from "./lib/routes";
import AuthContext from "./context/AuthContext";
import { useEffect, useState } from "react";

const App = () => {
  const [userTokenLocale, setUserTokenLocale] = useState("");
  // useEffect(() => {
  //   setUserTokenLocale(localStorage.getItem("userToken"));
  // }, [userTokenLocale]);

  return (
    <>
      <AuthContext value={{ userTokenLocale, setUserTokenLocale }}>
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
