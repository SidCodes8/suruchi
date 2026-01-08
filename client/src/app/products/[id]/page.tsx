'use client';
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { getImageUrl } from '@/lib/utils';
import { useCart } from '@/lib/cartContext';
import { ShoppingBag, MessageCircle, Truck, Info } from 'lucide-react';
import toast from 'react-hot-toast';

export default function ProductDetailsPage({ params }: { params: { id: string } }) {
    const [product, setProduct] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState('');
    const [selectedColor, setSelectedColor] = useState('');
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await api.get(`/api/products/${params.id}`);
                setProduct(data);
                if (data.sizes?.length > 0) setSelectedSize(data.sizes[0]);
                if (data.colors?.length > 0) setSelectedColor(data.colors[0]);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchProduct();
    }, [params.id]);

    const handleAddToCart = () => {
        if (!product) return;
        addToCart({
            product,
            quantity: 1,
            size: selectedSize,
            color: selectedColor
        });
    };

    if (loading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    if (!product) return <div className="min-h-screen flex items-center justify-center">Product not found</div>;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Image Section */}
                <div className="rounded-lg overflow-hidden bg-gray-100 shadow-lg">
                    <img
                        src={getImageUrl(product.image)}
                        alt={product.name}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Details Section */}
                <div>
                    <h1 className="text-4xl font-serif font-bold text-floral-dark mb-4">{product.name}</h1>
                    <p className="text-2xl font-bold text-floral-sage mb-6">₹{product.price}</p>

                    <p className="text-gray-600 mb-8 leading-relaxed">{product.description}</p>

                    {/* Options */}
                    <div className="space-y-6 mb-8">
                        {product.sizes && product.sizes.length > 0 && (
                            <div>
                                <h3 className="text-sm font-medium text-gray-900 mb-2">Size</h3>
                                <div className="flex gap-2">
                                    {product.sizes.map((size: string) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`px-4 py-2 rounded border ${selectedSize === size ? 'border-floral-sage bg-floral-sage text-white' : 'border-gray-300 text-gray-700 hover:border-floral-sage'}`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {product.colors && product.colors.length > 0 && (
                            <div>
                                <h3 className="text-sm font-medium text-gray-900 mb-2">Color</h3>
                                <div className="flex gap-2">
                                    {product.colors.map((color: string) => (
                                        <button
                                            key={color}
                                            onClick={() => setSelectedColor(color)}
                                            className={`px-4 py-2 rounded border ${selectedColor === color ? 'border-floral-sage bg-floral-sage text-white' : 'border-gray-300 text-gray-700 hover:border-floral-sage'}`}
                                        >
                                            {color}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-8">
                        <button
                            onClick={handleAddToCart}
                            disabled={!product.inStock}
                            className="flex-1 bg-floral-dark text-white py-3 px-6 rounded-md hover:bg-opacity-90 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            <ShoppingBag className="mr-2" /> {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                        <a
                            href={`https://wa.me/919876543210?text=Hi%20Suruchi_Blossoms,%20I%20want%20to%20customize%20${encodeURIComponent(product.name)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 border-2 border-green-500 text-green-600 py-3 px-6 rounded-md hover:bg-green-50 flex items-center justify-center font-medium"
                        >
                            <MessageCircle className="mr-2" /> Customize on WhatsApp
                        </a>
                    </div>

                    {/* Additional Info */}
                    <div className="border-t pt-6 space-y-4 text-sm text-gray-600">
                        {product.yarnDetails && (
                            <div className="flex items-start">
                                <Info size={18} className="mr-2 mt-0.5" />
                                <span><strong>Material:</strong> {product.yarnDetails}</span>
                            </div>
                        )}
                        {product.washCare && (
                            <div className="flex items-start">
                                <Info size={18} className="mr-2 mt-0.5" />
                                <span><strong>Care:</strong> {product.washCare}</span>
                            </div>
                        )}
                        {product.deliveryTime && (
                            <div className="flex items-start">
                                <Truck size={18} className="mr-2 mt-0.5" />
                                <span><strong>Delivery:</strong> {product.deliveryTime}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
