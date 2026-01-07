const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    customerPhone: { type: String, required: true },
    address: { type: String, required: true },
    items: [
        {
            product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
            quantity: { type: Number, required: true },
            size: { type: String },
            color: { type: String },
            price: { type: Number, required: true }
        }
    ],
    totalAmount: { type: Number, required: true },
    paymentId: { type: String },
    orderId: { type: String },
    status: { type: String, default: 'Pending' }, // Pending, Paid, Shipped, Delivered
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
