package com.utp.arequipa.veterinaria.backend.repository;

import com.utp.arequipa.veterinaria.backend.model.Producto;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProductoRepository extends JpaRepository<Producto, Long> {
    List<Producto> findByCategoria(Producto.Categoria categoria);
}
