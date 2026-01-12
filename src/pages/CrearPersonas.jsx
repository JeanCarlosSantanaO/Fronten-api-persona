import '/src/components/style.css';
import { useNavigate } from "react-router-dom";
import Formulario from "../components/Formulario";

function CrearPersona(){

    const navigate = useNavigate();
    const manejoDeDatos = (datos)=>{
        console.log(datos);
        navigate("/");
    } 

    return (
        <>
       <Formulario onSubmit={manejoDeDatos}/>
        </>
    )
}

export default CrearPersona;