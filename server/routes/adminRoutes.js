const express = require('express');
const router = express.Router();
const Admin = require('../models/Admin');
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    });
};

// @desc    Auth admin & get token
// @route   POST /api/admin/login
// @access  Public
router.post('/login', async (req, res) => {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email });

    if (admin && (await admin.matchPassword(password))) {
        res.json({
            _id: admin._id,
            email: admin.email,
            token: generateToken(admin._id),
        });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
});

// @desc    Register a new admin (First time setup or internal use)
// @route   POST /api/admin/register
// @access  Public (Should be protected or removed after setup)
router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  const adminExists = await Admin.findOne({ email });

  if(adminExists) {
    return res.status(400).json({ message: 'Admin already exists' });
  }

  const admin = await Admin.create({
    email,
    password
  });

  if(admin) {
    res.status(201).json({
       _id: admin._id,
       email: admin.email,
       token: generateToken(admin._id)
    });
  } else {
    res.status(400).json({ message: 'Invalid admin data' });
  }
});

module.exports = router;
