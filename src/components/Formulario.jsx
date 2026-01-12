import { useState } from "react";
import { crearPersona } from "../services/personaService";
import { useNavigate } from "react-router-dom";
function Formulario() {

const [nombre, setNombre] = useState("");
const [apellido, setApellido] = useState("");
const [cedula, setCedula] = useState("");
const [direccion, setDireccion] = useState("");
const [telefono, setTelefono] = useState("");
const [email, setEmail] = useState("");
const [fechaNacimiento, setFechaNacimiento] = useState("");
const [genero, setGenero] = useState("");
const [estadoCivil, setEstadoCivil] = useState("");
const [nacionalidad, setNacionalidad]= useState("");
const [foto, setFoto] = useState("");

const navigate = useNavigate();

const handleSubmit = async (e) => {
    e.preventDefault();

    const persona = {
        nombre,
        apellido,
        cedula,
        direccion,
        telefono,
        email,
        fechaNacimiento,
        genero,
        estadoCivil,
        nacionalidad,
        foto
    };

    await crearPersona(persona);
    navigate("/");
} 

    return(

       <div ClassName="form-container">
        <h2>Crear Persona</h2>
        <form onSubmit = {handleSubmit} >
            <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}/>
            <input placeholder="apellido" value={apellido} onChange={e => setApellido(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}/>
            <input placeholder="cedula" value= {cedula} onChange={e=> setCedula(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}/>
            <input placeholder=" direccion" value={direccion} onChange={e=> setDireccion(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}/>
            <input placeholder="telefono" value={telefono} onChange={e=> setTelefono(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}/>
            <input placeholder= "email" value={email} onChange={e=> setEmail(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}/>
            <input placeholder="fechaNacimiento" value={fechaNacimiento} onChange={e=> setFechaNacimiento(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}/>
            <input placeholder="genero" value={genero} onChange={e=> setGenero(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}/>
            <input placeholder="estadoCivil" value={estadoCivil} onChange={e=> setEstadoCivil(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}/>
            <input placeholder="nacionalidad" value={nacionalidad} onChange={e=> setNacionalidad(e.target.value)} style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}/>
            <input placeholder="foto" value={foto} onChange={e=> setFoto(e.target.value)}/>
            <button type="submit">Crear Persona</button>
        </form>
       </div>
        
    
    )
}


export default Formulario;