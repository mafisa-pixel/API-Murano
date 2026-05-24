// public/js/main.js

// Cargar componentes HTML
async function loadComponent(id, url) {
    const container = document.getElementById(id);
    if (!container) return;
    try {
        const response = await fetch(url);
        const html = await response.text();
        container.innerHTML = html;
        if (id === 'headerContainer') {
            setActiveLink();
        }
    } catch (error) {
        console.error('Error cargando componente:', url, error);
    }
}

function setActiveLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('#menuNav .nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Inicialización global
document.addEventListener('DOMContentLoaded', () => {
    loadComponent('headerContainer', 'components/header.html');
    loadComponent('footerContainer', 'components/footer.html');
    if (document.getElementById('cartSidebarContainer')) {
        loadComponent('cartSidebarContainer', 'components/cart-sidebar.html');
    }
});