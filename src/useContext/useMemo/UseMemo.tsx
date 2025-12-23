import { useMemo, useState } from "react";
import { intitalitem } from "./utils";

function UseMemo() {
  const [count, setCount] = useState(0);
  const [item] = useState(intitalitem);

  const selected = useMemo (() => item.find((item) => item.isselected),[item]);

  return (
    <>
      <h2>count: {count} </h2>  
      <h1>selected : {selected?.id} </h1>
      <button onClick={() => setCount(count + 1)}>add</button>
    </>
  );
}

export default UseMemo;
