import React from "react";
import BreadCrumb from "../BreadCrumb";
import PageTitle from "./fragments/PageTitle";

const index = ({ title }) => {
  return (
    <>
      <BreadCrumb />

      <PageTitle title={title} />
    </>
  );
};

export default index;
