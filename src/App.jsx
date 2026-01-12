import { BrowserRouter, Link, Routes, Route } from "react-router-dom"
import ListarPersonas from "./pages/ListarPersonas"
import CrearPersonas from "./pages/CrearPersonas"
import EditarPersonas from "./pages/EditarPersonas"

function App() {
  return (
    <BrowserRouter>
    <nav>
      <Link to="/">Personas</Link> |{""}
      <Link to="/crear">Crear Persona</Link>
    </nav>


    <Routes>
      <Route path="/" element={<ListarPersonas/>}/>
      <Route path="/crear" element={<CrearPersonas/>}/>
      <Route path="/editar/:id" element={<EditarPersonas/>}/>
    </Routes>
    </BrowserRouter>
  );
}

export default App
