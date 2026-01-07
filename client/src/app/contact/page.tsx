import { Mail, Phone, Instagram, MapPin } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="max-w-7xl mx-auto px-4 py-12">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-serif font-bold text-floral-dark mb-4">Get in Touch</h1>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    We'd love to hear from you. Whether it's a question about a product, a custom order inquiry, or just to say hello.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Contact Info */}
                <div className="bg-floral-cream/50 p-8 rounded-lg">
                    <h2 className="text-2xl font-serif font-bold text-floral-dark mb-6">Contact Information</h2>
                    <div className="space-y-6">
                        <div className="flex items-start">
                            <div className="bg-white p-3 rounded-full shadow-sm mr-4">
                                <Phone className="text-floral-sage" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800">WhatsApp / Phone</h3>
                                <p className="text-gray-600">+91 98765 43210</p>
                                <p className="text-xs text-gray-500">Mon-Sat, 10am - 7pm</p>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className="bg-white p-3 rounded-full shadow-sm mr-4">
                                <Mail className="text-floral-sage" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800">Email</h3>
                                <p className="text-gray-600">contact@suruchiblossoms.com</p>
                            </div>
                        </div>

                        <div className="flex items-start">
                            <div className="bg-white p-3 rounded-full shadow-sm mr-4">
                                <Instagram className="text-floral-pink" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800">Instagram</h3>
                                <p className="text-gray-600">@Suruchi_Blossoms</p>
                            </div>
                        </div>

                         <div className="flex items-start">
                            <div className="bg-white p-3 rounded-full shadow-sm mr-4">
                                <MapPin className="text-floral-sage" size={24} />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-800">Location</h3>
                                <p className="text-gray-600">Mumbai, India</p>
                                <p className="text-xs text-gray-500">(Online Store Only)</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
                     <h2 className="text-2xl font-serif font-bold text-floral-dark mb-6">Send us a Message</h2>
                     <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Name</label>
                            <input type="text" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-floral-sage focus:border-floral-sage" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Email</label>
                            <input type="email" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-floral-sage focus:border-floral-sage" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Subject</label>
                            <input type="text" className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-floral-sage focus:border-floral-sage" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Message</label>
                            <textarea rows={4} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-floral-sage focus:border-floral-sage"></textarea>
                        </div>
                        <button type="button" className="w-full bg-floral-dark text-white py-3 rounded-md hover:bg-opacity-90 transition">
                            Send Message
                        </button>
                     </form>
                </div>
            </div>
        </div>
    );
}
