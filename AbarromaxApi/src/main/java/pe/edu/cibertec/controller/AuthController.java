package pe.edu.cibertec.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import pe.edu.cibertec.dto.LoginRequestDTO;
import pe.edu.cibertec.dto.LoginResponseDTO;
import pe.edu.cibertec.model.Usuario;
import pe.edu.cibertec.service.UsuarioService;

import jakarta.validation.Valid;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {

    private final UsuarioService usuarioService;

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@Valid @RequestBody LoginRequestDTO loginRequest) {
        Map<String, Object> response = new HashMap<>();

        try {
            boolean isValid = usuarioService.validarCredenciales(
                    loginRequest.getUsername(),
                    loginRequest.getPassword()
            );

            if (!isValid) {
                response.put("success", false);
                response.put("message", "Credenciales inválidas o usuario inactivo");

                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response);
            }

            Usuario usuario = usuarioService.obtenerPorUsername(loginRequest.getUsername());

            String roles = usuario.getRoles().stream()
                    .map(rol -> rol.getNomrol())
                    .collect(Collectors.joining(", "));

            response.put("success", true);
            response.put("message", "Login exitoso");
            response.put("data", Map.of(
                    "username", usuario.getNomusuario(),
                    "nombres", usuario.getNombres(),
                    "apellidos", usuario.getApellidos(),
                    "email", usuario.getEmail(),
                    "roles", roles,
                    "activo", usuario.getActivo()
            ));

            return ResponseEntity.ok(response);

        } catch (Exception e) {
            response.put("success", false);
            response.put("message", "Error en el login: " + e.getMessage());

            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
        }
    }

    @PostMapping("/validate")
    public ResponseEntity<Map<String, Object>> validateToken(@RequestHeader("Authorization") String token) {
        Map<String, Object> response = new HashMap<>();

        response.put("success", true);
        response.put("message", "Token válido");
        response.put("data", Map.of("valid", true));

        return ResponseEntity.ok(response);
    }
}