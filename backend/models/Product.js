// Import mongoose (database library)
const mongoose = require("mongoose");

// Create schema (blueprint for products)
const productSchema = new mongoose.Schema({
    // Product ID (unique number)
    id: {
        type: Number,
        required: true,  // MUST provide this
        unique: true     // Can't have 2 products with same ID
    },
    
    // Artwork title
    title: {
        type: String,
        required: true   // MUST provide this
    },
    
    // Artist name
    artist: {
        type: String,
        required: true
    },
    
    // Price in dollars
    price: {
        type: Number,
        required: true,
        min: 0          // Can't be negative price
    },
    
    // Image URL
    image: {
        type: String,
        required: true
    },
    
    // Type of art (painting, sculpture, print)
    category: {
        type: String,
        required: true,
        enum: ["painting", "sculpture", "print", "photo"]  // Only these allowed
    },
    
    // Is it available?
    inStock: {
        type: Boolean,
        default: true   // Starts as true (available)
    },
    
    // When was it added to store?
    createdAt: {
        type: Date,
        default: Date.now  // Automatically set to NOW
    }
});

// Export the model so other files can use it
module.exports = mongoose.model("Product", productSchema);