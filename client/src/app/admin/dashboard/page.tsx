'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function AdminDashboard() {
    const [stats, setStats] = useState({ products: 0, orders: 0, categories: 0 });

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const [productsRes, ordersRes, categoriesRes] = await Promise.all([
                    api.get('/api/products'),
                    api.get('/api/orders'),
                    api.get('/api/categories'),
                ]);
                setStats({
                    products: productsRes.data.length,
                    orders: ordersRes.data.length,
                    categories: categoriesRes.data.length,
                });
            } catch (error) {
                console.error(error);
            }
        };
        fetchStats();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-serif text-floral-dark mb-8">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-floral-sage">
                    <h3 className="text-xl font-semibold text-gray-700">Total Products</h3>
                    <p className="text-4xl font-bold text-floral-dark mt-2">{stats.products}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-floral-pink">
                    <h3 className="text-xl font-semibold text-gray-700">Total Orders</h3>
                    <p className="text-4xl font-bold text-floral-dark mt-2">{stats.orders}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-400">
                    <h3 className="text-xl font-semibold text-gray-700">Total Categories</h3>
                    <p className="text-4xl font-bold text-floral-dark mt-2">{stats.categories}</p>
                </div>
            </div>
        </div>
    );
}
