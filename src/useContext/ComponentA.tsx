import ComponentB from "./ComponentB";
import { someCoxtest } from "./context";

export interface someContextType {
  name: string;
  age: number;
  city: string;
}

function ComponentA() {
  const value = {
    name: "John",
    age: 20,
    city: "New York",
  };
  return (
    <>
      <someCoxtest.Provider value={value}>
        <ComponentB />
      </someCoxtest.Provider>
    </>
  );
}

export default ComponentA;
