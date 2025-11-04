package com.utp.arequipa.veterinaria.backend.controller;

import com.utp.arequipa.veterinaria.backend.model.Usuario;
import com.utp.arequipa.veterinaria.backend.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    // === LOGIN ===
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> request) {
        String username = request.get("username");
        String password = request.get("password");

        Optional<Usuario> usuarioOpt = usuarioRepository.findByUsername(username);

        if (usuarioOpt.isEmpty()) {
            return ResponseEntity.status(401).body(Map.of("error", "Usuario no encontrado"));
        }

        Usuario usuario = usuarioOpt.get();

        if (!passwordEncoder.matches(password, usuario.getPassword())) {
            return ResponseEntity.status(401).body(Map.of("error", "Contraseña incorrecta"));
        }

        // 👇 devolvemos también el id
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login exitoso");
        response.put("id", usuario.getId());
        response.put("username", usuario.getUsername());
        response.put("rol", usuario.getRol().name());

        return ResponseEntity.ok(response);
    }

    // === REGISTER ===
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody Usuario nuevoUsuario) {
        if (usuarioRepository.existsByUsername(nuevoUsuario.getUsername())) {
            return ResponseEntity.badRequest().body(Map.of("error", "El usuario ya existe"));
        }

        // encriptamos la clave
        nuevoUsuario.setPassword(passwordEncoder.encode(nuevoUsuario.getPassword()));

        Usuario guardado = usuarioRepository.save(nuevoUsuario);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "Usuario registrado exitosamente");
        response.put("id", guardado.getId()); // 👈 devolvemos el id
        response.put("username", guardado.getUsername());
        response.put("rol", guardado.getRol().name());

        return ResponseEntity.ok(response);
    }
}
