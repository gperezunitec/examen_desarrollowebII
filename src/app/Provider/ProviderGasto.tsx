import {Plantilla} from "@/app/Models/Plantilla";
import { contexGasto } from "../Context/ContextoGasto";
import {useContext, useState} from "react";
import {Gasto} from "@/app/Models/Gasto";


export default function ProviderGasto({children}:Plantilla) {


    const [gasto,setGasto]=useState<Gasto[]>([]);


    function sumarGasto(){
        setGasto(obtenerGasto(gasto));
    }


    async function obtenerGasto(gasto:Gasto){
        const respuesta = await fetch("http://localhost:5000/gasto",{
            method:'GET',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify(gasto)
        });

        const data= await respuesta.json();


    }

    return (
        <contexGasto.Provider value={{gasto,sumarGasto}}>
            {children}
        </contexGasto.Provider>
    )
}

export function useContextGasto(){
    return useContext(contexGasto)
}