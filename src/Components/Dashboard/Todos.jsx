import { useEffect, useState } from "react";
import Pagination from "../Common/Pagination";
import SectionTitle from "../Template/SectionTitle";
import { getTodos } from "../../services/todos.service";
import { toast } from "sonner";
import Todo from "./Todo";

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [showTodos, setShowTodos] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(7);
  const totalPages = Math.ceil(todos.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const handlePageChange = (page, type) => {
    switch (type) {
      case "+":
        setCurrentPage(page + 1);
        break;
      case "-":
        setCurrentPage(page - 1);
        break;
    }
    fetchTodos();
  };

  const fetchTodos = async () => {
    try {
      const allTodos = await getTodos();
      await setTodos(allTodos);

      await setShowTodos([...allTodos].slice(startIndex, endIndex));
      // console.log(todos);
    } catch (err) {
      toast.error("Todos Loaded Failed!!!!!");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [currentPage]);

  return (
    <>
      <SectionTitle title="Todos" />
      <div className="mt-8 space-y-3">
        {showTodos.map((todo) => (
          <Todo key={todo.id} {...todo} />
        ))}
        <Pagination
          totalPages={totalPages}
          perpage={itemsPerPage}
          currentPage={currentPage}
          handlePageChange={handlePageChange}
        />
      </div>
    </>
  );
};

export default Todos;
