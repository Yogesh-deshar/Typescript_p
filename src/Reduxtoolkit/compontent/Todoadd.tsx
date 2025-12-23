import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@radix-ui/react-label";
import { useState } from "react";
import React from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "../Todo";

const Todoadd = () => {
  const dispatch = useDispatch();
  const [task, setTask] = useState<string>("");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(addTodo({ task }));
    setTask("");
  };
  return (
    <>
      <form action="" onSubmit={handleSubmit}>
        <Input onChange={(e) => setTask(e.target.value)} value={task} />
        <Label>Add your task</Label>
        <Button type="submit">Add</Button>
      </form>
    </>
  );
};

export default Todoadd;
