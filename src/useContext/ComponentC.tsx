import { useSomeContext } from "./context";

function ComponentC() {
  const user = useSomeContext();
  return (
    <div>
      <p>{user?.name}</p>
      <p>{user?.age}</p>
      <p>{user?.city}</p>
    </div>
  );
}

export default ComponentC;
