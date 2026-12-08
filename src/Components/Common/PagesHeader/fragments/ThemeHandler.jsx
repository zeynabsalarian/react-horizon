import React, { useContext } from "react";
import { FaMoon, FaSun } from "react-icons/fa";
import ThemeContext from "../../../../context/ThemeContext";

const ThemeHandler = () => {
  const { theme, setTheme } = useContext(ThemeContext);
  const themeChanger = () => {
    if (theme === "light") {
      setTheme("dark");
      localStorage.setItem("theme", "dark");
      document.documentElement.className = "dark";
    }
    if (theme === "dark") {
      setTheme("light");
      localStorage.setItem("theme", "light");
      document.documentElement.className = "";
    }
  };
  return (
    <div
      onClick={themeChanger}
      className="text-slate-500 dark:text-slate-200 *:text-md"
    >
      {theme === "light" ? <FaMoon /> : <FaSun />}
      {/* <IoIosSunny /> */}
    </div>
  );
};

export default ThemeHandler;
