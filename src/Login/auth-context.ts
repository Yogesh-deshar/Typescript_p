import { createContext, useContext, type Dispatch, type SetStateAction } from "react";

export type AuthcontextValue = {
    user: string | null;
    email: string;
    password: string;
    setEmail: Dispatch<SetStateAction<string>>;
    setPassword: Dispatch<SetStateAction<string>>;
    setUser: Dispatch<SetStateAction<string | null>>;
    login: () => void;
    logout: ()=> void;
    isAuth: () => boolean;
};

export const Authcontext = createContext<AuthcontextValue | undefined>(undefined);

export function useAuthcontext() {
    const ctx = useContext(Authcontext);
    if (!ctx) {
        throw new Error("useAuthcontext must be used within AuthcontextProvider");
    }
    return ctx;
}


