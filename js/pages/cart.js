// ═══════════════════════════════════════════════════════════════════
// CART CLASS — Shopping cart management
// ═══════════════════════════════════════════════════════════════════

export class Cart {
    // Constructor: initialize empty cart
    constructor() {
        this.items = [];  // Array to store cart items
    }

    // METHOD 1: Add product to cart
    addItem(product, quantity = 1) {
        // Check if product already in cart
        const existingItem = this.items.find(item => item.product.id === product.id);

        if (existingItem) {
            // If exists, increase quantity
            existingItem.quantity += quantity;
            console.log(`✅ Updated ${product.title} quantity to ${existingItem.quantity}`);
        } else {
            // If new, add to cart
            this.items.push({
                product: product,
                quantity: quantity
            });
            console.log(`✅ Added ${product.title} to cart`);
        }
    }

    // METHOD 2: Remove product from cart
    removeItem(productId) {
        const initialLength = this.items.length;

        this.items = this.items.filter(item => item.product.id !== productId);

        if (this.items.length < initialLength) {
            console.log(`✅ Removed product ${productId} from cart`);
        } else {
            console.log(`❌ Product not found in cart`);
        }
    }

    // METHOD 3: Update quantity of an item
    updateQuantity(productId, newQuantity) {
        if (newQuantity <= 0) {
            this.removeItem(productId);
            return;
        }

        const item = this.items.find(item => item.product.id === productId);
        if (item) {
            item.quantity = newQuantity;
            console.log(`✅ Updated quantity to ${newQuantity}`);
        } else {
            console.log(`❌ Product not found`);
        }
    }

    // METHOD 4: Get number of items in cart
    getItemCount() {
        return this.items.reduce((total, item) => total + item.quantity, 0);
    }

    // METHOD 5: Calculate subtotal (before tax)
    getSubtotal() {
        return this.items.reduce((total, item) => {
            return total + (item.product.price * item.quantity);
        }, 0);
    }

    // METHOD 6: Calculate tax (10%)
    getTax(taxPercent = 10) {
        return this.getSubtotal() * (taxPercent / 100);
    }

    // METHOD 7: Calculate total (subtotal + tax)
    getTotal(taxPercent = 10) {
        return this.getSubtotal() + this.getTax(taxPercent);
    }

    // METHOD 8: Get all cart items
    getItems() {
        return this.items;
    }

    // METHOD 9: Clear entire cart
    clear() {
        const count = this.getItemCount();
        this.items = [];
        console.log(`✅ Cleared cart (${count} items removed)`);
    }

    // METHOD 10: Check if cart is empty
    isEmpty() {
        return this.items.length === 0;
    }

    // METHOD 11: Get cart summary (for display)
    getSummary() {
        return {
            itemCount: this.getItemCount(),
            subtotal: this.getSubtotal(),
            tax: this.getTax(),
            total: this.getTotal(),
            items: this.items
        };
    }
}