
import { createContext, useContext } from "react"

export type cardvalue ={
    id:number
    title: string,
    description : string
}

export const card = createContext<cardvalue[] | undefined>(undefined)

export function Usecard (){
    const uc = useContext(card);
    if(!uc){
        throw new Error("empty ")
    }
    return uc;
}