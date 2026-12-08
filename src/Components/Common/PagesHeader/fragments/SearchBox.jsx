import React from "react";
import { BiSearch } from "react-icons/bi";

const SearchBox = () => {
  return (
    <div className="w-53.5 h-10.25 bg-secondary-300 dark:bg-gray-600 text-gray-500 dark:text-gray-200 relative rounded-full">
      <input
        type="text"
        className="w-full h-full outline-0 border-0 ps-10"
        placeholder="Search"
      />
      <button className="flex h-full w-fit items-center ps-3 z-10 absolute inset-0 text-title dark:text-gray-300">
        <BiSearch />
      </button>
    </div>
  );
};

export default SearchBox;
