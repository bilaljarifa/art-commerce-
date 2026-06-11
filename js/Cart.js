/**
 * ════════════════════════════════════════════════════════════════════
 * ORDER CLASS
 * ════════════════════════════════════════════════════════════════════
 * 
 * Manages order creation and tracking
 * Handles order status and delivery information
 */

class Order {
    // Order statuses
    static STATUSES = {
        PENDING: 'pending',
        CONFIRMED: 'confirmed',
        SHIPPED: 'shipped',
        DELIVERED: 'delivered',
        CANCELLED: 'cancelled',
        RETURNED: 'returned'
    };

    constructor(orderId, userId, cartItems, total, shippingAddress = null) {
        this.orderId = orderId;
        this.userId = userId;
        this.items = [...cartItems]; // Copy items
        this.total = total;
        this.status = Order.STATUSES.PENDING;
        this.shippingAddress = shippingAddress;
        this.createdAt = new Date();
        this.confirmedAt = null;
        this.shippedAt = null;
        this.deliveredAt = null;
        this.cancelledAt = null;
        this.trackingNumber = null;
        this.notes = [];
    }

    /**
     * Get order details
     * @returns {object}
     */
    getDetails() {
        return {
            orderId: this.orderId,
            userId: this.userId,
            items: this.items,
            total: this.total,
            status: this.status,
            createdAt: this.createdAt,
            confirmedAt: this.confirmedAt,
            shippedAt: this.shippedAt,
            deliveredAt: this.deliveredAt,
            shippingAddress: this.shippingAddress,
            trackingNumber: this.trackingNumber,
            notes: this.notes
        };
    }

    /**
     * Confirm order
     * @returns {boolean} Success
     */
    confirm() {
        if (this.status === Order.STATUSES.PENDING) {
            this.status = Order.STATUSES.CONFIRMED;
            this.confirmedAt = new Date();
            this.addNote('Order confirmed');
            return true;
        }
        return false;
    }

    /**
     * Ship order
     * @param {string} trackingNumber - Tracking number
     * @returns {boolean} Success
     */
    ship(trackingNumber) {
        if (this.status === Order.STATUSES.CONFIRMED) {
            this.status = Order.STATUSES.SHIPPED;
            this.shippedAt = new Date();
            this.trackingNumber = trackingNumber;
            this.addNote(`Order shipped with tracking: ${trackingNumber}`);
            return true;
        }
        return false;
    }

    /**
     * Mark order as delivered
     * @returns {boolean} Success
     */
    deliver() {
        if (this.status === Order.STATUSES.SHIPPED) {
            this.status = Order.STATUSES.DELIVERED;
            this.deliveredAt = new Date();
            this.addNote('Order delivered');
            return true;
        }
        return false;
    }

    /**
     * Cancel order
     * @returns {boolean} Success
     */
    cancel() {
        if ([Order.STATUSES.PENDING, Order.STATUSES.CONFIRMED].includes(this.status)) {
            this.status = Order.STATUSES.CANCELLED;
            this.cancelledAt = new Date();
            this.addNote('Order cancelled');
            return true;
        }
        return false;
    }

    /**
     * Return order
     * @returns {boolean} Success
     */
    return() {
        if (this.status === Order.STATUSES.DELIVERED) {
            this.status = Order.STATUSES.RETURNED;
            this.addNote('Order returned');
            return true;
        }
        return false;
    }

    /**
     * Update order status
     * @param {string} newStatus - New status
     * @returns {boolean} Success
     */
    updateStatus(newStatus) {
        if (!Object.values(Order.STATUSES).includes(newStatus)) {
            return false;
        }

        this.status = newStatus;

        if (newStatus === Order.STATUSES.CONFIRMED) {
            this.confirm();
        } else if (newStatus === Order.STATUSES.DELIVERED) {
            this.deliveredAt = new Date();
        }

        return true;
    }

    /**
     * Get current status
     * @returns {string}
     */
    getStatus() {
        return this.status;
    }

    /**
     * Check if order is completed
     * @returns {boolean}
     */
    isCompleted() {
        return this.status === Order.STATUSES.DELIVERED;
    }

    /**
     * Check if order is cancelled
     * @returns {boolean}
     */
    isCancelled() {
        return this.status === Order.STATUSES.CANCELLED;
    }

    /**
     * Check if order is returnable
     * @returns {boolean}
     */
    isReturnable() {
        return this.status === Order.STATUSES.DELIVERED;
    }

    /**
     * Get order item count
     * @returns {number}
     */
    getItemCount() {
        return this.items.reduce((sum, item) => sum + item.quantity, 0);
    }

    /**
     * Get order items
     * @returns {Array}
     */
    getItems() {
        return [...this.items];
    }

    /**
     * Add internal note
     * @param {string} note - Note text
     * @returns {Order} For chaining
     */
    addNote(note) {
        this.notes.push({
            text: note,
            timestamp: new Date()
        });
        return this;
    }

    /**
     * Get order notes
     * @returns {Array}
     */
    getNotes() {
        return [...this.notes];
    }

    /**
     * Get days since order
     * @returns {number}
     */
    getDaysSince() {
        const now = new Date();
        const diff = now - this.createdAt;
        return Math.floor(diff / (1000 * 60 * 60 * 24));
    }

    /**
     * Get estimated delivery date
     * @param {number} daysToDeliver - Days until delivery (default: 5)
     * @returns {Date|null}
     */
    getEstimatedDeliveryDate(daysToDeliver = 5) {
        if (this.status === Order.STATUSES.DELIVERED) {
            return this.deliveredAt;
        }

        if (this.shippedAt) {
            const estimated = new Date(this.shippedAt);
            estimated.setDate(estimated.getDate() + daysToDeliver);
            return estimated;
        }

        return null;
    }

    /**
     * Generate invoice
     * @returns {string} Invoice text
     */
    generateInvoice() {
        let invoice = `
INVOICE
═══════════════════════════════════════════
Order ID: ${this.orderId}
Date: ${this.createdAt.toLocaleDateString()}
Status: ${this.status.toUpperCase()}

ITEMS:
───────────────────────────────────────────
`;

        this.items.forEach(item => {
            invoice += `${item.title}
  Qty: ${item.quantity} × $${item.price.toFixed(2)} = $${(item.quantity * item.price).toFixed(2)}
`;
        });

        invoice += `───────────────────────────────────────────
TOTAL: $${this.total.toFixed(2)}
═══════════════════════════════════════════`;

        return invoice;
    }

    /**
     * Convert order to JSON
     * @returns {object}
     */
    toJSON() {
        return {
            orderId: this.orderId,
            userId: this.userId,
            items: this.items,
            total: this.total,
            status: this.status,
            createdAt: this.createdAt,
            trackingNumber: this.trackingNumber,
            itemCount: this.getItemCount()
        };
    }
}