import Link from 'next/link';
import { Instagram, Mail, Phone } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="bg-floral-dark text-white pt-12 pb-6">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                    <div>
                        <h3 className="font-serif text-2xl font-bold mb-4">Suruchi_Blossoms</h3>
                        <p className="text-gray-300 mb-4">
                            Handmade luxury crochet crafted with love & precision. Every stitch tells a story — your story.
                        </p>
                        <div className="flex space-x-4">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-floral-pink transition"><Instagram size={24} /></a>
                            <a href="mailto:contact@suruchiblossoms.com" className="hover:text-floral-pink transition"><Mail size={24} /></a>
                        </div>
                    </div>
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-4">Quick Links</h4>
                        <ul className="space-y-2">
                            <li><Link href="/products" className="text-gray-300 hover:text-white transition">Shop All</Link></li>
                            <li><Link href="/custom-order" className="text-gray-300 hover:text-white transition">Custom Orders</Link></li>
                            <li><Link href="/testimonials" className="text-gray-300 hover:text-white transition">Testimonials</Link></li>
                            <li><Link href="/contact" className="text-gray-300 hover:text-white transition">Contact Us</Link></li>
                             <li><Link href="/admin/login" className="text-gray-500 hover:text-gray-400 text-sm transition">Admin</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-serif text-lg font-bold mb-4">Contact Info</h4>
                         <p className="text-gray-300 flex items-center mb-2"><Mail size={16} className="mr-2"/> contact@suruchiblossoms.com</p>
                         <p className="text-gray-300 flex items-center"><Phone size={16} className="mr-2"/> +91 98765 43210</p>
                    </div>
                </div>
                <div className="border-t border-gray-700 pt-6 text-center text-gray-400 text-sm">
                    &copy; {new Date().getFullYear()} Suruchi_Blossoms. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
