import { GrFormNext, GrFormPrevious } from "react-icons/gr";

const index = ({ totalPages, perpage, currentPage, handlePageChange }) => {
  return (
    <div className="flex justify-center items-center gap-3 mt-8">
      <button
        className={`${currentPage === 1 ? "cursor-auto opacity-30" : "cursor-pointer opacity-100"} size-7 border border-gray-100 bg-gray-50 rounded-lg flex justify-center items-center hover:bg-gray-100`}
        onClick={() => handlePageChange(currentPage, "-")}
        disabled={currentPage === 1}
      >
        <GrFormPrevious />
      </button>
      <span>{currentPage}</span>
      <button
        className={`${currentPage === totalPages ? "cursor-auto opacity-30" : "cursor-pointer opacity-100"} size-7 border border-gray-100 bg-gray-50 rounded-lg flex justify-center items-center hover:bg-gray-100`}
        onClick={() => handlePageChange(currentPage, "+")}
        disabled={currentPage === totalPages}
      >
        <GrFormNext />
      </button>
    </div>
  );
};

export default index;
