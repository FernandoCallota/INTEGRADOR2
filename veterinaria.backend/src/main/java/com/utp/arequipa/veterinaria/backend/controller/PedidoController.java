package com.utp.arequipa.veterinaria.backend.controller;

import com.utp.arequipa.veterinaria.backend.dto.PedidoRequest;
import com.utp.arequipa.veterinaria.backend.model.DetallePedido;
import com.utp.arequipa.veterinaria.backend.model.Pedido;
import com.utp.arequipa.veterinaria.backend.model.Producto;
import com.utp.arequipa.veterinaria.backend.model.Stock;
import com.utp.arequipa.veterinaria.backend.model.Usuario;
import com.utp.arequipa.veterinaria.backend.model.ZonaEnvio;
import com.utp.arequipa.veterinaria.backend.repository.PedidoRepository;
import com.utp.arequipa.veterinaria.backend.repository.ProductoRepository;
import com.utp.arequipa.veterinaria.backend.repository.StockRepository;
import com.utp.arequipa.veterinaria.backend.repository.UsuarioRepository;
import com.utp.arequipa.veterinaria.backend.repository.ZonaEnvioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/pedidos")
@CrossOrigin(origins = "http://localhost:5173")
public class PedidoController {

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private ProductoRepository productoRepository;

    @Autowired
    private StockRepository stockRepository;

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private ZonaEnvioRepository zonaEnvioRepository;

    // GET → listar todos los pedidos
    @GetMapping
    public List<Pedido> getAll() {
        return pedidoRepository.findAll();
    }

    // GET → buscar pedido por id
    @GetMapping("/{id}")
    public Optional<Pedido> getById(@PathVariable Long id) {
        return pedidoRepository.findById(id);
    }

    @GetMapping("/usuario/{usuarioId}")
    public List<Pedido> getByUsuario(@PathVariable Long usuarioId) {
        return pedidoRepository.findByUsuarioId(usuarioId);
    }
    // POST → crear pedido
    @PostMapping
    public Pedido create(@RequestBody PedidoRequest request) {
        // Buscar el usuario
        Usuario usuario = usuarioRepository.findById(request.getUsuarioId())
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        // Buscar zona de envío
        ZonaEnvio zona = zonaEnvioRepository.findById(request.getZonaId())
                .orElseThrow(() -> new RuntimeException("Zona de envío no encontrada"));

        // Crear pedido
        Pedido pedido = new Pedido();
        pedido.setUsuario(usuario);
        pedido.setZona(zona);
        pedido.setEstado(Pedido.Estado.PENDIENTE);

        // Crear lista de detalles
        List<DetallePedido> detalles = request.getDetalles().stream().map(d -> {
            Producto producto = productoRepository.findById(d.getProductoId())
                    .orElseThrow(() -> new RuntimeException("Producto no encontrado"));

            DetallePedido detalle = new DetallePedido();
            detalle.setPedido(pedido);
            detalle.setProducto(producto);
            detalle.setCantidad(d.getCantidad());
            detalle.setPrecio(producto.getPrecioUnitario());

            return detalle;
        }).toList();

        // Calcular total sumando subtotales + costo de envío
        double total = detalles.stream()
                .mapToDouble(DetallePedido::getSubtotal)
                .sum();

        pedido.setDetalles(detalles);
        pedido.setTotal(total + zona.getCostoEnvio());

        return pedidoRepository.save(pedido);
    }

    // PUT → actualizar estado del pedido
    @PutMapping("/{id}/estado")
    public Pedido actualizarEstado(@PathVariable Long id, @RequestParam String estado) {
        Pedido pedido = pedidoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pedido no encontrado"));

        Pedido.Estado nuevoEstado = Pedido.Estado.valueOf(estado.toUpperCase());

        // Si pasa de PENDIENTE a PREPARADO, descuenta stock
        if (pedido.getEstado() == Pedido.Estado.PENDIENTE && nuevoEstado == Pedido.Estado.PREPARADO) {
            for (DetallePedido d : pedido.getDetalles()) {
                Stock stock = stockRepository.findByProductoId(d.getProducto().getId())
                        .orElseThrow(() -> new RuntimeException("Stock no encontrado para producto " + d.getProducto().getNombre()));

                int nuevoStock = stock.getCantidad() - d.getCantidad();
                if (nuevoStock < 0) {
                    throw new RuntimeException("Stock insuficiente para " + d.getProducto().getNombre());
                }

                stock.setCantidad(nuevoStock);
                stockRepository.save(stock);
            }
        }

        pedido.setEstado(nuevoEstado);
        return pedidoRepository.save(pedido);
    }

    // DELETE → eliminar pedido
    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        pedidoRepository.deleteById(id);
    }
}
