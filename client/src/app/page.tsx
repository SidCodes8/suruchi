'use client';
import Link from 'next/link';
import { ArrowRight, Star, Heart, Clock, Truck, ShieldCheck } from 'lucide-react';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { getImageUrl } from '@/lib/utils';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        // Fetch products, we'll just slice the first 4 for now as "Best Sellers"
        const { data } = await api.get('/api/products');
        setFeaturedProducts(data.slice(0, 4));
      } catch (error) {
        console.error("Error fetching products", error);
      }
    };
    fetchFeatured();
  }, []);

  return (
    <main>
      {/* Hero Section */}
      <section className="relative bg-floral-cream py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/flowers.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-floral-dark mb-6">
            Suruchi_Blossoms
          </h1>
          <p className="text-xl md:text-2xl text-gray-700 mb-10 max-w-2xl mx-auto font-light">
            “Handmade Luxury Crochet Crafted with Love & Precision”
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/products" className="bg-floral-sage text-white px-8 py-3 rounded-full text-lg font-medium hover:bg-opacity-90 transition shadow-md">
              Shop Now
            </Link>
            <Link href="/custom-order" className="bg-transparent border-2 border-floral-sage text-floral-sage px-8 py-3 rounded-full text-lg font-medium hover:bg-floral-sage hover:text-white transition">
              Custom Order
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-floral-dark mb-12">
            Our Collections
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Beanies & Caps', 'Shawls & Stoles', 'Baby Wear', 'Amigurumi', 'Bags'].map((cat, idx) => (
              <Link href={`/products?category=${cat}`} key={idx} className="group relative overflow-hidden rounded-lg shadow-md aspect-square bg-gray-100 flex items-center justify-center">
                 {/* Placeholder for Category Image - In real app, these would be dynamic */}
                 <div className="absolute inset-0 bg-floral-sage opacity-20 group-hover:opacity-30 transition"></div>
                 <span className="relative z-10 text-xl font-serif font-bold text-floral-dark group-hover:scale-110 transition">{cat}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-floral-cream/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-floral-dark mb-12">
            Why Choose Suruchi_Blossoms
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4"><Heart className="text-floral-pink w-8 h-8"/></div>
              <h3 className="text-lg font-bold mb-2">Handmade with Love</h3>
              <p className="text-gray-600">Every stitch is crafted by hand.</p>
            </div>
             <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4"><ShieldCheck className="text-floral-sage w-8 h-8"/></div>
              <h3 className="text-lg font-bold mb-2">Premium Quality</h3>
              <p className="text-gray-600">Only the finest yarns used.</p>
            </div>
             <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4"><Star className="text-yellow-400 w-8 h-8"/></div>
              <h3 className="text-lg font-bold mb-2">Custom Designs</h3>
              <p className="text-gray-600">Tailored to your preferences.</p>
            </div>
             <div className="flex flex-col items-center">
              <div className="bg-white p-4 rounded-full shadow-sm mb-4"><Truck className="text-blue-400 w-8 h-8"/></div>
              <h3 className="text-lg font-bold mb-2">Fast Delivery</h3>
              <p className="text-gray-600">On-time shipping worldwide.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl md:text-4xl font-serif font-bold text-center text-floral-dark mb-12">
            Best Sellers
          </h2>
          {featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              {featuredProducts.map((product) => (
                <div key={product._id} className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-100 group">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={getImageUrl(product.image)}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">{product.name}</h3>
                    <p className="text-floral-sage font-bold">₹{product.price}</p>
                    <Link href={`/products/${product._id}`} className="mt-4 block w-full text-center border border-floral-sage text-floral-sage py-2 rounded hover:bg-floral-sage hover:text-white transition">
                      View Details
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500">Products loading...</p>
          )}
        </div>
      </section>

      {/* Instagram Feed Placeholder */}
      <section className="py-16 bg-floral-cream/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-floral-dark mb-8">Follow Us @Suruchi_Blossoms</h2>
          <div className="bg-gray-200 h-64 rounded-lg flex items-center justify-center">
             <p className="text-gray-500">Instagram Feed Widget (SociableKit) will appear here</p>
             {/* Integration note: Script would be added here or in layout */}
          </div>
        </div>
      </section>
    </main>
  )
}
