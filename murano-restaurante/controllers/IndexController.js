// controllers/IndexController.js
import { MenuModel } from '../models/MenuModel.js';
import { CartModel } from '../models/CartModel.js';

export function initIndexPage() {
    // Cargar 3 platos destacados (aleatorios o fijos)
    const featured = MenuModel.getAll().slice(0, 3); // Tomamos los primeros 3
    const container = document.getElementById('menuGrid');

    if (container) {
        container.innerHTML = featured.map(item => `
            <div class="col-md-4">
                <div class="card h-100 border-0 shadow-sm rounded-4">
                    <img src="${item.img}" class="card-img-top rounded-top-4" style="height: 180px; object-fit: cover;">
                    <div class="card-body p-3">
                        <h6 class="fw-bold mb-1">${item.name}</h6>
                        <p class="small text-muted mb-2">${item.desc}</p>
                        <div class="d-flex justify-content-between align-items-center">
                            <span class="fw-bold text-primary">$${item.price.toLocaleString()}</span>
                            <button class="btn btn-sm btn-danger rounded-circle" onclick="addToCart(${item.id})">
                                <i class="fa-solid fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

// Ejecutar al cargar
document.addEventListener('DOMContentLoaded', initIndexPage);