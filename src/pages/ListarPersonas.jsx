
import { useEffect, useState } from 'react';
import { obtenerPersonas, eliminarPersona } from '../services/personaService';
import Cards from '../components/Cards';


function ListarPersonas() {
    const [personas, setPersonas] = useState([]);

    useEffect(() => {
      const cargarPersonas = async () => {
       try {
         const data = await obtenerPersonas();
        setPersonas(data);
       } catch (error) {
        console.error("Error al obtener las personas:", error);
       }
    };
    cargarPersonas();
    }, []);

    const handleEliminar = async (id) =>{
        const confirmar = window.confirm("¿Estás seguro de que deseas eliminar esta persona?");
        if (!confirmar) return;
        await eliminarPersona(id);
        setPersonas(personas.filter(p => p.id !== id));
    }

    return (
      <div className="contenedor-lista">
        <h2>Listado de Personas</h2> 
          <div className="lista-personas">             
             {personas.map(p => (
                 <Cards 
                    key={p.id} 
                    persona={p} 
                    onEliminar={handleEliminar} 
                 />
             ))}
          </div>
        </div>
    );
}

export default ListarPersonas;