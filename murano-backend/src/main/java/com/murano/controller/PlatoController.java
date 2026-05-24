package com.murano.controller;

import com.murano.model.Usuario;
import com.murano.model.Pedido;
import com.murano.model.Plato;
import com.murano.model.Reserva;
import com.murano.repository.UsuarioRepository;
import com.murano.repository.PedidoRepository;
import com.murano.repository.PlatoRepository;
import com.murano.repository.ReservaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api")
public class PlatoController {

    @Autowired
    private UsuarioRepository usuarioRepository;

    @Autowired
    private PedidoRepository pedidoRepository;

    @Autowired
    private PlatoRepository platoRepository;

    @Autowired
    private ReservaRepository reservaRepository;

    // =====================================================
    // ========== TEST ENDPOINT ==========
    // =====================================================

    @GetMapping("/test")
    public Map<String, String> test() {
        Map<String, String> res = new HashMap<>();
        res.put("status", "ok");
        res.put("mensaje", "Backend funcionando!");
        return res;
    }

    // =====================================================
    // ========== USUARIOS ==========
    // =====================================================

    @PostMapping("/registro")
    public Map<String, Object> registrarUsuario(@RequestBody Usuario usuario) {
        Map<String, Object> respuesta = new HashMap<>();

        System.out.println("📝 Registrando: " + usuario.getEmail());

        try {
            // Verificar si ya existe
            if (usuarioRepository.findByEmail(usuario.getEmail()).isPresent()) {
                respuesta.put("status", "error");
                respuesta.put("mensaje", "El email ya está registrado");
                return respuesta;
            }

            // Configurar usuario
            usuario.setRol("cliente");
            usuario.setFechaRegistro(LocalDateTime.now());

            // Guardar
            Usuario nuevo = usuarioRepository.save(usuario);

            respuesta.put("status", "success");
            respuesta.put("mensaje", "Usuario registrado exitosamente");
            respuesta.put("usuario", nuevo);

        } catch (Exception e) {
            respuesta.put("status", "error");
            respuesta.put("mensaje", e.getMessage());
        }
        return respuesta;
    }

    @PostMapping("/login")
    public Map<String, Object> login(@RequestBody Map<String, String> credenciales) {
        Map<String, Object> respuesta = new HashMap<>();

        Optional<Usuario> usuario = usuarioRepository.findByEmail(credenciales.get("email"));

        if (usuario.isPresent() && usuario.get().getPassword().equals(credenciales.get("password"))) {
            respuesta.put("success", true);
            respuesta.put("mensaje", "Bienvenido " + usuario.get().getNombre());
            respuesta.put("usuario", usuario.get().getNombre());
            respuesta.put("rol", usuario.get().getRol());
        } else {
            respuesta.put("success", false);
            respuesta.put("mensaje", "Email o contraseña incorrectos");
        }
        return respuesta;
    }

    @GetMapping("/usuarios")
    public List<Usuario> listarUsuarios() {
        return usuarioRepository.findAll();
    }

    // =====================================================
    // ========== PRODUCTOS (MENÚ) ==========
    // =====================================================

    @GetMapping("/menu")
    public List<Plato> getMenu() {
        return platoRepository.findAll();
    }

    @GetMapping("/menu/{id}")
    public Optional<Plato> getProductoById(@PathVariable Long id) {
        return platoRepository.findById(id);
    }

    // =====================================================
    // ========== ADMIN - CRUD DE PRODUCTOS ==========
    // =====================================================

    @GetMapping("/admin/productos")
    public List<Plato> getProductosAdmin() {
        return platoRepository.findAll();
    }

    @PostMapping("/admin/productos")
    public Map<String, Object> crearProducto(@RequestBody Plato plato) {
        Map<String, Object> respuesta = new HashMap<>();
        try {
            Plato nuevo = platoRepository.save(plato);
            respuesta.put("status", "success");
            respuesta.put("mensaje", "Producto creado exitosamente");
            respuesta.put("producto", nuevo);
        } catch (Exception e) {
            respuesta.put("status", "error");
            respuesta.put("mensaje", e.getMessage());
        }
        return respuesta;
    }

    @PutMapping("/admin/productos/{id}")
    public Map<String, Object> actualizarProducto(@PathVariable Long id, @RequestBody Plato plato) {
        Map<String, Object> respuesta = new HashMap<>();
        try {
            if (platoRepository.existsById(id)) {
                plato.setId(id);
                Plato actualizado = platoRepository.save(plato);
                respuesta.put("status", "success");
                respuesta.put("mensaje", "Producto actualizado");
                respuesta.put("producto", actualizado);
            } else {
                respuesta.put("status", "error");
                respuesta.put("mensaje", "Producto no encontrado");
            }
        } catch (Exception e) {
            respuesta.put("status", "error");
            respuesta.put("mensaje", e.getMessage());
        }
        return respuesta;
    }

