import { GrFormNext, GrFormPrevious } from "react-icons/gr";

const index = ({ totalitems, perpage = 5, currpage = 1, pageHandler }) => {
  console.log(totalitems, perpage);
  const totalPagesCount = Math.ceil(totalitems / perpage);

  return (
    <div className="flex justify-center items-center gap-3 mt-8">
      <button
        className="size-7 border border-gray-100 bg-gray-50 rounded-lg flex justify-center items-center cursor-pointer hover:bg-gray-100"
        onClick={() => !currpage === 1 && currpage - 1}
        disabled={currpage === 1}
      >
        <GrFormPrevious />
      </button>
      <span onClick={pageHandler}>{currpage}</span>
      <button
        className="size-7 border border-gray-100 bg-gray-50 rounded-lg flex justify-center items-center cursor-pointer hover:bg-gray-100"
        onClick={() => !currpage === totalPagesCount && currpage + 1}
        disabled={currpage === totalPagesCount}
      >
        <GrFormNext />
      </button>
    </div>
  );
};

export default index;
