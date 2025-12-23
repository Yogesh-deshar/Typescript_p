import React, { useEffect } from "react";
import { useCounterStore } from "./Store";
import { set } from "react-hook-form";

const logcount = () => {
  const logcoun = useCounterStore.getState().count;
  console.log("Current Count:", logcoun);
};

const setCount = () => {
  useCounterStore.setState({ count: 1 });
};

const Count = () => {
  const count = useCounterStore((state) => state.count);
  const increase = useCounterStore((state) => state.increase);
  const decrease = useCounterStore((state) => state.decrease);
  const reset = useCounterStore((state) => state.reset);

  useEffect(() => {
    logcount();
    setCount();
  });
  return (
    <>
      <div>{count}</div>

      <div>
        <button onClick={increase}>Increase</button>
        <button onClick={decrease}>Decrease</button>
        <button onClick={reset}>Reset</button>
      </div>
    </>
  );
};

export default Count;
