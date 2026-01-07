'use client';
import { useState } from 'react';
import { useCart } from '@/lib/cartContext';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import toast from 'react-hot-toast';

declare global {
    interface Window {
        Razorpay: any;
    }
}

export default function CheckoutPage() {
    const { cart, cartTotal, clearCart } = useCart();
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        customerName: '',
        customerEmail: '',
        customerPhone: '',
        address: '',
    });

    if (cart.length === 0) {
        if (typeof window !== 'undefined') router.push('/products');
        return null;
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const loadRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handleCheckout = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const res = await loadRazorpay();
        if (!res) {
            toast.error('Razorpay SDK failed to load. Are you online?');
            setLoading(false);
            return;
        }

        try {
            // 1. Create Order on Server
            const orderItems = cart.map(item => ({
                product: item.product._id,
                quantity: item.quantity,
                size: item.size,
                color: item.color,
                price: item.product.price
            }));

            const { data: orderData } = await api.post('/api/orders', {
                items: orderItems,
                totalAmount: cartTotal
            });

            // 2. Initialize Razorpay
            const options = {
                key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'test_key', // Replace with real key in env
                amount: orderData.amount,
                currency: orderData.currency,
                name: 'Suruchi Blossoms',
                description: 'Handmade Crochet Order',
                order_id: orderData.razorpayOrderId,
                handler: async function (response: any) {
                    try {
                        const verifyData = {
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_order_id: response.razorpay_order_id,
                            razorpay_signature: response.razorpay_signature,
                            orderData: {
                                ...formData,
                                items: orderItems,
                                totalAmount: cartTotal
                            }
                        };

                        await api.post('/api/orders/verify', verifyData);
                        toast.success('Payment Successful! Order Placed.');
                        clearCart();
                        router.push('/order-success');
                    } catch (err) {
                         toast.error('Payment Verification Failed');
                    }
                },
                prefill: {
                    name: formData.customerName,
                    email: formData.customerEmail,
                    contact: formData.customerPhone,
                },
                theme: {
                    color: '#8A9A5B',
                },
            };

            const paymentObject = new window.Razorpay(options);
            paymentObject.open();

        } catch (error) {
            console.error(error);
            toast.error('Something went wrong during checkout.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <h1 className="text-3xl font-serif font-bold text-floral-dark mb-8 text-center">Checkout</h1>
            <div className="bg-white p-8 rounded-lg shadow-md">
                <form onSubmit={handleCheckout} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Full Name</label>
                            <input
                                required
                                type="text"
                                name="customerName"
                                value={formData.customerName}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-floral-sage focus:border-floral-sage"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Phone Number</label>
                            <input
                                required
                                type="tel"
                                name="customerPhone"
                                value={formData.customerPhone}
                                onChange={handleChange}
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-floral-sage focus:border-floral-sage"
                            />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email Address</label>
                        <input
                            required
                            type="email"
                            name="customerEmail"
                            value={formData.customerEmail}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-floral-sage focus:border-floral-sage"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Shipping Address</label>
                        <textarea
                            required
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            rows={3}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2 focus:ring-floral-sage focus:border-floral-sage"
                        ></textarea>
                    </div>

                    <div className="border-t pt-6 mt-6">
                        <div className="flex justify-between items-center text-xl font-bold text-gray-900 mb-6">
                            <span>Total to Pay:</span>
                            <span>₹{cartTotal}</span>
                        </div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-floral-sage text-white py-4 rounded-md text-lg font-medium hover:bg-opacity-90 disabled:opacity-50 transition"
                        >
                            {loading ? 'Processing...' : 'Pay Now with Razorpay'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
