// public/js/cart.js
import { CartModel } from '../../models/CartModel.js';

// ===================== FUNCIONES DEL CARRITO =====================

// Actualizar badge del header
export function updateCartBadge() {
    const count = CartModel.getItemCount();
    const badge = document.getElementById('cartBadgeHeader');
    if (badge) {
        if (count > 0) {
            badge.textContent = count;
            badge.style.display = 'inline-block';
        } else {
            badge.style.display = 'none';
        }
    }
}

// Renderizar sidebar del carrito
export function renderCartSidebar() {
    const container = document.getElementById('cartItems');
    const totalSpan = document.getElementById('cartTotal');
    const countSpan = document.getElementById('cartCount');
    const checkoutBtn = document.getElementById('checkoutBtn');

    if (!container) return;

    const cart = CartModel.getCart();
    const count = CartModel.getItemCount();
    const total = CartModel.getTotal();

    // Actualizar contadores
    if (countSpan) countSpan.textContent = count + ' items';
    if (totalSpan) totalSpan.textContent = '$' + total.toLocaleString();
    if (checkoutBtn) {
        checkoutBtn.disabled = cart.length === 0;
        checkoutBtn.style.opacity = cart.length === 0 ? '0.6' : '1';
    }
    updateCartBadge();

    // Renderizar items
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="text-center py-4">
                <i class="fa-solid fa-cart-shopping text-muted fs-3 mb-2"></i>
                <p class="text-muted small mb-0">El carrito está vacío</p>
            </div>
        `;
        return;
    }

    let html = '';
    cart.forEach(item => {
        html += `
            <div class="cart-item-row d-flex justify-content-between align-items-center border-bottom pb-2 mb-2">
                <div>
                    <small class="fw-bold d-block">${item.name}</small>
                    <small class="text-muted">$${item.price.toLocaleString()}</small>
                </div>
                <div class="d-flex align-items-center gap-2">
                    <button class="btn btn-sm btn-outline-secondary rounded-circle" onclick="window.changeQty(${item.id}, -1)" style="width:28px; height:28px;">−</button>
                    <span class="fw-bold">${item.quantity}</span>
                    <button class="btn btn-sm btn-outline-secondary rounded-circle" onclick="window.changeQty(${item.id}, 1)" style="width:28px; height:28px;">+</button>
                    <button class="btn btn-sm btn-danger rounded-circle" onclick="window.removeFromCart(${item.id})" style="width:28px; height:28px;">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

// ===================== ACCIONES GLOBALES =====================

// Agregar al carrito
window.addToCart = function(id) {
    CartModel.addItem(id);
    renderCartSidebar();
    const btn = document.querySelector(`button[onclick="addToCart(${id})"]`);
    if (btn) {
        btn.innerHTML = '<i class="fa-solid fa-check"></i>';
        btn.style.background = '#4CAF50';
        setTimeout(() => {
            btn.innerHTML = '<i class="fa-solid fa-plus"></i>';
            btn.style.background = '#D32F2F';
        }, 1000);
    }
};

// Cambiar cantidad
window.changeQty = function(id, delta) {
    CartModel.updateQuantity(id, delta);
    renderCartSidebar();
};

// Eliminar del carrito
window.removeFromCart = function(id) {
    CartModel.removeItem(id);
    renderCartSidebar();
};

// ===================== MODAL DE CONFIRMACIÓN =====================

// Mostrar el modal con resumen
window.mostrarResumenPedido = function() {
    const cart = CartModel.getCart();
    if (cart.length === 0) {
        alert("Tu carrito está vacío. Agrega algunos platos.");
        return;
    }
    
    // Generar resumen
    const summaryContainer = document.getElementById('orderSummary');
    const totalSpan = document.getElementById('modalTotal');
    const total = CartModel.getTotal();
    
    let html = '';
    cart.forEach(item => {
        html += `
            <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                <div>
                    <span class="fw-bold">${item.name}</span>
                    <small class="d-block text-muted">x${item.quantity}</small>
                </div>
                <span class="fw-bold text-dark">$${(item.price * item.quantity).toLocaleString()}</span>
            </div>
        `;
    });
    
    summaryContainer.innerHTML = html;
    totalSpan.textContent = '$' + total.toLocaleString();
    
    // Abrir modal
    const modal = new bootstrap.Modal(document.getElementById('confirmOrderModal'));
    modal.show();
};

// Confirmar pedido (botón del modal)
document.addEventListener('DOMContentLoaded', function() {
    const confirmBtn = document.getElementById('confirmOrderBtn');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', function() {
            // Cerrar modal
            const modalEl = document.getElementById('confirmOrderModal');
            const modal = bootstrap.Modal.getInstance(modalEl);
            modal.hide();
            
            // Procesar pedido
            const total = CartModel.getTotal();
            alert(`🎉 ¡Pedido confirmado!\n\nTotal pagado: $${total.toLocaleString()}\n\n¡Gracias por elegir Murano!`);
            
            // Limpiar carrito
            localStorage.removeItem('murano_cart');
            renderCartSidebar();
        });
    }
});

// Inicializar al cargar
document.addEventListener('DOMContentLoaded', () => {
    renderCartSidebar();
});