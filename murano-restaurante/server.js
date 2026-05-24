// server.js (Versión completa con PUT)
const express = require('express');
const path = require('path');
const fs = require('fs');
const session = require('express-session');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Configuración de sesión
app.use(session({
    secret: 'murano-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

// ===================== UTILIDADES =====================
function readJSON(file) {
    try {
        const data = fs.readFileSync(path.join(__dirname, 'data', file), 'utf8');
        return JSON.parse(data);
    } catch (err) {
        return [];
    }
}

function writeJSON(file, data) {
    fs.writeFileSync(path.join(__dirname, 'data', file), JSON.stringify(data, null, 2));
}

// ===================== RUTAS DE AUTENTICACIÓN =====================

// Registro de usuario
app.post('/api/register', (req, res) => {
    const { name, email, password, role } = req.body;
    const users = readJSON('users.json');
    
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ error: 'El correo ya está registrado' });
    }
    
    const newUser = {
        id: Date.now(),
        name,
        email,
        password, // En producción usar bcrypt
        role: role || 'cliente',
        created_at: new Date().toISOString()
    };
    
    users.push(newUser);
    writeJSON('users.json', users);
    
    res.status(201).json({ message: 'Usuario registrado exitosamente', user: newUser });
});

// Login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const users = readJSON('users.json');
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        return res.status(401).json({ error: 'Credenciales incorrectas' });
    }
    
    req.session.user = user;
    res.json({ 
        message: 'Login exitoso', 
        user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
});

// Verificar sesión
app.get('/api/session', (req, res) => {
    if (req.session.user) {
        res.json({ user: req.session.user });
    } else {
        res.status(401).json({ error: 'No hay sesión activa' });
    }
});

// Logout
app.post('/api/logout', (req, res) => {
    req.session.destroy();
    res.json({ message: 'Sesión cerrada' });
});

// ===================== RUTAS DE ADMINISTRACIÓN =====================

// Obtener todos los productos
app.get('/api/products', (req, res) => {
    const products = readJSON('products.json');
    res.json(products);
});

// Agregar producto (solo admin)
app.post('/api/products', (req, res) => {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.status(403).json({ error: 'Acceso denegado' });
    }
    
    const products = readJSON('products.json');
    const newProduct = {
        id: Date.now(),
        ...req.body,
        created_at: new Date().toISOString()
    };
    products.push(newProduct);
    writeJSON('products.json', products);
    res.status(201).json(newProduct);
});

// ACTUALIZAR PRODUCTO (PUT) - NUEVO
app.put('/api/products/:id', (req, res) => {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.status(403).json({ error: 'Acceso denegado' });
    }
    
    let products = readJSON('products.json');
    const index = products.findIndex(p => p.id === parseInt(req.params.id));
    
    if (index === -1) {
        return res.status(404).json({ error: 'Producto no encontrado' });
    }
    
    const { name, price, category, stock } = req.body;
    if (name) products[index].name = name;
    if (price) products[index].price = price;
    if (category) products[index].category = category;
    if (stock !== undefined) products[index].stock = stock;
    products[index].updated_at = new Date().toISOString();
    
    writeJSON('products.json', products);
    res.json({ message: 'Producto actualizado', product: products[index] });
});

// Eliminar producto (solo admin)
app.delete('/api/products/:id', (req, res) => {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.status(403).json({ error: 'Acceso denegado' });
    }
    
    let products = readJSON('products.json');
    products = products.filter(p => p.id !== parseInt(req.params.id));
    writeJSON('products.json', products);
    res.json({ message: 'Producto eliminado' });
});

// Obtener todos los pedidos
app.get('/api/orders', (req, res) => {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.status(403).json({ error: 'Acceso denegado' });
    }
    const orders = readJSON('orders.json');
    res.json(orders);
});

// Registrar pedido (cliente)
app.post('/api/orders', (req, res) => {
    const orders = readJSON('orders.json');
    const newOrder = {
        id: Date.now(),
        user_id: req.session.user ? req.session.user.id : null,
        items: req.body.items,
        total: req.body.total,
        status: 'pendiente',
        created_at: new Date().toISOString()
    };
    orders.push(newOrder);
    writeJSON('orders.json', orders);
    res.status(201).json(newOrder);
});

// Obtener todos los usuarios (solo admin)
app.get('/api/users', (req, res) => {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.status(403).json({ error: 'Acceso denegado' });
    }
    const users = readJSON('users.json');
    res.json(users);
});

// ===================== RUTAS DE VISTAS =====================

// Login
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'login.html'));
});

// Registro
app.get('/register', (req, res) => {
    res.sendFile(path.join(__dirname, 'views', 'register.html'));
});

// Panel de administración
app.get('/admin', (req, res) => {
    if (!req.session.user || req.session.user.role !== 'admin') {
        return res.redirect('/login');
    }
    res.sendFile(path.join(__dirname, 'views', 'admin.html'));
});

// Página principal (Tu frontend original)
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log(` Servidor corriendo en http://localhost:${PORT}`);
    console.log(` Login: http://localhost:${PORT}/login`);
    console.log(` Admin: http://localhost:${PORT}/admin`);
});