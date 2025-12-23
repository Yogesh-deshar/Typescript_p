import { createSlice, nanoid, type PayloadAction } from "@reduxjs/toolkit"

type TodoItem = { id: string; task: string };

type TodoState = {
    todo: TodoItem[];
}; 

const initialState: TodoState = {
    todo: [{ id: "1", task: "learn redux toolkit" }],
};

export const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers: {
        addTodo: (state, action: PayloadAction<{ task: string }>) => {
            const newTodo: TodoItem = { id: nanoid(), task: action.payload.task };
            state.todo.push(newTodo);
        },
        removeTodo: (state, action: PayloadAction<string>) => {
            state.todo = state.todo.filter((t) => t.id !== action.payload);
        },
    },
});

export const { addTodo, removeTodo } = todoSlice.actions;
export default todoSlice.reducer;