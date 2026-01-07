'use client';
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import toast from 'react-hot-toast';

export default function AdminLogin() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const router = useRouter();

    useEffect(() => {
        const user = localStorage.getItem('adminUser');
        if (user) {
            router.push('/admin/dashboard');
        }
    }, [router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            const { data } = await api.post('/api/admin/login', { email, password });
            localStorage.setItem('adminUser', JSON.stringify(data));
            toast.success('Login Successful');
            router.push('/admin/dashboard');
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Login Failed');
        }
    };

    return (
        <div className="flex h-screen items-center justify-center bg-floral-cream">
            <div className="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
                <h2 className="text-2xl font-serif text-floral-dark mb-6 text-center">Admin Login</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-floral-sage focus:ring-floral-sage p-2 border"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-floral-sage focus:ring-floral-sage p-2 border"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-floral-sage text-white py-2 px-4 rounded-md hover:bg-opacity-90 transition"
                    >
                        Sign In
                    </button>
                </form>
            </div>
        </div>
    );
}
