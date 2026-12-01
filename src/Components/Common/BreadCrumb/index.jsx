import React from "react";
import { Link } from "react-router";
import useBreadCrumb from "../../../lib/Hooks/useBreadCrumb";

const index = () => {
  const { pathName } = useBreadCrumb();
  console.log(pathName);

  return (
    <div className="flex gap-1 items-center justify-start text-breadcrumb text-sm">
      <Link to={"/"}>First Page</Link>
      <span>/</span>
      <span className="capitalize">
        {pathName === "/" ? "Dashboard" : pathName.slice(1)}
      </span>
    </div>
  );
};

export default index;
