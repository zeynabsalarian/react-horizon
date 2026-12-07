import { useContext, useEffect } from "react";
import { NavLink } from "react-router";
import AuthContext from "../../../../../context/AuthContext";

const index = ({ id, title, href, icon }) => {
  const { userTokenLocale, setUserTokenLocale } = useContext(AuthContext);
  useEffect(() => {
    setUserTokenLocale(localStorage.getItem("userToken"));
  }, [userTokenLocale]);

  if (userTokenLocale && id === 6) return;
  if (!userTokenLocale && id === 7) return;
  return (
    <NavLink to={href}>
      {(link) => (
        <>
          <div
            className={`${link.isActive && "text-title"} flex justify-start items-center relative h-9 text-link hover:text-title`}
          >
            <span
              className={`${link.isActive && "text-active"} size-6 flex justify-center items-center *:size-4.5`}
            >
              {icon}
            </span>
            {title}
            {link.isActive && (
              <span className="flex h-full w-1 bg-active rounded-md absolute right-0 top-0 bottom-0"></span>
            )}
          </div>
        </>
      )}
    </NavLink>
  );
};

export default index;
