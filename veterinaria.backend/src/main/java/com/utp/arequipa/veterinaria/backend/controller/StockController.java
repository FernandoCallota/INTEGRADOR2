package com.utp.arequipa.veterinaria.backend.controller;

import com.utp.arequipa.veterinaria.backend.dto.ProductoConStockDTO;
import com.utp.arequipa.veterinaria.backend.model.Stock;
import com.utp.arequipa.veterinaria.backend.repository.StockRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/stock")
@CrossOrigin(origins = "http://localhost:5173")
public class StockController {

    @Autowired
    private StockRepository stockRepository;

    @GetMapping
    public List<ProductoConStockDTO> getAll() {
        return stockRepository.findAll().stream()
                .map(stock -> new ProductoConStockDTO(
                        stock.getProducto().getId(),
                        stock.getProducto().getNombre(),
                        stock.getProducto().getCategoria().name(),
                        stock.getProducto().getTipo(),
                        stock.getProducto().getPrecioUnitario(),
                        stock.getCantidad()
                ))
                .collect(Collectors.toList());
    }

    @GetMapping("/low")
    public List<ProductoConStockDTO> getLowStock() {
        return stockRepository.findAll().stream()
                .filter(s -> s.getCantidad() < 20)
                .map(stock -> new ProductoConStockDTO(
                        stock.getProducto().getId(),
                        stock.getProducto().getNombre(),
                        stock.getProducto().getCategoria().name(),
                        stock.getProducto().getTipo(),
                        stock.getProducto().getPrecioUnitario(),
                        stock.getCantidad()
                ))
                .collect(Collectors.toList());
    }

    @GetMapping("/{id}")
    public ProductoConStockDTO getById(@PathVariable Long id) {
        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Stock no encontrado con id: " + id));

        return new ProductoConStockDTO(
                stock.getProducto().getId(),
                stock.getProducto().getNombre(),
                stock.getProducto().getCategoria().name(),
                stock.getProducto().getTipo(),
                stock.getProducto().getPrecioUnitario(),
                stock.getCantidad()
        );
    }

    @PostMapping
    public Stock create(@RequestBody Stock stock) {
        return stockRepository.save(stock);
    }

    @PutMapping("/{id}")
    public Stock update(@PathVariable Long id, @RequestBody Stock nuevoStock) {
        Stock stock = stockRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Stock no encontrado con id: " + id));

        // Actualizar producto (opcional)
        if (nuevoStock.getProducto() != null) {
            stock.setProducto(nuevoStock.getProducto());
        }

        // Actualizar cantidad
        stock.setCantidad(nuevoStock.getCantidad());

        return stockRepository.save(stock);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        stockRepository.deleteById(id);
    }
}
