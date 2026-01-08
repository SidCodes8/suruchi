'use client';
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { getImageUrl } from '@/lib/utils';
import Link from 'next/link';
import { MessageCircle } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

export default function ProductsPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const searchParams = useSearchParams();
    const categoryFilter = searchParams.get('category');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const [productsRes, categoriesRes] = await Promise.all([
                    api.get('/api/products' + (categoryFilter ? `?category=${encodeURIComponent(categoryFilter)}` : '')),
                    api.get('/api/categories')
                ]);

                // If filter is by name but API expects ID, we might need adjustments.
                // For now, assuming backend handles flexible queries or we filter locally.
                // The backend implementation currently expects category ID in query.
                // Let's optimize: if we have category name from URL, find ID then query.

                let filteredProducts = productsRes.data;
                if (categoryFilter) {
                     // If the backend search didn't work by name (it expects ID), filter locally
                     filteredProducts = filteredProducts.filter((p: any) => p.category?.name === categoryFilter || p.category === categoryFilter);
                }

                setProducts(filteredProducts);
                setCategories(categoriesRes.data);
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [categoryFilter]);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-serif font-bold text-floral-dark mb-8 text-center">
                {categoryFilter ? `${categoryFilter} Collection` : 'All Collections'}
            </h1>

            {/* Category Filters */}
            <div className="flex flex-wrap justify-center gap-4 mb-12">
                <Link
                    href="/products"
                    className={`px-4 py-2 rounded-full border transition ${!categoryFilter ? 'bg-floral-sage text-white' : 'border-floral-sage text-floral-sage hover:bg-floral-sage hover:text-white'}`}
                >
                    All
                </Link>
                {categories.map((cat) => (
                    <Link
                        key={cat._id}
                        href={`/products?category=${cat.name}`}
                        className={`px-4 py-2 rounded-full border transition ${categoryFilter === cat.name ? 'bg-floral-sage text-white' : 'border-floral-sage text-floral-sage hover:bg-floral-sage hover:text-white'}`}
                    >
                        {cat.name}
                    </Link>
                ))}
            </div>

            {/* Product Grid */}
            {loading ? (
                <div className="text-center py-20">Loading beautiful things...</div>
            ) : products.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div key={product._id} className="group bg-white rounded-lg shadow-sm hover:shadow-md transition border border-gray-100 flex flex-col overflow-hidden">
                            <Link href={`/products/${product._id}`} className="relative h-64 overflow-hidden bg-gray-100">
                                <img
                                    src={getImageUrl(product.image)}
                                    alt={product.name}
                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                                />
                                {!product.inStock && (
                                    <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">Out of Stock</div>
                                )}
                            </Link>
                            <div className="p-4 flex-1 flex flex-col">
                                <Link href={`/products/${product._id}`}>
                                    <h3 className="text-lg font-bold text-gray-800 mb-1 hover:text-floral-sage transition">{product.name}</h3>
                                </Link>
                                <p className="text-sm text-gray-500 mb-2">{product.category?.name}</p>
                                <div className="mt-auto flex justify-between items-center">
                                    <span className="text-lg font-bold text-floral-sage">₹{product.price}</span>
                                    <a
                                        href={`https://wa.me/919876543210?text=Hi%20Suruchi_Blossoms,%20I%20am%20interested%20in%20${encodeURIComponent(product.name)}%20priced%20at%20₹${product.price}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-green-600 hover:text-green-700 p-2 rounded-full hover:bg-green-50 transition"
                                        title="Order on WhatsApp"
                                    >
                                        <MessageCircle size={24} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 text-gray-500">No products found in this category.</div>
            )}
        </div>
    );
}
