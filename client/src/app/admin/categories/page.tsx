'use client';
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { getImageUrl } from '@/lib/utils';
import toast from 'react-hot-toast';
import { Plus, Trash, X } from 'lucide-react';

export default function CategoriesPage() {
    const [categories, setCategories] = useState<any[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [image, setImage] = useState<File | null>(null);

    const fetchCategories = async () => {
        try {
            const { data } = await api.get('/api/categories');
            setCategories(data);
        } catch (error) {
            toast.error('Failed to load categories');
        }
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this category?')) {
            try {
                await api.delete(`/api/categories/${id}`);
                toast.success('Category deleted');
                fetchCategories();
            } catch (error) {
                toast.error('Failed to delete category');
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', name);
        formData.append('description', description);
        if (image) {
            formData.append('image', image);
        }

        try {
            await api.post('/api/categories', formData);
            toast.success('Category created');
            setIsModalOpen(false);
            setName('');
            setDescription('');
            setImage(null);
            fetchCategories();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Failed to create category');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-serif text-floral-dark">Categories</h1>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center bg-floral-sage text-white px-4 py-2 rounded-md hover:bg-opacity-90"
                >
                    <Plus size={20} className="mr-2" /> Add Category
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {categories.map((category) => (
                    <div key={category._id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                         {category.image && (
                            <img src={getImageUrl(category.image)} alt={category.name} className="h-48 w-full object-cover" />
                        )}
                        <div className="p-4 flex-1">
                            <h3 className="text-xl font-bold text-gray-800">{category.name}</h3>
                            <p className="text-gray-600 mt-2">{category.description}</p>
                        </div>
                        <div className="p-4 bg-gray-50 border-t flex justify-end">
                            <button onClick={() => handleDelete(category._id)} className="text-red-600 hover:text-red-900 flex items-center">
                                <Trash size={18} className="mr-1" /> Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-md w-full p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-serif">Add New Category</h2>
                            <button onClick={() => setIsModalOpen(false)}><X size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Name</label>
                                <input required type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full border p-2 rounded" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea value={description} onChange={e => setDescription(e.target.value)} className="mt-1 block w-full border p-2 rounded" rows={3}></textarea>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Image</label>
                                <input type="file" onChange={e => setImage(e.target.files ? e.target.files[0] : null)} className="mt-1 block w-full border p-2 rounded" />
                            </div>
                            <button type="submit" className="w-full bg-floral-sage text-white py-2 rounded hover:bg-opacity-90">
                                Create Category
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
