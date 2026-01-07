'use client';
import { useState } from 'react';
import { MessageCircle, Upload } from 'lucide-react';

export default function CustomOrderPage() {
    const [formData, setFormData] = useState({
        productType: '',
        colorPreference: '',
        size: '',
        notes: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleWhatsAppRedirect = (e: React.FormEvent) => {
        e.preventDefault();
        const message = `Hi Suruchi_Blossoms, I'm interested in a Custom Order:%0A%0A` +
            `Type: ${formData.productType}%0A` +
            `Color: ${formData.colorPreference}%0A` +
            `Size: ${formData.size}%0A` +
            `Notes: ${formData.notes}`;

        window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
    };

    return (
        <div className="max-w-3xl mx-auto px-4 py-12">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-serif font-bold text-floral-dark mb-4">Custom Orders</h1>
                <p className="text-gray-600 max-w-xl mx-auto">
                    Have a specific design in mind? We'd love to bring your vision to life. Fill out the details below and we'll discuss it on WhatsApp.
                </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-md">
                <form onSubmit={handleWhatsAppRedirect} className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Product Type</label>
                        <select
                            name="productType"
                            value={formData.productType}
                            onChange={handleChange}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-floral-sage focus:border-floral-sage bg-white"
                            required
                        >
                            <option value="">Select a type...</option>
                            <option value="Beanie">Beanie / Cap</option>
                            <option value="Shawl">Shawl / Stole</option>
                            <option value="Bag">Bag</option>
                            <option value="Baby Wear">Baby Wear</option>
                            <option value="Amigurumi">Amigurumi (Toy)</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Color Preference</label>
                            <input
                                type="text"
                                name="colorPreference"
                                value={formData.colorPreference}
                                onChange={handleChange}
                                placeholder="e.g. Sage Green, Pastel Pink"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-floral-sage focus:border-floral-sage"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Size</label>
                            <input
                                type="text"
                                name="size"
                                value={formData.size}
                                onChange={handleChange}
                                placeholder="e.g. Adult Medium, 6-12 Months"
                                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-floral-sage focus:border-floral-sage"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Reference Image (Optional)</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                                <div className="flex text-sm text-gray-600">
                                    <p className="pl-1">You can share reference images directly on WhatsApp after clicking the button below.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Additional Notes</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            rows={4}
                            className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-floral-sage focus:border-floral-sage"
                            placeholder="Any specific patterns, yarn types, or deadline?"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="w-full flex justify-center items-center bg-green-500 text-white py-4 rounded-md text-lg font-medium hover:bg-green-600 transition shadow-lg"
                    >
                        <MessageCircle className="mr-2" /> Discuss & Confirm on WhatsApp
                    </button>
                </form>
            </div>
        </div>
    );
}
