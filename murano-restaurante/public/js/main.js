// public/js/main.js
async function loadComponent(id, url) {
    const container = document.getElementById(id);
    if (!container) return;
    try {
        const response = await fetch(url);
        const html = await response.text();
        container.innerHTML = html;
        // Después de cargar el header, marcar el enlace activo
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

document.addEventListener('DOMContentLoaded', () => {
    // Cargar componentes
    loadComponent('headerContainer', 'components/header.html');
    loadComponent('footerContainer', 'components/footer.html');
    
    // Cargar carrito solo en página de menú
    if (document.getElementById('cartSidebarContainer')) {
        loadComponent('cartSidebarContainer', 'components/cart-sidebar.html');
    }

    // Inicializar menú si estamos en menu.html
    if (document.getElementById('menuContainer')) {
        // Nota: Asegúrate de importar initMenuPage si la usas aquí
        // initMenuPage(); 
    }
});