const API_URL = 'http://localhost:8080/api';

// ========== REGISTRO ==========
async function registrarUsuario() {
    const nombre = document.getElementById('nombre')?.value;
    const email = document.getElementById('email')?.value;
    const password = document.getElementById('password')?.value;
    
    if (!nombre || !email || !password) {
        alert('⚠️ Completa todos los campos');
        return;
    }
    
    console.log("Registrando:", {nombre, email, password});
    
    try {
        const response = await fetch(`${API_URL}/registro`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nombre, email, password })
        });
        
        const data = await response.json();
        console.log("Respuesta:", data);
        
        if (data.status === 'success') {
            alert('✅ ' + data.mensaje);
            window.location.href = 'login.html';
        } else {
            alert('❌ Error: ' + (data.mensaje || data.error));
        }
    } catch (error) {
        console.error("Error:", error);
        alert('❌ Error de conexión con el servidor');
    }
}

// ========== LOGIN ==========
async function loginUsuario() {
    const email = document.getElementById('loginEmail')?.value;
    const password = document.getElementById('loginPassword')?.value;
    
    if (!email || !password) {
        alert('⚠️ Completa todos los campos');
        return;
    }
    
    console.log("Iniciando sesión:", {email, password});
    
    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        
        const data = await response.json();
        console.log("Respuesta login:", data);
        
        if (data.success) {
            localStorage.setItem('usuario', JSON.stringify({
                nombre: data.usuario,
                email: email,
                rol: data.rol
            }));
            alert('✅ ' + data.mensaje);
            
            if (data.rol === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'index.html';
            }
        } else {
            alert('❌ ' + data.mensaje);
        }
    } catch (error) {
        console.error("Error:", error);
        alert('❌ Error de conexión con el servidor');
    }
}

// ========== CERRAR SESIÓN ==========
function cerrarSesion() {
    localStorage.removeItem('usuario');
    window.location.href = 'login.html';
}

// ========== VERIFICAR SESIÓN ==========
function verificarSesion() {
    const usuario = localStorage.getItem('usuario');
    const loginLink = document.getElementById('loginLink');
    const registerLink = document.getElementById('registerLink');
    const logoutBtn = document.getElementById('logoutBtn');
    
    if (usuario) {
        if (loginLink) loginLink.style.display = 'none';
        if (registerLink) registerLink.style.display = 'none';
        if (logoutBtn) logoutBtn.style.display = 'block';
    } else {
        if (loginLink) loginLink.style.display = 'block';
        if (registerLink) registerLink.style.display = 'block';
        if (logoutBtn) logoutBtn.style.display = 'none';
    }
}

// Cargar verificación al iniciar
document.addEventListener('DOMContentLoaded', () => {
    verificarSesion();
    console.log('✅ Frontend conectado a: ' + API_URL);
});