import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Contacto from "./pages/Contacto";
import ImageUploader from "./ImageUploader";
import Servicios from "./pages/Servicios";  

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ImageUploader />} />
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/servicios" element={<Servicios />} /> {}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
