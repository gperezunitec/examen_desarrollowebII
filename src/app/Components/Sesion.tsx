'use client'
import React, {useState} from 'react';
import Link from "next/link";

function Sesion() {

    const [usuario, setUsuario] = useState("");
    const [clave, setClave] = useState("");
    const [pagina, setPagina] = useState("");




    function comprobarUsuario() {

        if (usuario === "admin" && clave === "admin123") {
            setPagina("presupuesto");
        }else{
            alert("Usuario Incorrecto")
        }
    }



    return (
        <div>
            <h4>Mis gastos/Inicio de Sesion</h4>

            <form>
                <div className="form-group">

                    <input type="text" className="form-control" id="usuario" placeholder="Usuario" value={usuario} onChange={e => setUsuario(e.target.value)}/>

                </div>
                <div className="form-group">

                    <input type="text" className="form-control" id="clave" placeholder="Clave" value={clave} onChange={e => setClave(e.target.value)}/>

                </div>

                <Link href={pagina} className="btn btn-primary" onClick={comprobarUsuario()}>Iniciar Sesion</Link>
            </form>
        </div>
    );
}

export default Sesion;