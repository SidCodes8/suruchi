'use client';
import { useCart } from '@/lib/cartContext';
import { getImageUrl } from '@/lib/utils';
import Link from 'next/link';
import { Trash, MessageCircle } from 'lucide-react';

export default function CartPage() {
    const { cart, removeFromCart, cartTotal } = useCart();

    if (cart.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center">
                <h2 className="text-2xl font-serif text-gray-700 mb-4">Your cart is empty</h2>
                <Link href="/products" className="bg-floral-sage text-white px-6 py-3 rounded-full hover:bg-opacity-90 transition">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-3xl font-serif font-bold text-floral-dark mb-8">Shopping Cart</h1>
            <div className="lg:grid lg:grid-cols-12 lg:gap-x-12 lg:items-start">
                <section className="lg:col-span-7">
                    <ul className="border-t border-b border-gray-200 divide-y divide-gray-200">
                        {cart.map((item, idx) => (
                            <li key={`${item.product._id}-${idx}`} className="flex py-6">
                                <div className="flex-shrink-0">
                                    <img
                                        src={getImageUrl(item.product.image)}
                                        alt={item.product.name}
                                        className="w-24 h-24 rounded-md object-center object-cover sm:w-32 sm:h-32"
                                    />
                                </div>

                                <div className="ml-4 flex-1 flex flex-col justify-between sm:ml-6">
                                    <div className="relative pr-9 sm:grid sm:grid-cols-2 sm:gap-x-6 sm:pr-0">
                                        <div>
                                            <div className="flex justify-between">
                                                <h3 className="text-sm">
                                                    <Link href={`/products/${item.product._id}`} className="font-medium text-gray-700 hover:text-gray-800">
                                                        {item.product.name}
                                                    </Link>
                                                </h3>
                                            </div>
                                            <div className="mt-1 flex text-sm">
                                                <p className="text-gray-500">{item.color} {item.size ? `| ${item.size}` : ''}</p>
                                            </div>
                                            <p className="mt-1 text-sm font-medium text-gray-900">₹{item.product.price}</p>
                                        </div>

                                        <div className="mt-4 sm:mt-0 sm:pr-9">
                                            <label className="sr-only">Quantity</label>
                                            <p className="text-sm text-gray-500">Qty: {item.quantity}</p>

                                            <div className="absolute top-0 right-0">
                                                <button
                                                    onClick={() => removeFromCart(item.product._id)}
                                                    className="-m-2 p-2 inline-flex text-gray-400 hover:text-gray-500"
                                                >
                                                    <span className="sr-only">Remove</span>
                                                    <Trash size={20} />
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>

                {/* Order Summary */}
                <section className="lg:col-span-5 mt-16 lg:mt-0 bg-gray-50 rounded-lg px-4 py-6 sm:p-6 lg:p-8">
                    <h2 className="text-lg font-medium text-gray-900">Order summary</h2>
                    <div className="mt-6 space-y-4">
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-gray-600">Subtotal</p>
                            <p className="text-sm font-medium text-gray-900">₹{cartTotal}</p>
                        </div>
                        <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                            <p className="text-base font-medium text-gray-900">Order total</p>
                            <p className="text-base font-medium text-gray-900">₹{cartTotal}</p>
                        </div>
                    </div>

                    <div className="mt-6">
                        <Link
                            href="/checkout"
                            className="w-full bg-floral-sage border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-50 focus:ring-floral-sage flex justify-center"
                        >
                            Proceed to Checkout
                        </Link>
                    </div>
                     <div className="mt-4">
                        <a
                            href={`https://wa.me/919876543210?text=Hi, I want to discuss my cart order worth ₹${cartTotal}`}
                             target="_blank" rel="noopener noreferrer"
                            className="w-full bg-green-500 border border-transparent rounded-md shadow-sm py-3 px-4 text-base font-medium text-white hover:bg-opacity-90 flex items-center justify-center"
                        >
                            <MessageCircle className="mr-2"/> Discuss on WhatsApp
                        </a>
                    </div>
                </section>
            </div>
        </div>
    );
}
