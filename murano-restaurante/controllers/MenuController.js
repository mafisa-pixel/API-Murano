// controllers/MenuController.js
import { MenuModel } from '../models/MenuModel.js';

export function initMenuPage() {
    const container = document.getElementById('menuContainer');
    const filterBtns = document.querySelectorAll('.filter-btn');

    function renderItems(category = 'all') {
        const items = MenuModel.getByCategory(category);
        if (!container) return;

        if (items.length === 0) {
            container.innerHTML = '<p class="text-muted text-center w-100 py-4">No hay platos en esta categoría</p>';
            return;
        }

        container.innerHTML = items.map(item => `
            <div class="col-md-6">
                <div class="menu-card">
                    <img src="${item.img}" class="menu-img" alt="${item.name}" loading="lazy">
                    <div class="pt-3 px-1">
                        <h6 class="fw-bold mb-1">${item.name}</h6>
                        <small class="text-muted d-block" style="font-size:0.8rem; min-height: 40px;">${item.desc}</small>
                        <div class="d-flex justify-content-between align-items-center mt-2">
                            <span class="price-tag">$${item.price.toLocaleString()}</span>
                            <button class="btn-add" onclick="addToCart(${item.id})">
                                <i class="fa-solid fa-plus"></i>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
    }

    if (filterBtns) {
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                renderItems(this.dataset.filter);
            });
        });
    }

    renderItems('all');
}