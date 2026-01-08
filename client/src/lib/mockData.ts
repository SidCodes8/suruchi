export const mockCategories = [
    { _id: '1', name: 'Beanies & Caps', description: 'Warm and stylish handmade beanies.', image: 'https://images.unsplash.com/photo-1576036201025-a4718e579295?q=80&w=800&auto=format&fit=crop' },
    { _id: '2', name: 'Shawls & Stoles', description: 'Elegant wraps for every occasion.', image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=800&auto=format&fit=crop' },
    { _id: '3', name: 'Baby Wear', description: 'Softest crochet for your little ones.', image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?q=80&w=800&auto=format&fit=crop' },
    { _id: '4', name: 'Amigurumi', description: 'Cute handmade toys and collectibles.', image: 'https://images.unsplash.com/photo-1555169062-013468b47731?q=80&w=800&auto=format&fit=crop' },
    { _id: '5', name: 'Bags', description: 'Trendy boho-style crochet bags.', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop' },
];

export const mockProducts = [
    {
        _id: '101',
        name: 'Sage Green Beanie',
        description: 'A cozy sage green beanie made with premium acrylic yarn. Perfect for winter.',
        price: 850,
        category: { _id: '1', name: 'Beanies & Caps' },
        image: 'https://images.unsplash.com/photo-1576036201025-a4718e579295?q=80&w=800&auto=format&fit=crop',
        sizes: ['Adult S', 'Adult M', 'Adult L'],
        colors: ['Sage Green', 'Cream', 'Dusty Pink'],
        yarnDetails: '100% Premium Acrylic',
        washCare: 'Hand wash cold, lay flat to dry',
        deliveryTime: '5-7 days',
        inStock: true,
        isFeatured: true
    },
    {
        _id: '102',
        name: 'Floral Lace Shawl',
        description: 'Intricate floral lace pattern shawl in a soft cream color.',
        price: 2500,
        category: { _id: '2', name: 'Shawls & Stoles' },
        image: 'https://images.unsplash.com/photo-1606132049386-353d74c05280?q=80&w=800&auto=format&fit=crop',
        sizes: ['One Size'],
        colors: ['Cream', 'White', 'Beige'],
        yarnDetails: 'Cotton Blend',
        washCare: 'Dry clean only',
        deliveryTime: '10-14 days',
        inStock: true,
        isFeatured: true
    },
    {
        _id: '103',
        name: 'Cute Bunny Amigurumi',
        description: 'Handmade bunny toy, safe for babies. Made with cotton yarn.',
        price: 1200,
        category: { _id: '4', name: 'Amigurumi' },
        image: 'https://images.unsplash.com/photo-1555169062-013468b47731?q=80&w=800&auto=format&fit=crop',
        sizes: ['Standard (10 inch)'],
        colors: ['White', 'Grey'],
        yarnDetails: '100% Cotton',
        washCare: 'Spot clean',
        deliveryTime: '7-10 days',
        inStock: true,
        isFeatured: true
    },
     {
        _id: '104',
        name: 'Boho Tote Bag',
        description: 'Stylish granny square tote bag.',
        price: 1800,
        category: { _id: '5', name: 'Bags' },
        image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=800&auto=format&fit=crop',
        sizes: ['Standard'],
        colors: ['Multicolor', 'Earth Tones'],
        yarnDetails: 'Cotton',
        washCare: 'Hand wash',
        deliveryTime: '7-10 days',
        inStock: true,
        isFeatured: true
    },
     {
        _id: '105',
        name: 'Baby Booties Set',
        description: 'Adorable booties and hat set for newborns.',
        price: 950,
        category: { _id: '3', name: 'Baby Wear' },
        image: 'https://images.unsplash.com/photo-1520551790698-1033328eb99e?q=80&w=800&auto=format&fit=crop',
        sizes: ['0-3 Months', '3-6 Months'],
        colors: ['Blue', 'Pink', 'Yellow'],
        yarnDetails: 'Baby Soft Acrylic',
        washCare: 'Machine washable delicate',
        deliveryTime: '5 days',
        inStock: true,
        isFeatured: false
    }
];

export const mockOrders = [
    {
        _id: 'order_1',
        orderId: 'ORD-12345',
        customerName: 'Alice Johnson',
        customerEmail: 'alice@example.com',
        totalAmount: 2050,
        status: 'Paid',
        createdAt: new Date().toISOString()
    },
    {
        _id: 'order_2',
        orderId: 'ORD-67890',
        customerName: 'Bob Smith',
        customerEmail: 'bob@example.com',
        totalAmount: 850,
        status: 'Pending',
        createdAt: new Date(Date.now() - 86400000).toISOString()
    }
];

export const mockAdminUser = {
    _id: 'admin_1',
    email: 'admin@suruchiblossoms.com',
    token: 'mock_jwt_token'
};
