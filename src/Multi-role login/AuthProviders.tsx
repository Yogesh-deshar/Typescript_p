import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

import { login, type user } from "./auth";

export type AuthContextType = {
  authToken?: string | null;
  currentUser: user | null;
  handleLogin: () => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default function AuthProviders({ children }: { children?: ReactNode }) {
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<user | null>(null);

  useEffect(() => {
    async function Getuser() {
      try {
        const response = await login();
        // login returns [status, token, users]
        const [, token, users] = response;
        setAuthToken(token);
        // users is an array; set first user as currentUser if present
        setCurrentUser(users?.[0] ?? null);
      } catch (error) {
        console.error("Login failed", error);
        setAuthToken(null);
        setCurrentUser(null);
      }
    }

    Getuser();
  }, []);

  async function handleLogin() {
    try {
      const response = await login();
      // login returns [status, token, users]
      const [, token, users] = response;
      setAuthToken(token);
      // users is an array; set first user as currentUser if present
      setCurrentUser(users?.[0] ?? null);
    } catch (error) {
      console.error("Login failed", error);
      setAuthToken(null);
      setCurrentUser(null);
    }
  }
  function logout() {
    setAuthToken(null);
    setCurrentUser(null);
  }

  return (
    <AuthContext.Provider
      value={{
        authToken,
        currentUser,
        handleLogin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context == undefined) {
    throw new Error("useAuth must be used within an AuthProviders");
  }
  return context;
}
