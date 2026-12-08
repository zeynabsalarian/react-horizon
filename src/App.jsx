import { RouterProvider } from "react-router";
import { Toaster } from "sonner";
import router from "./lib/routes";
import AuthContext from "./context/AuthContext";
import { useEffect, useState } from "react";
import ThemeContext from "./context/ThemeContext";

const App = () => {
  const [userTokenLocale, setUserTokenLocale] = useState("");
  useEffect(() => {
    setUserTokenLocale(localStorage.getItem("userToken"));
  }, []);

  const [theme, setTheme] = useState("light");
  useEffect(() => {
    localStorage.getItem("theme") && setTheme(localStorage.getItem("theme"));
    document.documentElement.className = localStorage.getItem("theme");
  }, []);
  return (
    <>
      <ThemeContext value={{ theme, setTheme }}>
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
      </ThemeContext>
    </>
  );
};

export default App;
