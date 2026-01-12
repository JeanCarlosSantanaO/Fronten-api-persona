
const API_URL = 'https://localhost:7182/api/Persona';


export const obtenerPersonas = async () => {
    const response =await fetch(API_URL);
    return response.json();
}

export const  obtenerPersonasPorId = async (id)=>{
    const response = await fetch(`${API_URL}/${id}`);
    return await response.json();
}

export const crearPersona = async (persona)  => {

   const response = await fetch(API_URL, {
        method: "POST",
        headers:{
            "Content-Type": "application/json"
        },
        body: JSON.stringify(persona)
    })

    if (!response.ok) {
        const errorData = await response.json();
        console.error("Detalles del error 400:", errorData);
        throw new Error("Error al crear la persona");
    }

    return await response.json();
}


export const actualizarPersona = async (id, persona)=>{
    const response =await fetch(`${API_URL}/${id}`,{
     method:"PUT",
     headers:{
        "Content-Type": "application/json"
     },
        body: JSON.stringify(persona)   
    })

    if (!response.ok) {
        const errorData = await response.json();
        console.error("Detalles del error 400:", errorData);
        throw new Error("Error al actualizar la persona");
    }

    return await response.json();
}


export const eliminarPersona = async (id) =>{
    await fetch(`${API_URL}/${id}`,{
        method: "DELETE"
    })
}
