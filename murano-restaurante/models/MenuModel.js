// models/MenuModel.js
export const MenuModel = {
    items: [
        // ===== PESCADOS =====
        { id: 1, name: "Pescado sudado con coco", desc: "Filete de pescado fresco bañado en leche de coco", price: 40000, category: "pescados", img: "https://images.unsplash.com/photo-1625937746416-4cfee0929ef3?auto=format&fit=crop&q=80&w=300&h=300" },
        { id: 2, name: "Filete de salmón", desc: "A la plancha con guarnición de vegetales", price: 55000, category: "pescados", img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=300&h=300" },
        
        // ===== MARISCOS =====
        { id: 3, name: "Arroz de camarones", desc: "Arroz salteado con camarones y verduras", price: 45000, category: "mariscos", img: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=300&h=300" },
        { id: 4, name: "Langostinos fritos", desc: "Crujientes y acompañados de patacón", price: 50000, category: "mariscos", img: "https://images.unsplash.com/photo-1605084139993-91901418a63d?auto=format&fit=crop&q=80&w=300&h=300" },
        { id: 5, name: "Cazuela de mariscos", desc: "Mezcla de mariscos en salsa cremosa", price: 50000, category: "mariscos", img: "https://images.unsplash.com/photo-1615145263727-46651a8840f4?auto=format&fit=crop&q=80&w=300&h=300" },
        
        // ===== CEVICHES =====
        { id: 6, name: "Ceviche de camarón", desc: "Camarones frescos en limón y especias", price: 30000, category: "ceviches", img: "https://images.unsplash.com/photo-1563193155-38a25fdb00a6?auto=format&fit=crop&q=80&w=300&h=300" },
        { id: 7, name: "Ceviche mixto", desc: "Mezcla de pescado y camarones", price: 35000, category: "ceviches", img: "https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?auto=format&fit=crop&q=80&w=300&h=300" },
        
        // ===== SOPAS =====
        { id: 8, name: "Sopa de pescado", desc: "Caldo espeso con trozos de pescado", price: 25000, category: "sopas", img: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&q=80&w=300&h=300" },
        
        // ===== BEBIDAS =====
        { id: 9, name: "Limonada de coco", desc: "Refrescante limonada con toque de coco", price: 12000, category: "bebidas", img: "https://images.unsplash.com/photo-1621263764928-0c2f2bf4a4e0?auto=format&fit=crop&q=80&w=300&h=300" },
        { id: 10, name: "Jugo de maracuyá", desc: "Jugo natural de maracuyá con hielo", price: 10000, category: "bebidas", img: "https://images.unsplash.com/photo-1595981267035-7b04ca84a82d?auto=format&fit=crop&q=80&w=300&h=300" },
        { id: 11, name: "Cerveza artesanal", desc: "Cerveza rubia de la casa", price: 15000, category: "bebidas", img: "https://images.unsplash.com/photo-1567690187548-f0c0391e45bf?auto=format&fit=crop&q=80&w=300&h=300" },
        
        // ===== POSTRES =====
        { id: 12, name: "Tres leches de coco", desc: "Esponjoso pastel bañado en tres leches", price: 18000, category: "postres", img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=300&h=300" },
        { id: 13, name: "Flan de caramelo", desc: "Suave flan con salsa de caramelo", price: 15000, category: "postres", img: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=300&h=300" }
    ],

    getAll() { return this.items; },
    getById(id) { return this.items.find(item => item.id === id); },
    getByCategory(category) {
        if (category === 'all') return this.items;
        return this.items.filter(item => item.category === category);
    }
};