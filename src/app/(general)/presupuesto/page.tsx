'use client'
import React, {useState} from 'react'
import {contexGasto} from "@/app/Context/ContextoGasto";
import {useContextGasto} from "@/app/Provider/ProviderGasto";
import Link from "next/link";

export default function page() {

    const { gasto } = useContextGasto()

    const [montoPresupuesto, setMontoPresupuesto] = useState<number>(0)


    function comprobarPresupuesto() {

        if (montoPresupuesto<gasto){
            alert("Ha Superado el limite del presupuesto")
        }


    }



    return (
        <div className='container'>
            <div className='row'>

                <h1>PRESUPUESTO</h1>

                <form>
                    <div className="form-group">

                        <input type="number" className="form-control" id="usuario" placeholder="Usuario"
                               value={montoPresupuesto} onChange={e => setMontoPresupuesto(e.target.value)}/>

                    </div>

                    <button type="submit" className="btn btn-primary" onSubmit={comprobarPresupuesto}>Guardar Presupuesto</button>

                </form>

            </div>

        </div>
    )
}