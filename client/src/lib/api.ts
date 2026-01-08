import axios from 'axios';
import { mockProducts, mockCategories, mockOrders, mockAdminUser } from './mockData';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === 'true';

const api = axios.create({
    baseURL: API_URL,
});

api.interceptors.request.use((config) => {
    const user = JSON.parse(localStorage.getItem('adminUser') || 'null');
    if (user && user.token) {
        config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
});

// Mock Adapter Interceptor
if (USE_MOCK) {
    console.log("Using Mock Data");
    api.interceptors.request.use(async (config) => {
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));

        // Mock Responses
        const { url, method } = config;

        // Products
        if (url === '/api/products' && method === 'get') {
             // Handle query params (very basic)
            let filtered = [...mockProducts];
            // @ts-ignore
            if (config.params?.category) {
                 // @ts-ignore
                filtered = filtered.filter(p => p.category.name === config.params.category);
            }
            throw { response: { status: 200, data: filtered } };
        }
        if (url?.match(/\/api\/products\/.+/) && method === 'get') {
            const id = url.split('/').pop();
            const product = mockProducts.find(p => p._id === id);
            if (product) throw { response: { status: 200, data: product } };
            throw { response: { status: 404, data: { message: 'Product not found' } } };
        }

        // Categories
        if (url === '/api/categories' && method === 'get') {
            throw { response: { status: 200, data: mockCategories } };
        }

        // Orders
        if (url === '/api/orders' && method === 'get') {
            throw { response: { status: 200, data: mockOrders } };
        }
        if (url === '/api/orders' && method === 'post') {
             // Mock Create Order
             const mockOrder = {
                 razorpayOrderId: 'mock_razorpay_id_' + Date.now(),
                 amount: config.data.totalAmount * 100,
                 currency: 'INR'
             };
             throw { response: { status: 201, data: mockOrder } };
        }
        if (url === '/api/orders/verify' && method === 'post') {
            throw { response: { status: 201, data: { message: 'Order verified' } } };
        }

        // Admin Auth
        if (url === '/api/admin/login' && method === 'post') {
            throw { response: { status: 200, data: mockAdminUser } };
        }

        // Fallback for unmocked routes or "fake" success for mutations
        if (method !== 'get') {
             throw { response: { status: 200, data: { message: 'Mock Action Successful' } } };
        }

        return config;
    }, (error) => Promise.reject(error));

    // Response Interceptor to unpack the "thrown" response from request interceptor
    api.interceptors.response.use(
        (response) => response,
        (error) => {
            if (error.response && error.response.status) {
                return Promise.resolve(error.response);
            }
            return Promise.reject(error);
        }
    );
}

export default api;
