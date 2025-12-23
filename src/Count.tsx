import { decrement, increaseAsync, increment, incrementByamount } from "./states/counter/CounterSlice";
import type { AppDispatch, RootState } from "./states/store";
import { useDispatch, useSelector } from "react-redux";


function Count() {
  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch<AppDispatch>();
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(incrementByamount(5))}>Increment by 5</button>
      <button onClick={() => dispatch(increaseAsync(5))}>Increment Async by 5</button>
    </div>
  )
}

export default Count
