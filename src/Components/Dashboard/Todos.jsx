import { useEffect, useState } from "react";
import Pagination from "../Common/Pagination";
import SectionTitle from "../Template/SectionTitle";
import { getTodos } from "../../services/todos.service";
import { toast } from "sonner";
import Todo from "./Todo";

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [showTodos, setShowTodos] = useState([]);
  const [page, setPage] = useState(1);
  const perPage = 7;
  const pageHandler = (currpage , totalPage)=>{
if(!currpage ===1){
setPage(currpage+1)
}
if(!currpage ===1){
setPage(currpage+1)
}
  }

  const fetchTodos = async () => {
    try {
      const allTodos = await getTodos();
      await setTodos(allTodos);

      await setShowTodos(
        [...allTodos].slice((page - 1) * perPage, page * perPage),
      );
    } catch (err) {
      toast.error("Todos Loaded Failed!!!!!");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <>
      <SectionTitle title="Todos" />
      <div className="mt-8 space-y-3">
        {showTodos.map((todo) => (
          <Todo key={todo.id} {...todo} />
        ))}
        <Pagination
          totalitems={todos.length}
          perpage={perPage}
          pageHandler={pageHandler}
        />
      </div>
    </>
  );
};

export default Todos;
