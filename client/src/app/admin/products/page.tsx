'use client';
import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { getImageUrl } from '@/lib/utils';
import toast from 'react-hot-toast';
import { Plus, Trash, Edit, X } from 'lucide-react';

export default function ProductsPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [categories, setCategories] = useState<any[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<any>(null);

    // Form State
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [price, setPrice] = useState('');
    const [category, setCategory] = useState('');
    const [sizes, setSizes] = useState('');
    const [colors, setColors] = useState('');
    const [yarnDetails, setYarnDetails] = useState('');
    const [washCare, setWashCare] = useState('');
    const [deliveryTime, setDeliveryTime] = useState('');
    const [image, setImage] = useState<File | null>(null);

    const fetchProducts = async () => {
        try {
            const { data } = await api.get('/api/products');
            setProducts(data);
        } catch (error) {
            toast.error('Failed to load products');
        }
    };

    const fetchCategories = async () => {
        try {
            const { data } = await api.get('/api/categories');
            setCategories(data);
        } catch (error) {
            toast.error('Failed to load categories');
        }
    };

    useEffect(() => {
        fetchProducts();
        fetchCategories();
    }, []);

    const resetForm = () => {
        setName('');
        setDescription('');
        setPrice('');
        setCategory('');
        setSizes('');
        setColors('');
        setYarnDetails('');
        setWashCare('');
        setDeliveryTime('');
        setImage(null);
        setEditingProduct(null);
    };

    const handleEdit = (product: any) => {
        setEditingProduct(product);
        setName(product.name);
        setDescription(product.description);
        setPrice(product.price);
        setCategory(product.category._id);
        setSizes(product.sizes.join(', '));
        setColors(product.colors.join(', '));
        setYarnDetails(product.yarnDetails || '');
        setWashCare(product.washCare || '');
        setDeliveryTime(product.deliveryTime || '');
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (confirm('Are you sure you want to delete this product?')) {
            try {
                await api.delete(`/api/products/${id}`);
                toast.success('Product deleted');
                fetchProducts();
            } catch (error) {
                toast.error('Failed to delete product');
            }
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const formData = new FormData();
        formData.append('name', name);
        formData.append('description', description);
        formData.append('price', price);
        formData.append('category', category);
        formData.append('sizes', sizes);
        formData.append('colors', colors);
        formData.append('yarnDetails', yarnDetails);
        formData.append('washCare', washCare);
        formData.append('deliveryTime', deliveryTime);
        if (image) {
            formData.append('image', image);
        }

        try {
            if (editingProduct) {
                await api.put(`/api/products/${editingProduct._id}`, formData);
                toast.success('Product updated');
            } else {
                await api.post('/api/products', formData);
                toast.success('Product created');
            }
            setIsModalOpen(false);
            resetForm();
            fetchProducts();
        } catch (error: any) {
            toast.error(error.response?.data?.message || 'Operation failed');
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-serif text-floral-dark">Products</h1>
                <button
                    onClick={() => { resetForm(); setIsModalOpen(true); }}
                    className="flex items-center bg-floral-sage text-white px-4 py-2 rounded-md hover:bg-opacity-90"
                >
                    <Plus size={20} className="mr-2" /> Add Product
                </button>
            </div>

            <div className="bg-white rounded-lg shadow overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Image</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Category</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Price</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {products.map((product) => (
                            <tr key={product._id}>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <img src={getImageUrl(product.image)} alt={product.name} className="h-10 w-10 object-cover rounded" />
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{product.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{product.category?.name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">₹{product.price}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    <button onClick={() => handleEdit(product)} className="text-indigo-600 hover:text-indigo-900 mr-4">
                                        <Edit size={18} />
                                    </button>
                                    <button onClick={() => handleDelete(product._id)} className="text-red-600 hover:text-red-900">
                                        <Trash size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                    <div className="bg-white rounded-lg max-w-2xl w-full p-6 max-h-[90vh] overflow-y-auto">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-2xl font-serif">
                                {editingProduct ? 'Edit Product' : 'Add New Product'}
                            </h2>
                            <button onClick={() => setIsModalOpen(false)}><X size={24} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Name</label>
                                    <input required type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 block w-full border p-2 rounded" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Category</label>
                                    <select required value={category} onChange={e => setCategory(e.target.value)} className="mt-1 block w-full border p-2 rounded">
                                        <option value="">Select Category</option>
                                        {categories.map(cat => (
                                            <option key={cat._id} value={cat._id}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Description</label>
                                <textarea required value={description} onChange={e => setDescription(e.target.value)} className="mt-1 block w-full border p-2 rounded" rows={3}></textarea>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Price</label>
                                    <input required type="number" value={price} onChange={e => setPrice(e.target.value)} className="mt-1 block w-full border p-2 rounded" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Image</label>
                                    <input type="file" onChange={e => setImage(e.target.files ? e.target.files[0] : null)} className="mt-1 block w-full border p-2 rounded" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Sizes (comma separated)</label>
                                    <input type="text" value={sizes} onChange={e => setSizes(e.target.value)} className="mt-1 block w-full border p-2 rounded" placeholder="S, M, L" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Colors (comma separated)</label>
                                    <input type="text" value={colors} onChange={e => setColors(e.target.value)} className="mt-1 block w-full border p-2 rounded" placeholder="Red, Blue, Green" />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Yarn Details</label>
                                    <input type="text" value={yarnDetails} onChange={e => setYarnDetails(e.target.value)} className="mt-1 block w-full border p-2 rounded" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Delivery Time</label>
                                    <input type="text" value={deliveryTime} onChange={e => setDeliveryTime(e.target.value)} className="mt-1 block w-full border p-2 rounded" />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700">Wash Care</label>
                                <input type="text" value={washCare} onChange={e => setWashCare(e.target.value)} className="mt-1 block w-full border p-2 rounded" />
                            </div>
                            <button type="submit" className="w-full bg-floral-sage text-white py-2 rounded hover:bg-opacity-90">
                                {editingProduct ? 'Update Product' : 'Create Product'}
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
