import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";
import { useEffect, useState } from "react";
import "../../styles.css";

interface Variante {
  nombre: string;
  precio: number;
}

interface Producto {
  id: number;
  nombre: string;
  imagen: string;
  variantes: Variante[];
}

function Granja() {
  const { isLogged, role } = useAuth();
  const { agregar } = useCart();

  const [productos, setProductos] = useState<Producto[]>([]);
  const [seleccion, setSeleccion] = useState<{ [key: number]: Variante }>({});

  useEffect(() => {
  fetch("http://localhost:8080/api/stock")
    .then(res => res.json())
    .then((data) => {
      // Agrupar por nombre
      const agrupados: { [key: string]: Producto } = {};

      data.forEach((item: any) => {
        let imagen = "";
        switch (item.nombre) {
          case "Gallinas":
            imagen = "/producto1.png";
            break;
          case "Pavos":
            imagen = "/producto2.png";
            break;
          case "Patos":
            imagen = "/producto3.png";
            break;
          case "Porcinos":
            imagen = "/producto4.png";
            break;
          default:
            imagen = "/default.png";
        }

        // Si no existe el grupo aún, lo creamos
        if (!agrupados[item.nombre]) {
          agrupados[item.nombre] = {
            id: item.productoId, // cualquiera, no importa el ID porque agrupamos por nombre
            nombre: `Alimento para ${item.nombre.toLowerCase()} (40kg)`,
            imagen: imagen,
            variantes: []
          };
        }

        // Añadir la variante (tipo + precio)
        agrupados[item.nombre].variantes.push({
          nombre: item.tipo,
          precio: item.precioUnitario
        });
      });

      // Convertir objeto en array
      setProductos(Object.values(agrupados));
    })
    .catch((err) => console.error("Error cargando productos:", err));
}, []);

  return (
    <section className="page">
      <h1>Alimentos balanceados para animales de granja</h1>
      <div className="productos-grid">
        {productos.map((prod) => {
          const varianteSeleccionada =
            seleccion[prod.id] || prod.variantes[0];

          return (
            <div className="producto-card" key={prod.id}>
              <img src={prod.imagen} alt={prod.nombre} />
              <h3>{prod.nombre}</h3>

              <select
                value={varianteSeleccionada.nombre}
                onChange={(e) =>
                  setSeleccion({
                    ...seleccion,
                    [prod.id]: prod.variantes.find(
                      (v) => v.nombre === e.target.value
                    )!,
                  })
                }
              >
                {prod.variantes.map((v) => (
                  <option key={v.nombre} value={v.nombre}>
                    {v.nombre}
                  </option>
                ))}
              </select>

              <p>S/ {varianteSeleccionada.precio.toFixed(2)}</p>

              {isLogged && role === "CLIENTE" && (
                <button
                  className="btn-main"
                  onClick={() =>
                    agregar({
                      productoId: prod.id,
                      nombre: prod.nombre,
                      variante: varianteSeleccionada.nombre,
                      precio: varianteSeleccionada.precio,
                      cantidad: 1,
                    })
                  }
                >
                  🛒 Agregar al carrito
                </button>
              )}

              {isLogged && role === "ADMIN" && (
                <div className="acciones">
                  <button className="btn-admin">✏️ Editar</button>
                  <button className="btn-danger">🗑️ Eliminar</button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Granja;
