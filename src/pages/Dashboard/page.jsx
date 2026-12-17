import PagesHeader from "../../Components/Common/PagesHeader";
import Todos from "../../Components/Dashboard/Todos";
import Products from "../../Components/Dashboard/Products";

const page = () => {
  return (
    <>
      <title>Dashboard</title>

      <PagesHeader title="Main Dashboard" />
      <section className="grid grid-cols-5 gap-3 mt-10">
        <div className="col-span-3  rounded-xl p-4 bg-white">
          <Products />
        </div>
        <div className="col-span-2  rounded-xl p-4 bg-white">
          <Todos />
        </div>
      </section>
    </>
  );
};

export default page;
