package com.utp.arequipa.veterinaria.backend.controller;

import com.utp.arequipa.veterinaria.backend.model.ZonaEnvio;
import com.utp.arequipa.veterinaria.backend.repository.ZonaEnvioRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/zonas")
@CrossOrigin(origins = "http://localhost:5173") // habilitamos acceso desde tu front
public class ZonaEnvioController {

    private final ZonaEnvioRepository zonaEnvioRepository;

    public ZonaEnvioController(ZonaEnvioRepository zonaEnvioRepository) {
        this.zonaEnvioRepository = zonaEnvioRepository;
    }

    // Obtener todas las zonas
    @GetMapping
    public List<ZonaEnvio> getAllZonas() {
        return zonaEnvioRepository.findAll();
    }

    // Crear nueva zona
    @PostMapping
    public ZonaEnvio createZona(@RequestBody ZonaEnvio zonaEnvio) {
        return zonaEnvioRepository.save(zonaEnvio);
    }
}