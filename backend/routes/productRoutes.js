// Import Express
const express = require("express");
const router = express.Router();

// Import Product model (database)
const Product = require("../models/Product");

// ═══════════════════════════════════════════════════════════════════
// ROUTE 1: GET ALL PRODUCTS
// ═══════════════════════════════════════════════════════════════════

router.get("/", async (req, res) => {
    try {
        // Get all products from database
        const products = await Product.find();

        // Send to frontend
        res.json({
            success: true,
            count: products.length,
            data: products
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching products",
            error: error.message
        });
    }
});

// ═══════════════════════════════════════════════════════════════════
// ROUTE 2: GET ONE PRODUCT BY ID
// ═══════════════════════════════════════════════════════════════════

router.get("/:id", async (req, res) => {
    try {
        // Get product ID from URL
        const productId = req.params.id;

        // Find product in database
        const product = await Product.findOne({ id: productId });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.json({
            success: true,
            data: product
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching product",
            error: error.message
        });
    }
});

// ═══════════════════════════════════════════════════════════════════
// ROUTE 3: CREATE NEW PRODUCT
// ═══════════════════════════════════════════════════════════════════

router.post("/", async (req, res) => {
    try {
        // Get data from frontend (req.body)
        const { id, title, artist, price, image, category } = req.body;

        // Validate data
        if (!id || !title || !artist || !price || !image || !category) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        // Check if product already exists
        const exists = await Product.findOne({ id: id });
        if (exists) {
            return res.status(400).json({
                success: false,
                message: "Product with this ID already exists"
            });
        }

        // Create new product
        const newProduct = new Product({
            id,
            title,
            artist,
            price,
            image,
            category
        });

        // Save to database
        await newProduct.save();

        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: newProduct
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error creating product",
            error: error.message
        });
    }
});

// ═══════════════════════════════════════════════════════════════════
// ROUTE 4: UPDATE PRODUCT
// ═══════════════════════════════════════════════════════════════════

router.put("/:id", async (req, res) => {
    try {
        const productId = req.params.id;
        const { title, artist, price, image, category, inStock } = req.body;

        // Find and update product
        const updatedProduct = await Product.findOneAndUpdate(
            { id: productId },
            { title, artist, price, image, category, inStock },
            { new: true }  // Return updated product
        );

        if (!updatedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.json({
            success: true,
            message: "Product updated successfully",
            data: updatedProduct
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error updating product",
            error: error.message
        });
    }
});

// ═══════════════════════════════════════════════════════════════════
// ROUTE 5: DELETE PRODUCT
// ═══════════════════════════════════════════════════════════════════

router.delete("/:id", async (req, res) => {
    try {
        const productId = req.params.id;

        // Find and delete product
        const deletedProduct = await Product.findOneAndDelete({ id: productId });

        if (!deletedProduct) {
            return res.status(404).json({
                success: false,
                message: "Product not found"
            });
        }

        res.json({
            success: true,
            message: "Product deleted successfully",
            data: deletedProduct
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error deleting product",
            error: error.message
        });
    }
});

// Export routes
module.exports = router;