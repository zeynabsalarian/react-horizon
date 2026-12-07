import React from "react";
import BreadCrumb from "../BreadCrumb";
import PageTitle from "./fragments/PageTitle";
import ProfileTopBar from "./fragments/ProfileTopBar";

const index = ({ title }) => {
  return (
    <>
      <BreadCrumb />

      <div className="flex justify-between">
        <PageTitle title={title} />
        <ProfileTopBar />
      </div>
    </>
  );
};

export default index;
