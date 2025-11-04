package com.utp.arequipa.veterinaria.backend.repository;

import com.utp.arequipa.veterinaria.backend.model.Stock;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface StockRepository extends JpaRepository<Stock, Long> {
    Optional<Stock> findByProductoId(Long productoId);
}