    @DeleteMapping("/admin/productos/{id}")
    public Map<String, String> eliminarProducto(@PathVariable Long id) {
        Map<String, String> respuesta = new HashMap<>();
        try {
            platoRepository.deleteById(id);
            respuesta.put("mensaje", "Producto eliminado exitosamente");
        } catch (Exception e) {
            respuesta.put("error", e.getMessage());
        }
        return respuesta;
    }

    // =====================================================
    // ========== RESERVAS ==========
    // =====================================================

    @PostMapping("/reservas")
    public Map<String, Object> crearReserva(@RequestBody Map<String, Object> reservaData) {
        Map<String, Object> respuesta = new HashMap<>();

        try {
            Reserva reserva = new Reserva();
            reserva.setNombreCliente((String) reservaData.get("nombreCliente"));
            reserva.setEmailCliente((String) reservaData.get("emailCliente"));

            if (reservaData.containsKey("telefono")) {
                reserva.setTelefono((String) reservaData.get("telefono"));
            }

            reserva.setPersonas(Integer.parseInt(reservaData.get("personas").toString()));
            reserva.setFecha((String) reservaData.get("fecha"));
            reserva.setHora((String) reservaData.get("hora"));

            if (reservaData.containsKey("comentarios")) {
                reserva.setComentarios((String) reservaData.get("comentarios"));
            }

            reserva.setEstado("pendiente");
            reserva.setFechaCreacion(LocalDateTime.now());

            Reserva nueva = reservaRepository.save(reserva);

            respuesta.put("status", "success");
            respuesta.put("mensaje", "Reserva creada exitosamente");
            respuesta.put("reserva", nueva);

            System.out.println("✅ Nueva reserva: " + nueva.getNombreCliente() + " - " + nueva.getFecha() + " " + nueva.getHora());

        } catch (Exception e) {
            respuesta.put("status", "error");
            respuesta.put("mensaje", "Error al crear reserva: " + e.getMessage());
            e.printStackTrace();
        }

        return respuesta;
    }

    @GetMapping("/reservas")
    public List<Reserva> getReservas() {
        return reservaRepository.findAll();
    }

    @GetMapping("/reservas/{id}")
    public Optional<Reserva> getReservaById(@PathVariable Long id) {
        return reservaRepository.findById(id);
    }

    @PutMapping("/admin/reservas/{id}")
    public Map<String, Object> actualizarReserva(@PathVariable Long id, @RequestBody Map<String, String> datos) {
        Map<String, Object> respuesta = new HashMap<>();

        try {
            Optional<Reserva> reservaOpt = reservaRepository.findById(id);
            if (reservaOpt.isPresent()) {
                Reserva reserva = reservaOpt.get();
                if (datos.containsKey("estado")) {
                    reserva.setEstado(datos.get("estado"));
                }
                if (datos.containsKey("fecha")) {
                    reserva.setFecha(datos.get("fecha"));
                }
                if (datos.containsKey("hora")) {
                    reserva.setHora(datos.get("hora"));
                }
                if (datos.containsKey("personas")) {
                    reserva.setPersonas(Integer.parseInt(datos.get("personas")));
                }
                reservaRepository.save(reserva);

                respuesta.put("status", "success");
                respuesta.put("mensaje", "Reserva actualizada exitosamente");
            } else {
                respuesta.put("status", "error");
                respuesta.put("mensaje", "Reserva no encontrada");
            }
        } catch (Exception e) {
            respuesta.put("status", "error");
            respuesta.put("mensaje", "Error: " + e.getMessage());
        }
        return respuesta;
    }

    @DeleteMapping("/admin/reservas/{id}")
    public Map<String, String> eliminarReserva(@PathVariable Long id) {
        Map<String, String> respuesta = new HashMap<>();
        try {
            reservaRepository.deleteById(id);
            respuesta.put("mensaje", "Reserva eliminada exitosamente");
        } catch (Exception e) {
            respuesta.put("error", "Error al eliminar reserva: " + e.getMessage());
        }
        return respuesta;
    }

    // =====================================================
    // ========== PEDIDOS ==========
    // =====================================================

