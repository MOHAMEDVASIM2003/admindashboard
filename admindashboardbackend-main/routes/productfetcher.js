const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const productdetail=require('../Model/productdetail')


const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/'); // Store images in uploads folder
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname)); // Unique filename
  }
});

// File filter for images only
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    return cb(null, true);
  } else {
    cb(new Error('Only images are allowed (jpeg, jpg, png, gif)'));
  }
};

// Multer upload configuration
const upload = multer({
  storage: storage,
 limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit for files
    fieldSize: 10 * 1024 * 1024 // 10MB limit for non-file fields
  }, // 5MB limit
  fileFilter: fileFilter
});

router.post('/insert', upload.single('image'), async (req, res) => {
  try {
    const {
      category,
      type,
      brand,
      productName,
      piece,
      price,
      selectedColor,
      rating
    } = req.body;

    // Validate required fields
    if (!category || !type || !brand || !productName || !piece || !price || !selectedColor || !rating || !req.file) {
      return res.status(400).json({ error: 'All fields are required, including image' });
    }

    // Parse selectedColor if it's sent as a JSON string
    let colors;
    try {
      colors = typeof selectedColor === 'string' ? JSON.parse(selectedColor) : selectedColor;
    } catch (error) {
      return res.status(400).json({ error: 'Invalid selectedColor format' });
    }

    // Create new product document (normalize path to forward slashes)
    const newProduct = new productdetail({
      category,
      type,
      brand,
      productName,
      piece: Number(piece),
      price: Number(price),
      selectedColor: colors,
      rating: Number(rating),
      image: req.file.path.replace(/\\/g, '/'),
    });

    // Save to MongoDB
    await newProduct.save();
    res.status(200).json('success'); // Match the frontend's expected response
  } catch (error) {
    console.error('Error adding product:', error);
    res.status(500).json({ error: error.message });
  }
});

router.get('/allproduct',async(req,res)=>{
   try {
    const products = await productdetail.find();
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
})

router.post('/allproduct', async (req, res) => {
  const { category } = req.body;
  try {
    const products = await productdetail.find({ category });
    res.status(200).json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PATCH /product/addfavoriteproduct — toggle favorite
router.patch('/addfavoriteproduct', async (req, res) => {
  try {
    const { val } = req.body; // val = [{ productName, favorites }]
    if (!val || !Array.isArray(val)) {
      return res.status(400).json({ error: 'Invalid request body' });
    }
    const { productName, favorites } = val[0];
    await productdetail.findOneAndUpdate(
      { productName },
      { favorites: !favorites },
      { new: true }
    );
    res.status(200).json('success');
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /product/seed — seed products from existing uploads
router.post('/seed', async (req, res) => {
  try {
    const existing = await productdetail.countDocuments();
    if (existing > 0) {
      return res.status(200).json({ message: `Already seeded. ${existing} products exist.` });
    }

    const products = [
      { category: 'digital product', type: 'camera',   brand: 'Sony',     productName: 'Sony FE6-700',           piece: 2000, price: 20000,  selectedColor: ['black', 'silver'],        rating: 4, favorites: false, image: 'uploads/1750002446863-763098252.png' },
      { category: 'digital product', type: 'airpods',  brand: 'boAt',     productName: 'boAt Airpods Pro Plus',  piece: 1500, price: 3500,   selectedColor: ['black', 'white', 'blue'], rating: 4, favorites: false, image: 'uploads/1750039889558-646306678.jpg' },
      { category: 'digital product', type: 'watch',    brand: 'Samsung',  productName: 'Samsung Galaxy Watch 6', piece: 800,  price: 18000,  selectedColor: ['black', 'silver', 'gold'],rating: 5, favorites: true,  image: 'uploads/1750040167622-150794360.jpg' },
      { category: 'mobile',          type: 'android',  brand: 'Samsung',  productName: 'Samsung Galaxy S23',     piece: 500,  price: 74900,  selectedColor: ['black', 'green', 'cream'],rating: 5, favorites: false, image: 'uploads/1750041060196-418292393.jpg' },
      { category: 'digital product', type: 'laptop',   brand: 'Apple',    productName: 'MacBook Air M2',         piece: 300,  price: 114900, selectedColor: ['silver', 'space gray'],   rating: 5, favorites: true,  image: 'uploads/1750041266401-227715906.png' },
      { category: 'digital product', type: 'airpods',  brand: 'Sony',     productName: 'Sony WH-1000XM5',       piece: 600,  price: 22000,  selectedColor: ['black', 'silver'],        rating: 4, favorites: false, image: 'uploads/1750041369214-744822852.png' },
      { category: 'fashion',         type: 'clothing', brand: 'Van Heusen',productName: 'Van Heusen Formal Shirt',piece: 1200, price: 1999,  selectedColor: ['white', 'blue', 'grey'],  rating: 4, favorites: false, image: 'uploads/1750041436234-965288335.jpg' },
      { category: 'mobile',          type: 'android',  brand: 'OnePlus',  productName: 'OnePlus 12R',            piece: 450,  price: 39900,  selectedColor: ['black', 'blue'],          rating: 4, favorites: false, image: 'uploads/1750041618936-802324118.jpg' },
      { category: 'digital product', type: 'camera',   brand: 'Canon',    productName: 'Canon EOS R50',          piece: 350,  price: 64990,  selectedColor: ['black', 'white'],         rating: 5, favorites: false, image: 'uploads/1750041712718-90928337.jpg' },
      { category: 'digital product', type: 'watch',    brand: 'Apple',    productName: 'Apple Watch Series 9',   piece: 700,  price: 41900,  selectedColor: ['black', 'silver', 'red'], rating: 5, favorites: true,  image: 'uploads/1750068083857-993725472.jpg' },
      { category: 'digital product', type: 'laptop',   brand: 'Dell',     productName: 'Dell XPS 15',            piece: 250,  price: 139900, selectedColor: ['silver', 'black'],        rating: 4, favorites: false, image: 'uploads/1750068159976-692318970.jpg' },
      { category: 'fashion',         type: 'clothing', brand: 'Zara',     productName: 'Zara Casual Jacket',     piece: 900,  price: 5999,   selectedColor: ['black', 'brown', 'navy'], rating: 4, favorites: false, image: 'uploads/1750071923644-99563813.jpg'  },
    ];

    await productdetail.insertMany(products);
    res.status(201).json({ message: `Seeded ${products.length} products successfully.` });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;