import {createContext} from "react";
import {Gasto} from "@/app/Models/Gasto";

export const contexGasto=createContext({
    gasto: [] as Gasto[],
    sumarGasto:()=>{},
})