const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const { protect } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

// @desc    Fetch all products
// @route   GET /api/products
// @access  Public
router.get('/', async (req, res) => {
    try {
        const keyword = req.query.keyword
            ? {
                  name: {
                      $regex: req.query.keyword,
                      $options: 'i',
                  },
              }
            : {};

        let categoryQuery = {};
        if (req.query.category) {
            // Check if it's a valid ObjectId
            if (mongoose.Types.ObjectId.isValid(req.query.category)) {
                categoryQuery = { category: req.query.category };
            } else {
                // If not ID, search category by name first
                const Category = require('../models/Category');
                const categoryDoc = await Category.findOne({ name: req.query.category });
                if (categoryDoc) {
                    categoryQuery = { category: categoryDoc._id };
                } else {
                     // Category name not found, return empty or all? Returning empty is safer.
                     // Or ignore the filter? Let's return empty result if filtered by non-existent category name
                     return res.json([]);
                }
            }
        }

        const products = await Product.find({ ...keyword, ...categoryQuery }).populate('category');
        res.json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Fetch single product
// @route   GET /api/products/:id
// @access  Public
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id).populate('category');
        if (product) {
            res.json(product);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// @desc    Create a product
// @route   POST /api/products
// @access  Private/Admin
router.post('/', protect, upload.single('image'), async (req, res) => {
    try {
        const { name, description, price, category, sizes, colors, yarnDetails, washCare, deliveryTime, isFeatured } = req.body;
        const image = req.file ? `/uploads/${req.file.filename}` : '';

        // sizes and colors come as stringified JSON or comma separated if sent via form-data
        // For simplicity let's assume they might be comma-separated strings if not JSON
        const parsedSizes = sizes ? sizes.split(',').map(s => s.trim()) : [];
        const parsedColors = colors ? colors.split(',').map(c => c.trim()) : [];

        const product = new Product({
            name,
            description,
            price,
            category,
            image,
            sizes: parsedSizes,
            colors: parsedColors,
            yarnDetails,
            washCare,
            deliveryTime,
            isFeatured: isFeatured === 'true'
        });

        const createdProduct = await Product.save();
        res.status(201).json(createdProduct);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Update a product
// @route   PUT /api/products/:id
// @access  Private/Admin
router.put('/:id', protect, upload.single('image'), async (req, res) => {
    try {
        const { name, description, price, category, sizes, colors, yarnDetails, washCare, deliveryTime, inStock, isFeatured } = req.body;
        const product = await Product.findById(req.params.id);

        if (product) {
            product.name = name || product.name;
            product.description = description || product.description;
            product.price = price || product.price;
            product.category = category || product.category;
            if(sizes) product.sizes = sizes.split(',').map(s => s.trim());
            if(colors) product.colors = colors.split(',').map(c => c.trim());
            product.yarnDetails = yarnDetails || product.yarnDetails;
            product.washCare = washCare || product.washCare;
            product.deliveryTime = deliveryTime || product.deliveryTime;
            if(inStock !== undefined) product.inStock = inStock === 'true';
            if(isFeatured !== undefined) product.isFeatured = isFeatured === 'true';

            if (req.file) {
                product.image = `/uploads/${req.file.filename}`;
            }

            const updatedProduct = await product.save();
            res.json(updatedProduct);
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// @desc    Delete a product
// @route   DELETE /api/products/:id
// @access  Private/Admin
router.delete('/:id', protect, async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (product) {
            await product.deleteOne();
            res.json({ message: 'Product removed' });
        } else {
            res.status(404).json({ message: 'Product not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
