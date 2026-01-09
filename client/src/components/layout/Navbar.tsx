'use client';
import Link from 'next/link';
import { ShoppingBag, Menu, X, Instagram } from 'lucide-react';
import { useState } from 'react';
import { useCart } from '@/lib/cartContext';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { cart } = useCart();

    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-40 border-b border-floral-sage/20">
            <a
                href="#main-content"
                className="absolute -top-96 left-0 z-[100] bg-floral-dark text-white p-3 transition-all focus:top-0"
            >
                Skip to content
            </a>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link href="/" className="flex-shrink-0 flex items-center">
                           <span className="font-serif text-2xl font-bold text-floral-dark">Suruchi_Blossoms</span>
                        </Link>
                    </div>
                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-700 hover:text-floral-sage transition font-medium">Home</Link>
                        <Link href="/products" className="text-gray-700 hover:text-floral-sage transition font-medium">Shop</Link>
                        <Link href="/custom-order" className="text-gray-700 hover:text-floral-sage transition font-medium">Custom Order</Link>
                        <Link href="/testimonials" className="text-gray-700 hover:text-floral-sage transition font-medium">Testimonials</Link>
                        <Link href="/contact" className="text-gray-700 hover:text-floral-sage transition font-medium">Contact</Link>

                        <Link href="/cart" aria-label="Shopping Cart" className="relative text-gray-700 hover:text-floral-sage transition">
                            <ShoppingBag size={24} />
                            {cart.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-floral-sage text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {cart.length}
                                </span>
                            )}
                        </Link>
                    </div>
                    <div className="flex items-center md:hidden space-x-4">
                         <Link href="/cart" aria-label="Shopping Cart" className="relative text-gray-700 hover:text-floral-sage transition">
                            <ShoppingBag size={24} />
                             {cart.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-floral-sage text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                                    {cart.length}
                                </span>
                            )}
                        </Link>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-700 hover:text-floral-sage"
                            aria-label="Toggle mobile menu"
                            aria-expanded={isOpen}
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-gray-100">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <Link href="/" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-floral-sage hover:bg-floral-cream rounded-md" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link href="/products" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-floral-sage hover:bg-floral-cream rounded-md" onClick={() => setIsOpen(false)}>Shop</Link>
                        <Link href="/custom-order" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-floral-sage hover:bg-floral-cream rounded-md" onClick={() => setIsOpen(false)}>Custom Order</Link>
                        <Link href="/testimonials" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-floral-sage hover:bg-floral-cream rounded-md" onClick={() => setIsOpen(false)}>Testimonials</Link>
                        <Link href="/contact" className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-floral-sage hover:bg-floral-cream rounded-md" onClick={() => setIsOpen(false)}>Contact</Link>
                    </div>
                </div>
            )}
        </nav>
    );
}
