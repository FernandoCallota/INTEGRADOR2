package com.utp.arequipa.veterinaria.backend.repository;

import com.utp.arequipa.veterinaria.backend.model.MovimientoStock;
import com.utp.arequipa.veterinaria.backend.model.Stock;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface MovimientoStockRepository extends JpaRepository<MovimientoStock, Long> {
    List<MovimientoStock> findByProducto(Stock producto);
}