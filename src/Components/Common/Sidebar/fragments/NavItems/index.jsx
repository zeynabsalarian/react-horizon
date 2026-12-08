import { useContext } from "react";
import { links } from "../../../../../data/links";
import NavItem from "../NavItem";
import AuthContext from "../../../../../context/AuthContext";
import { NavLink } from "react-router";
import { IoMdLock } from "react-icons/io";
import { BiLogOut } from "react-icons/bi";
const index = () => {
  const { userTokenLocale, setUserTokenLocale } = useContext(AuthContext);
  const cleanToken = () => {
    setUserTokenLocale(null);
    localStorage.removeItem("userToken");
  };
  return (
    <div className="flex flex-col ps-7.75 pt-9.5 space-y-4">
      {links.map((link) => (
        <NavItem key={link.id} {...link} />
      ))}
      {!userTokenLocale ? (
        <NavLink to="/login">
          <div className="flex justify-start items-center relative h-9 text-link hover:text-title">
            <span className="size-6 flex justify-center items-center *:size-4.5">
              <IoMdLock />
            </span>
            Sign in
          </div>
        </NavLink>
      ) : (
        <div
          onClick={cleanToken}
          className="flex justify-start items-center relative h-9 text-link hover:text-title cursor-pointer"
        >
          <span className="size-6 flex justify-center items-center *:size-4.5">
            <BiLogOut />
          </span>
          Log Out
        </div>
      )}
    </div>
  );
};

export default index;
