import { useEffect, useState } from "react";

function LowStockAlert() {
  const [lowStock, setLowStock] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost:8080/api/stock/low")
      .then(res => res.json())
      .then(data => setLowStock(data))
      .catch(err => console.error("Error obteniendo bajo stock:", err));
  }, []);

  if (lowStock.length === 0) return null; 

  return (
    <div className="low-stock-alert">
      ⚠️ Atención: {lowStock.length} productos con stock bajo
    </div>
  );
}

export default LowStockAlert;