import { createContext, useContext } from "react";
import type { someContextType } from "./ComponentA";

export const  someCoxtest = createContext<someContextType | undefined>(undefined)

export const useSomeContext = () => {
  const context = useContext(someCoxtest);
  

  if (!context) {   
    throw new Error("useSomeContext must be used within a SomeContextProvider");
  }
  return context;
};