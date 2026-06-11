// ═══════════════════════════════════════════════════════════════════
// PRODUCT CLASS — Represents an art piece
// ═══════════════════════════════════════════════════════════════════

export class Product {
  // Constructor: runs when you create a new Product
  constructor(id, title, artist, price, image, category) {
    this.id = id;           // Unique identifier
    this.title = title;     // Art piece name
    this.artist = artist;   // Artist name
    this.price = price;     // Price in currency
    this.image = image;     // Image URL
    this.category = category; // Type: painting, sculpture, print, etc.
    this.inStock = true;    // Available for purchase
  }

  // METHOD 1: Get product info as an object
  getInfo() {
    return {
      id: this.id,
      title: this.title,
      artist: this.artist,
      price: this.price,
      category: this.category
    };
  }

  // METHOD 2: Check if product is available
  isAvailable() {
    return this.inStock;
  }

  // METHOD 3: Apply discount
  getDiscountedPrice(discountPercent) {
    const discount = this.price * (discountPercent / 100);
    return this.price - discount;
  }

  // METHOD 4: Format price for display
  formatPrice() {
    return `$${this.price.toFixed(2)}`;
  }
}