    @PostMapping("/pedidos")
    public Map<String, Object> crearPedido(@RequestBody Map<String, Object> pedidoData) {
        Map<String, Object> respuesta = new HashMap<>();

        try {
            // Crear nuevo pedido
            Pedido pedido = new Pedido();

            // Datos básicos
            pedido.setIdPedido((String) pedidoData.get("idPedido"));
            pedido.setClienteNombre((String) pedidoData.get("clienteNombre"));
            pedido.setClienteEmail((String) pedidoData.get("clienteEmail"));

            // Nuevos campos de envío
            if (pedidoData.containsKey("clienteTelefono")) {
                pedido.setClienteTelefono((String) pedidoData.get("clienteTelefono"));
            }
            if (pedidoData.containsKey("direccionEnvio")) {
                pedido.setDireccionEnvio((String) pedidoData.get("direccionEnvio"));
            }
            if (pedidoData.containsKey("metodoPago")) {
                pedido.setMetodoPago((String) pedidoData.get("metodoPago"));
            }

            // Calcular total
            Object totalObj = pedidoData.get("total");
            if (totalObj instanceof Number) {
                pedido.setTotal(((Number) totalObj).doubleValue());
            } else if (totalObj instanceof String) {
                pedido.setTotal(Double.parseDouble((String) totalObj));
            } else {
                pedido.setTotal(0.0);
            }

            pedido.setProductos((String) pedidoData.get("productos"));
            pedido.setEstado("pendiente");
            pedido.setFechaPedido(LocalDateTime.now());
            pedido.setFechaActualizacion(LocalDateTime.now());

            // Guardar en base de datos
            Pedido pedidoGuardado = pedidoRepository.save(pedido);

            respuesta.put("status", "success");
            respuesta.put("mensaje", "Pedido creado exitosamente");
            respuesta.put("idPedido", pedidoGuardado.getIdPedido());
            respuesta.put("pedido", pedidoGuardado);

            System.out.println("✅ Nuevo pedido creado: " + pedidoGuardado.getIdPedido());
            System.out.println("   Cliente: " + pedidoGuardado.getClienteNombre());
            System.out.println("   Teléfono: " + pedidoGuardado.getClienteTelefono());
            System.out.println("   Dirección: " + pedidoGuardado.getDireccionEnvio());
            System.out.println("   Total: $" + pedidoGuardado.getTotal());

        } catch (Exception e) {
            respuesta.put("status", "error");
            respuesta.put("mensaje", "Error al crear pedido: " + e.getMessage());
            e.printStackTrace();
        }

        return respuesta;
    }

    // =====================================================
    // ========== ADMIN - OBTENER PEDIDOS ==========
    // =====================================================

    @GetMapping("/admin/pedidos")
    public List<Pedido> obtenerTodosLosPedidos() {
        return pedidoRepository.findAll();
    }

    @GetMapping("/admin/pedidos/{idPedido}")
    public Optional<Pedido> obtenerPedidoPorId(@PathVariable String idPedido) {
        return pedidoRepository.findByIdPedido(idPedido);
    }

    @PutMapping("/admin/pedidos/{idPedido}/estado")
    public Map<String, Object> actualizarEstadoPedido(@PathVariable String idPedido, @RequestBody Map<String, String> datos) {
        Map<String, Object> respuesta = new HashMap<>();

        try {
            Optional<Pedido> pedidoOpt = pedidoRepository.findByIdPedido(idPedido);
            if (pedidoOpt.isPresent()) {
                Pedido pedido = pedidoOpt.get();
                pedido.setEstado(datos.get("estado"));
                pedido.setFechaActualizacion(LocalDateTime.now());
                pedidoRepository.save(pedido);

                respuesta.put("status", "success");
                respuesta.put("mensaje", "Estado actualizado a: " + datos.get("estado"));
            } else {
                respuesta.put("status", "error");
                respuesta.put("mensaje", "Pedido no encontrado");
            }
        } catch (Exception e) {
            respuesta.put("status", "error");
            respuesta.put("mensaje", "Error: " + e.getMessage());
        }
        return respuesta;
    }

    // =====================================================
    // ========== ADMIN - ESTADÍSTICAS ==========
    // =====================================================

    @GetMapping("/admin/stats")
    public Map<String, Object> getEstadisticas() {
        Map<String, Object> stats = new HashMap<>();

        long totalUsuarios = usuarioRepository.count();
        long totalProductos = platoRepository.count();
        long totalPedidos = pedidoRepository.count();
        long totalReservas = reservaRepository.count();

        double ventasTotales = pedidoRepository.findAll().stream()
                .mapToDouble(Pedido::getTotal)
                .sum();

        stats.put("totalUsuarios", totalUsuarios);
        stats.put("totalProductos", totalProductos);
        stats.put("totalPedidos", totalPedidos);
        stats.put("totalReservas", totalReservas);
        stats.put("ventasTotales", ventasTotales);

        return stats;
    }
}
