package com.olamstore.service;

import com.olamstore.dto.PedidoRequest;
import com.olamstore.model.Pedido;
import com.olamstore.model.Producto;
import com.olamstore.repository.PedidoRepository;
import com.olamstore.repository.ProductoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class PedidoService {

    private final PedidoRepository pedidos;
    private final ProductoRepository productos;

    public PedidoService(PedidoRepository pedidos, ProductoRepository productos) {
        this.pedidos = pedidos;
        this.productos = productos;
    }

    /** Lógica de negocio: valida stock, calcula el total y descuenta inventario. */
    @Transactional
    public Pedido crear(PedidoRequest req) {
        Producto p = productos.findById(req.productoId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado"));

        if (req.cantidad() > p.getStock()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "Stock insuficiente. Disponible: " + p.getStock());
        }

        p.setStock(p.getStock() - req.cantidad());
        productos.save(p);

        Pedido pedido = new Pedido();
        pedido.setCliente(req.cliente());
        pedido.setTelefono(req.telefono());
        pedido.setDireccion(req.direccion());
        pedido.setProductoId(p.getId());
        pedido.setProductoNombre(p.getNombre());
        pedido.setCantidad(req.cantidad());
        pedido.setTotal(p.getPrecio() * req.cantidad());
        return pedidos.save(pedido);
    }
}
