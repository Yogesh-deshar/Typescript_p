import { useDispatch, useSelector } from "react-redux";

import Todoadd from "./Todoadd";

import { removeTodo } from "../Todo";
import type { RootState } from "../Store";

const Todo = () => {
  // Attempt to read the `todos` slice; if not present, fallback to a safe default.
  const todoState = useSelector((state: RootState) => state.todoSlice.todo);
  const dispatch = useDispatch();
  return (
    <div>
      <Todoadd />
      {todoState.map((t) => (
        <div key={t.id}>
          {t.task}
          <button onClick={() => dispatch(removeTodo(t.id))}>x</button>
        </div>
      ))}
    </div>
  );
};

export default Todo;
