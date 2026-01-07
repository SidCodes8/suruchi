'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LayoutDashboard, Package, Tag, ShoppingCart, LogOut } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function AdminSidebar() {
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('adminUser');
        router.push('/admin/login');
    };

    if (!mounted) return null;

    return (
        <aside className="w-64 bg-floral-dark text-white min-h-screen flex flex-col">
            <div className="p-6 text-2xl font-serif font-bold text-center border-b border-gray-700">
                Suruchi Admin
            </div>
            <nav className="flex-1 p-4 space-y-2">
                <Link href="/admin/dashboard" className="flex items-center space-x-3 p-3 rounded-md hover:bg-gray-700 transition">
                    <LayoutDashboard size={20} />
                    <span>Dashboard</span>
                </Link>
                <Link href="/admin/products" className="flex items-center space-x-3 p-3 rounded-md hover:bg-gray-700 transition">
                    <Package size={20} />
                    <span>Products</span>
                </Link>
                <Link href="/admin/categories" className="flex items-center space-x-3 p-3 rounded-md hover:bg-gray-700 transition">
                    <Tag size={20} />
                    <span>Categories</span>
                </Link>
                <Link href="/admin/orders" className="flex items-center space-x-3 p-3 rounded-md hover:bg-gray-700 transition">
                    <ShoppingCart size={20} />
                    <span>Orders</span>
                </Link>
            </nav>
            <div className="p-4 border-t border-gray-700">
                <button
                    onClick={handleLogout}
                    className="flex items-center space-x-3 p-3 w-full rounded-md hover:bg-red-600 transition text-left"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
}
