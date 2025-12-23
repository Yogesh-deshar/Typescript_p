import { useAuthcontext } from "./auth-context";

export default function Home() {
  const { user, logout } = useAuthcontext();
  return (
    <div className="w-30 m-auto border">
      This is home page {user}
      <button onClick={logout}>Logout</button>
    </div>
  );
}
