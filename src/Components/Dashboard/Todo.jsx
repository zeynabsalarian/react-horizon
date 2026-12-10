import React from "react";

const Todo = ({ id, title, completed }) => {
  return (
    <div className="flex items-center justify-start gap-4  *:m-0">
      <input type="checkbox" checked={completed} />
      <p>{title}</p>
    </div>
  );
};

export default Todo;
