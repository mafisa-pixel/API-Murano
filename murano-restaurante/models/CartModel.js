// models/CartModel.js
import { MenuModel } from './MenuModel.js';

export const CartModel = {
    STORAGE_KEY: 'murano_cart',

    getCart() {
        const data = localStorage.getItem(this.STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    },

    _saveCart(cart) {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(cart));
    },

    addItem(productId) {
        const cart = this.getCart();
        const existing = cart.find(item => item.id === productId);
        if (existing) {
            existing.quantity += 1;
        } else {
            const product = MenuModel.getById(productId);
            if (product) {
                cart.push({ ...product, quantity: 1 });
            }
        }
        this._saveCart(cart);
        return cart;
    },

    removeItem(productId) {
        let cart = this.getCart();
        cart = cart.filter(item => item.id !== productId);
        this._saveCart(cart);
        return cart;
    },

    updateQuantity(productId, delta) {
        const cart = this.getCart();
        const item = cart.find(item => item.id === productId);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                return this.removeItem(productId);
            }
            this._saveCart(cart);
        }
        return cart;
    },

    getTotal() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    getItemCount() {
        const cart = this.getCart();
        return cart.reduce((count, item) => count + item.quantity, 0);
    }
};