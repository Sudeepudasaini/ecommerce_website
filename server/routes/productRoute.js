// // import express from 'express';
// // import { upload } from '../configs/multer.js';
// // import authSeller from '../middleware/authSeller.js';
// // import { addProduct, changeStock, productById, productList } from '../controllers/productController.js';

// // const productRouter = express.Router();

// // productRouter.post('/add', upload.array(["images"]),authSeller,addProduct);
// // productRouter.get('/list', productList)
// // productRouter.get('/id', productById)
// // productRouter.post('/stock', authSeller, changeStock)


// // export default productRouter;

// import express from 'express';
// import { upload } from '../configs/multer.js';
// import authSeller from '../middleware/authSeller.js';
// import {
//   addProduct,
//   changeStock,
//   productById,
//   productList
// } from '../controllers/productController.js';
// import Product from '../models/Product.js'; // ✅ IMPORT Product

// const productRouter = express.Router();

// productRouter.post('/add', upload.array(["images"]), authSeller, addProduct);
// productRouter.get('/list', productList);
// productRouter.get('/id', productById);
// productRouter.post('/stock', authSeller, changeStock);

// // ✅ ADD THIS ROUTE
// productRouter.get('/top-rated', async (req, res) => {
//   try {
//     const products = await Product.find({}).sort({ rating: -1 }).limit(5);
//     res.json({ success: true, products });
//   } catch (error) {
//     res.json({ success: false, message: error.message });
//   }
// });

// export default productRouter;

import express from 'express';
import { upload } from '../configs/multer.js';
import authSeller from '../middleware/authSeller.js';
import {
  addProduct,
  changeStock,
  productById,
  productList
} from '../controllers/productController.js';
import Product from '../models/Product.js';
import Rating from '../models/Rating.js'; // ✅ Add Rating model import

const productRouter = express.Router();

productRouter.post('/add', upload.array(["images"]), authSeller, addProduct);
productRouter.get('/list', productList);
productRouter.get('/id', productById);
productRouter.post('/stock', authSeller, changeStock);

// ✅ UPDATED /top-rated route to include ratingDetails
productRouter.get('/top-rated', async (req, res) => {
  try {
    const products = await Product.find({}).sort({ rating: -1 }).limit(10);

    const productsWithDetails = await Promise.all(
      products.map(async (product) => {
        const ratingDetails = await Rating.find({ productId: product._id });
        return {
          ...product.toObject(),
          ratingDetails, // what the frontend expects
        };
      })
    );

    res.json({ success: true, products: productsWithDetails });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});

export default productRouter;
