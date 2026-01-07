'use client';
import Link from 'next/link';
import { CheckCircle } from 'lucide-react';

export default function OrderSuccessPage() {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
            <CheckCircle className="text-green-500 w-24 h-24 mb-6" />
            <h1 className="text-4xl font-serif font-bold text-floral-dark mb-4">Order Placed Successfully!</h1>
            <p className="text-lg text-gray-600 max-w-lg mb-8">
                Thank you for shopping with Suruchi_Blossoms. Your handmade luxury is being prepared with love. We have sent a confirmation email to you.
            </p>
            <div className="flex gap-4">
                <Link href="/" className="bg-floral-sage text-white px-8 py-3 rounded-full font-medium hover:bg-opacity-90 transition">
                    Back to Home
                </Link>
                <Link href="/products" className="bg-transparent border-2 border-floral-sage text-floral-sage px-8 py-3 rounded-full font-medium hover:bg-floral-sage hover:text-white transition">
                    Continue Shopping
                </Link>
            </div>
        </div>
    );
}
