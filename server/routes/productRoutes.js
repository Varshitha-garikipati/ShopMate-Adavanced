const express = require('express');
const multer = require('multer');
const router = express.Router();

const {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct,
    generateDescription,
    generateDetailsFromImage,
    semanticSearch
} = require('../controllers/productController');
const authenticate=require('../middleware/authenticate')
const authorizeRoles=require('../middleware/authorization')

// Semantic Search
router.get('/search/semantic', semanticSearch);

// Products
router.route('/')
    .get(getProducts)
    .post(authenticate, authorizeRoles('admin'), createProduct);

// Single Product
router.route('/:id')
    .get(getProductById)
    .put(authenticate, authorizeRoles('admin'), updateProduct)
    .delete(authenticate, authorizeRoles('admin'), deleteProduct);

// AI Description
router.post('/generate-description', generateDescription);

// Multer Configuration
const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

// Image Details Generation
router.post(
    '/generate-details-from-image',
    upload.single('image'),
    generateDetailsFromImage
);

module.exports = router;