import { useAuthcontext } from "./auth-context";

export default function Login() {
  const { email, password, setEmail, setPassword, login } = useAuthcontext();
  return (
    <>
      <form action="" className="flex flex-col gap-2 w-50 m-auto mt-10 border">
        <label htmlFor="email">Email</label>
        <input
          type="text"
          name="email"
          id=""
          className="border "
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          type="password"
          name=""
          id=""
          className="border"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="border rounded-2xl bg-green-400"
          onClick={login}
        >
          Login
        </button>
      </form>
    </>
  );
}
