// Constantes y variables globales
const STORAGE_USERS = 'murano_users';
const STORAGE_LOGS = 'murano_logs';
const STORAGE_CURRENT_USER = 'murano_current_user';
const STORAGE_APP_VERSION = 'murano_app_version';
const APP_VERSION = 'murano_menu_v2';

const adminCredentials = { email: 'admin@murano.com', password: 'admin123', name: 'Administrador Murano', role: 'admin' };

// Elementos del DOM
const loginView = document.getElementById('login-view');
const registerView = document.getElementById('register-view');
const customerView = document.getElementById('customer-view');
const adminView = document.getElementById('admin-view');

const loginMessage = document.getElementById('login-message');
const registerMessage = document.getElementById('register-message');

const loginEmailInput = document.getElementById('login-email');
const loginPasswordInput = document.getElementById('login-password');
const registerNameInput = document.getElementById('register-name');
const registerEmailInput = document.getElementById('register-email');
const registerPasswordInput = document.getElementById('register-password');
const registerConfirmInput = document.getElementById('register-confirm');

const loginClientBtn = document.getElementById('login-client-btn');
const loginAdminBtn = document.getElementById('login-admin-btn');
const showRegisterBtn = document.getElementById('show-register-btn');
const showLoginBtn = document.getElementById('show-login-btn');
const registerBtn = document.getElementById('register-btn');
const headerLogoutBtn = document.getElementById('header-logout-btn');
const adminLogoutBtn = document.getElementById('admin-logout-btn');
const userArea = document.getElementById('user-area');
const userNameDisplay = document.getElementById('user-name-display');

// Variables de estado
let currentUser = null;

// Funciones auxiliares
function getStorage(key) {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
}

function setStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getUsers() {
    return getStorage(STORAGE_USERS) || [];
}

function getLogs() {
    return getStorage(STORAGE_LOGS) || [];
}

function saveUsers(users) {
    setStorage(STORAGE_USERS, users);
}

function saveLogs(logs) {
    setStorage(STORAGE_LOGS, logs);
}

function saveCurrentUser(user) {
    localStorage.setItem(STORAGE_CURRENT_USER, JSON.stringify(user));
}

function removeCurrentUser() {
    localStorage.removeItem(STORAGE_CURRENT_USER);
}

function loadCurrentUser() {
    const raw = localStorage.getItem(STORAGE_CURRENT_USER);
    return raw ? JSON.parse(raw) : null;
}

function showView(view) {
    [loginView, registerView, customerView, adminView].forEach(v => v.classList.add('hidden'));
    view.classList.remove('hidden');
}

function showMessage(container, text, type = 'success') {
    container.textContent = text;
    container.className = `message ${type}`;
    container.style.display = 'block';
    setTimeout(() => { container.style.display = 'none'; }, 4200);
}

function isValidEmail(email) {
    return /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
}

function recordLogin(user) {
    const logs = getLogs();
    logs.unshift({
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        name: user.name,
        email: user.email,
        role: user.role
    });
    saveLogs(logs);
}

// Funciones principales de autenticación
function handleLogin(role) {
    const email = loginEmailInput.value.trim();
    const password = loginPasswordInput.value.trim();
    
    if (!email || !password) {
        showMessage(loginMessage, 'Ingresa correo y contraseña.', 'error');
        return;
    }
    
    if (role === 'admin') {
        if (email !== adminCredentials.email || password !== adminCredentials.password) {
            showMessage(loginMessage, 'Credenciales de administrador incorrectas.', 'error');
            return;
        }
        currentUser = { ...adminCredentials };
        saveCurrentUser(currentUser);
        recordLogin(currentUser);
        openAdmin();
        return;
    }
    
    const users = getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!user) {
        showMessage(loginMessage, 'Usuario no encontrado o contraseña inválida.', 'error');
        return;
    }
    currentUser = user;
    saveCurrentUser(currentUser);
    recordLogin({ ...user, role: 'cliente' });
    openCustomer();
}

function handleRegister() {
    const name = registerNameInput.value.trim();
    const email = registerEmailInput.value.trim();
    const password = registerPasswordInput.value;
    const confirm = registerConfirmInput.value;

    if (!name || !email || !password || !confirm) {
        showMessage(registerMessage, 'Todos los campos son obligatorios.', 'error');
        return;
    }
    if (!isValidEmail(email)) {
        showMessage(registerMessage, 'Ingresa un correo electrónico válido.', 'error');
        return;
    }
    if (password.length < 6) {
        showMessage(registerMessage, 'La contraseña debe tener al menos 6 caracteres.', 'error');
        return;
    }
    if (password !== confirm) {
        showMessage(registerMessage, 'Las contraseñas no coinciden.', 'error');
        return;
    }

    const users = getUsers();
    const duplicate = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (duplicate) {
        showMessage(registerMessage, 'Ya existe una cuenta con ese correo.', 'error');
        return;
    }

    users.push({ id: crypto.randomUUID(), name, email, password, role: 'cliente' });
    saveUsers(users);
    showMessage(loginMessage, 'Registro exitoso. Ahora puedes iniciar sesión.', 'success');
    clearRegisterForm();
    showView(loginView);
}

function clearRegisterForm() {
    registerNameInput.value = '';
    registerEmailInput.value = '';
    registerPasswordInput.value = '';
    registerConfirmInput.value = '';
}

function openCustomer() {
    showView(customerView);
    userArea.classList.remove('hidden');
    userNameDisplay.textContent = currentUser.name;
}

function openAdmin() {
    showView(adminView);
    userArea.classList.remove('hidden');
    userNameDisplay.textContent = currentUser.name;
    // Actualizar datos del admin (esta función está en admin.js)
    if (typeof updateAdminData === 'function') {
        updateAdminData();
    }
}

function logout() {
    currentUser = null;
    removeCurrentUser();
    userArea.classList.add('hidden');
    userNameDisplay.textContent = '';
    showView(loginView);
    loginEmailInput.value = '';
    loginPasswordInput.value = '';
}

// Event listeners
loginClientBtn.addEventListener('click', () => handleLogin('client'));
loginAdminBtn.addEventListener('click', () => handleLogin('admin'));
showRegisterBtn.addEventListener('click', () => showView(registerView));
showLoginBtn.addEventListener('click', () => showView(loginView));
registerBtn.addEventListener('click', handleRegister);
headerLogoutBtn.addEventListener('click', logout);
adminLogoutBtn.addEventListener('click', logout);

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    const storedUser = loadCurrentUser();
    if (storedUser) {
        currentUser = storedUser;
        if (currentUser.role === 'admin') openAdmin();
        else openCustomer();