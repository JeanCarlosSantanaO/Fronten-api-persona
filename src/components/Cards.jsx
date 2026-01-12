import { Link } from "react-router-dom";
import '/src/components/style.css';



function Cards({persona, onEliminar}){
    return (
        
        <div className="card">
            <h3>{persona.nombre} {persona.apellido}</h3>
            <p>Cédula: {persona.cedula}</p>
            <p>Dirección: {persona.direccion}</p>
            <p>Teléfono: {persona.telefono}</p>
            <p>Email: {persona.email}</p>
            <p>Fecha de Nacimiento: {persona.fechaNacimiento}</p>
            <p>Género: {persona.genero}</p>
            <p>Estado Civil: {persona.estadoCivil}</p>
            <p>Nacionalidad: {persona.nacionalidad}</p>            
            <div className="botones">
                <Link to={`/editar/${persona.id}`}>
                <button>Editar</button>
                </Link>

                <button onClick={()=> onEliminar(persona.id)}>Eliminar</button>
            </div>
        </div>
    )
}

export default Cards;