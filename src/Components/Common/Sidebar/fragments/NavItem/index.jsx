import { NavLink } from "react-router";

const index = ({ title, href, icon }) => {
  // console.log(icon);
  return (
    <NavLink
      to={href}
      // className={({ isActive }) =>
      //   `${isActive ? "text-title font-bold" : "text-link font-normal"} flex items-center tracking-tight`
      // }
    >
      {/* <span  className={({ isActive }) =>
        `${isActive ? "text-title font-bold" : "text-link font-normal"} flex items-center tracking-tight`
      }> */}
      {/* </span> */}

      {(link) => (
        <>
          <div
            className={`${link.isActive && "text-title"} flex justify-start items-center relative h-9 text-link`}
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

      {/* {icon}
      {title} */}
    </NavLink>
  );
};

export default index;
