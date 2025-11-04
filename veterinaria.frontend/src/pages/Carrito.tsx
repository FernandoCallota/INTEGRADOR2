import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";
import "../carrito.css";

interface ZonaEnvio {
  id: number;
  nombre: string;
  costoEnvio: number;
}

function Carrito() {
  const { isLogged, role, userId } = useAuth();
  const { items, quitar, limpiar } = useCart();
  const navigate = useNavigate();

  const [zonas, setZonas] = useState<ZonaEnvio[]>([]);
  const [zonaSeleccionada, setZonaSeleccionada] = useState<ZonaEnvio | null>(null);

  // Redirigir si no es cliente
  useEffect(() => {
    if (!isLogged || role !== "CLIENTE") {
      navigate("/");
    }
  }, [isLogged, role, navigate]);

  // Cargar zonas desde backend
  useEffect(() => {
    fetch("http://localhost:8080/api/zonas")
      .then(res => res.json())
      .then(data => setZonas(data))
      .catch(err => console.error("Error cargando zonas:", err));
  }, []);

  const subtotal = items.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  const totalConEnvio = subtotal + (zonaSeleccionada?.costoEnvio || 0);

  const confirmarPedido = async () => {
  if (!userId || !zonaSeleccionada) {
    alert("Debes seleccionar tu zona de envío.");
    return;
  }

  try {
    const pedido = {
      usuarioId: userId,            // 👈 en lugar de usuario: {id}
      zonaId: zonaSeleccionada.id,  // 👈 en lugar de zona: {id}
      detalles: items.map(i => ({
        productoId: i.productoId,   // 👈 en lugar de producto: {id}
        cantidad: i.cantidad
      }))
    };

    const response = await fetch("http://localhost:8080/api/pedidos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pedido),
    });

    if (!response.ok) throw new Error("Error al crear pedido");

    const data = await response.json();
    console.log("Pedido creado:", data);

    alert("✅ Pedido confirmado con éxito.");
    limpiar();
    navigate("/");
  } catch (error) {
    console.error("Error al confirmar pedido:", error);
    alert("❌ No se pudo confirmar el pedido.");
  }
};

  return (
    <div className="carrito-container">
      <h2>🛒 Tu Carrito</h2>

      {items.length === 0 ? (
        <p className="empty-cart">Tu carrito está vacío</p>
      ) : (
        <>
          <table className="carrito-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Variante</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Total</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.nombre}</td>
                  <td>{item.variante}</td>
                  <td>S/ {item.precio}</td>
                  <td>{item.cantidad}</td>
                  <td>S/ {(item.precio * item.cantidad).toFixed(2)}</td>
                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => quitar(item.productoId, item.variante)}
                    >
                      🗑️ Quitar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Selector de zona */}
          <div className="zona-envio">
            <label htmlFor="zona">🚚 Selecciona tu zona de envío:</label>
            <select
              id="zona"
              value={zonaSeleccionada?.id || ""}
              onChange={(e) => {
                const zona = zonas.find(z => z.id === Number(e.target.value));
                setZonaSeleccionada(zona || null);
              }}
            >
              <option value="">-- Selecciona una zona --</option>
              {zonas.map(z => (
                <option key={z.id} value={z.id}>
                  {z.nombre} (+S/ {z.costoEnvio})
                </option>
              ))}
            </select>
          </div>

          {/* Totales */}
          <div className="carrito-footer">
            <h3>Subtotal: S/ {subtotal.toFixed(2)}</h3>
            {zonaSeleccionada && (
              <h3>Envío: S/ {zonaSeleccionada.costoEnvio.toFixed(2)}</h3>
            )}
            <h2>Total: S/ {totalConEnvio.toFixed(2)}</h2>

            <button className="btn-secundario" onClick={limpiar}>
              Vaciar Carrito
            </button>
            <button className="btn-main" onClick={confirmarPedido}>
              Confirmar Pedido
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Carrito;
