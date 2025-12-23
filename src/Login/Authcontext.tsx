import { useState, type ReactNode } from "react";
import { Authcontext, type AuthcontextValue } from "./auth-context";

export const AuthcontextProvider = ({ children }: { children: ReactNode }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [user, setUser] = useState<string | null>(null);

  const login = () => {
    setUser(email);
  };

  const isAuth = () => {
    if (user != null) return true;
    else return false;
  };

  const logout = () =>{
    setUser(null)
  }
  const value: AuthcontextValue = {
    email,
    password,
    setEmail,
    setPassword,
    user,
    setUser,
    login,
    isAuth,
    logout
  };
  return <Authcontext.Provider value={value}>{children}</Authcontext.Provider>;
};
