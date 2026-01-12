import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { obtenerPersonasPorId, actualizarPersona } from "../services/personaService";
import '/src/components/style.css';

function EditarPersona(){

const { id } = useParams();
const navigate = useNavigate();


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


useEffect(()=>{
    const cargarPersona = async () => {
    const data = await obtenerPersonasPorId(id);
    setNombre(data.nombre);
    setApellido(data.apellido);
    setCedula(data.cedula);
    setDireccion(data.direccion);
    setTelefono(data.telefono);
    setEmail(data.email);
    setFechaNacimiento(data.fechaNacimiento);
    setGenero(data.genero);
    setEstadoCivil(data.estadoCivil);
    setNacionalidad(data.nacionalidad);
    setFoto(data.foto);
};
cargarPersona();
}, [id]);




const handleSubmit = async (e)=>{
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

    await actualizarPersona(id, persona);
    navigate("/");
};

    return (
        <div className="form-container-editar">
        
         <form onSubmit = {handleSubmit}>
             <h2>Editar persona</h2>
            <input placeholder="Nombre" value={nombre} onChange={e => setNombre(e.target.value)} />
            <input placeholder="apellido" value={apellido} onChange={e => setApellido(e.target.value)}/>
            <input placeholder="cedula" value= {cedula} onChange={e=> setCedula(e.target.value)}/>
            <input placeholder=" direccion" value={direccion} onChange={e=> setDireccion(e.target.value)}/>
            <input placeholder="telefono" value={telefono} onChange={e=> setTelefono(e.target.value)} />
            <input placeholder= "email" value={email} onChange={e=> setEmail(e.target.value)}/>
            <input placeholder="fechaNacimiento" value={fechaNacimiento} onChange={e=> setFechaNacimiento(e.target.value)}/>
            <input placeholder="genero" value={genero} onChange={e=> setGenero(e.target.value)}/>
            <input placeholder="estadoCivil" value={estadoCivil} onChange={e=> setEstadoCivil(e.target.value)}/>
            <input placeholder="nacionalidad" value={nacionalidad} onChange={e=> setNacionalidad(e.target.value)}/>
            <input placeholder="foto" value={foto} onChange={e=> setFoto(e.target.value)}/>
            <button type="submit">Actualizar</button>
        </form>
       </div>
    )
}

export default EditarPersona;