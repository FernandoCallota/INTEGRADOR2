import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Granja from "./pages/productos/Granja";
import Mascotas from "./pages/productos/Mascotas";
import Contacto from "./pages/Contacto";
import Servicios from "./pages/Servicios";
import Usuarios from "./pages/Usuarios";
import Carrito from "./pages/Carrito";
import Pedidos from "./pages/Pedidos";
import StockPage from "./pages/Stock";
import MisPedidos from "./pages/MisPedidos";

function App() {
  return (
    <Router>
      <Navbar />
      <div className="container" style={{ minHeight: "80vh" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/productos/granja" element={<Granja />} />
          <Route path="/productos/mascotas" element={<Mascotas />} />
          <Route path="/productos/medicinas" element={<h1>Medicinas (próximamente)</h1>} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/usuarios" element={<Usuarios />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route path="/pedidos" element={<Pedidos />} />
          <Route path="/stock" element={<StockPage />} />
          <Route path="/mis-pedidos" element={<MisPedidos />} />
        </Routes>
      </div>
      <Footer />
    </Router>
  );
}

export default App;
