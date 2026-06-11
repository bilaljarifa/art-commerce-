// ═══════════════════════════════════════════════════════════════════
// API.JS — Calls Backend API from Frontend
// ═══════════════════════════════════════════════════════════════════

const API_BASE_URL = "http://localhost:5000/api";

// ═══════════════════════════════════════════════════════════════════
// PRODUCTS
// ═══════════════════════════════════════════════════════════════════

// Get all products
export async function getProducts() {
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        const data = await response.json();

        if (data.success) {
            console.log("✅ Products fetched:", data.data);
            return data.data;  // Return array of products
        } else {
            console.log("❌ Error:", data.message);
            return [];
        }
    } catch (error) {
        console.log("❌ Network error:", error);
        return [];
    }
}

// Get one product by ID
export async function getProduct(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        const data = await response.json();

        if (data.success) {
            console.log("✅ Product fetched:", data.data);
            return data.data;
        } else {
            console.log("❌ Error:", data.message);
            return null;
        }
    } catch (error) {
        console.log("❌ Network error:", error);
        return null;
    }
}

// Create new product
export async function createProduct(product) {
    try {
        const response = await fetch(`${API_BASE_URL}/products`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        const data = await response.json();

        if (data.success) {
            console.log("✅ Product created:", data.data);
            return data.data;
        } else {
            console.log("❌ Error:", data.message);
            return null;
        }
    } catch (error) {
        console.log("❌ Network error:", error);
        return null;
    }
}

// Update product
export async function updateProduct(id, product) {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(product)
        });

        const data = await response.json();

        if (data.success) {
            console.log("✅ Product updated:", data.data);
            return data.data;
        } else {
            console.log("❌ Error:", data.message);
            return null;
        }
    } catch (error) {
        console.log("❌ Network error:", error);
        return null;
    }
}

// Delete product
export async function deleteProduct(id) {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (data.success) {
            console.log("✅ Product deleted");
            return true;
        } else {
            console.log("❌ Error:", data.message);
            return false;
        }
    } catch (error) {
        console.log("❌ Network error:", error);
        return false;
    }
}