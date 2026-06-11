export class Order {
    constructor(id, user, cartItems, total) {
        this.id = id;
        this.user = user;
        this.items = cartItems;
        this.total = total;
        this.date = new Date();
        this.status = "pending";  // pending, shipped, delivered
    }
    
    getOrderInfo() { }
    updateStatus(newStatus) { }
}