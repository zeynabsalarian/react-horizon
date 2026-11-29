// import React from "react";
import NavItems from "./fragments/NavItems";
import SidebarHeader from "./fragments/SidebarHeader";
import Separator from "./fragments/Separator";

const index = () => {
  return (
    <div className="w-72.5 h-screen bg-white rounded-br-[20px] fixed">
      <SidebarHeader />
      <Separator />
      <NavItems />
      {/* <ProSection/> */}
    </div>
  );
};

export default index;
