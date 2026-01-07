'use client';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppButton() {
    return (
        <a
            href="https://wa.me/919876543210?text=Hi%20Suruchi_Blossoms,%20I%20have%20an%20inquiry."
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 bg-green-500 text-white p-3 rounded-full shadow-lg hover:bg-green-600 transition z-50 animate-bounce"
            aria-label="Chat on WhatsApp"
        >
            <MessageCircle size={32} fill="white" />
        </a>
    );
}
