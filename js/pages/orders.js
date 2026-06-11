// Import mongoose
const mongoose = require("mongoose");

// Create order schema
const orderSchema = new mongoose.Schema({
    // Order ID (unique number)
    id: {
        type: Number,
        required: true,
        unique: true
    },

    // Which customer placed this order
    userId: {
        type: Number,
        required: true
        // Links to User model
    },

    // Array of products they bought
    products: {
        type: [
            {
                productId: {
                    type: Number,
                    required: true  // Which artwork
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: 1          // At least 1 piece
                },
                price: {
                    type: Number,
                    required: true  // Price at time of purchase
                }
            }
        ],
        required: true,
        validate: {
            validator: function (v) {
                return v.length > 0;  // Must have at least 1 product
            },
            message: "Order must have at least one product"
        }
    },

    // Total amount paid
    totalPrice: {
        type: Number,
        required: true,
        min: 0
    },

    // Order status
    status: {
        type: String,
        enum: ["pending", "shipped", "delivered", "cancelled"],
        default: "pending"
    },

    // Shipping address (copy from user at time of order)
    shippingAddress: {
        type: String,
        required: true
    },

    // When order was placed
    createdAt: {
        type: Date,
        default: Date.now
    },

    // When order was delivered
    deliveredAt: {
        type: Date,
        default: null
    }
});

// Export Order model
module.exports = mongoose.model("Order", orderSchema);