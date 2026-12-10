import React, { useEffect, useState } from "react";
import PageTitle from "../Common/PagesHeader/fragments/PageTitle";
import SectionTitle from "../Template/SectionTitle";
import { getTodos } from "../../services/todos.service";
import { toast } from "sonner";
import Todo from "./Todo";

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const fetchTodos = async () => {
    try {
      const allTodos = await getTodos();
      const lastTodos = await allTodos.slice(0, 5);
      await setTodos(lastTodos);
    } catch (err) {
      toast.error("Todos Loaded Failed!!!!!");
    }
  };

  useEffect(() => {
    fetchTodos();
  }, [todos]);

  return (
    <>
      <SectionTitle title="Todos" />
      <div className="mt-8 space-y-3">
        {todos.map((todo) => (
          <Todo key={todo.id} {...todo} />
        ))}
      </div>
    </>
  );
};

export default Todos;
