package com.murano.repository;

import com.murano.model.Pedido;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface PedidoRepository extends JpaRepository<Pedido, Long> {
    Optional<Pedido> findByIdPedido(String idPedido);
    List<Pedido> findByEstado(String estado);
    List<Pedido> findByClienteEmailOrderByFechaPedidoDesc(String email);
}
