// Import mongoose
const mongoose = require("mongoose");

// Create user schema
const userSchema = new mongoose.Schema({
    // User ID (unique number)
    id: {
        type: Number,
        required: true,
        unique: true
    },

    // Customer full name
    name: {
        type: String,
        required: true,
        minlength: 2,        // At least 2 characters
        maxlength: 50        // Max 50 characters
    },

    // Customer email
    email: {
        type: String,
        required: true,
        unique: true,        // Only one account per email
        match: /.+\@.+\..+/  // Must be valid email format
    },

    // Phone number
    phone: {
        type: String,
        required: false      // Optional (not required)
    },

    // Shipping address
    address: {
        type: String,
        required: true
    },

    // Array of favorite artwork IDs
    favorites: {
        type: [Number],      // Array of numbers
        default: []          // Starts empty
    },

    // When customer joined
    createdAt: {
        type: Date,
        default: Date.now
    }
});

// Export the User model
module.exports = mongoose.model("User", userSchema);