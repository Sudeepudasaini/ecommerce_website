// import express from 'express';
// import { isAuth, login, logout, register } from '../controllers/userController.js';
// import authUser from '../middleware/authUser.js';
// const userRouter= express.Router();

// userRouter.post('/register', register)
// userRouter.post('/login', login)
// userRouter.get('/is-auth', authUser, isAuth)
// userRouter.get('/logout', authUser, logout)

// export default userRouter
// routes/user.js


// =============================
// 2. Recommendation API
// =============================
// userRouter.get('/recommendations', authUser, async (req, res) => {
//   try {
//     // const user = await User.findById(req.userId).populate('purchasedProducts');
//     const user = await User.findById(req.userId).populate('purchasedProducts');
//     es.json({ success: true, products: user.purchasedProducts }); 

//     if (!user || !user.purchasedProducts.length) {
//       return res.json({ success: true, products: [] });
//     }

//     res.json({ success: true, products: user.purchasedProducts });
//   } catch (err) {
//     res.json({ success: false, message: err.message });
//   }
// });

// userRouter.get('/recommendations', authUser, async (req, res) => {
//   try {
//     const user = await User.findById(req.userId).populate('purchasedProducts');

//     console.log('Recommended products:', user.purchasedProducts); // ✅ Logging here

//     if (!user || !user.purchasedProducts.length) {
//       return res.json({ success: true, products: [] });
//     }

//     res.json({ success: true, products: user.purchasedProducts });
//   } catch (err) {
//     res.json({ success: false, message: err.message });
//   }
// });




// import express from 'express';
// import { isAuth, login, logout, register } from '../controllers/userController.js';
// import authUser from '../middleware/authUser.js';
// import User from '../models/User.js'; // ✅ Import User model
// // controllers/productController.js
// import Product from '../models/Product.js';


// const userRouter = express.Router();

// // =============================
// // 1. Auth Routes
// // =============================
// userRouter.post('/register', register);
// userRouter.post('/login', login);
// userRouter.get('/is-auth', authUser, isAuth);
// userRouter.get('/logout', authUser, logout);

// userRouter.get('/recommendations', authUser, async (req, res) => {
//   try {
//     const user = await User.findById(req.userId).populate('purchasedProducts');
//     if (!user || !user.purchasedProducts.length) {
//       return res.json({ success: true, products: [] });
//     }
//     res.json({ success: true, products: user.purchasedProducts });
//   } catch (err) {
//     res.json({ success: false, message: err.message });
//   }
// });
// export default userRouter;

// import express from 'express';
// import { isAuth, login, logout, register } from '../controllers/userController.js';
// import authUser from '../middleware/authUser.js';
// import User from '../models/User.js'; // ✅ User model
// import Product from '../models/Product.js'; // ✅ Product model
// import Order from '../models/Order.js'; // ✅ ✅ Add this line to import Order model

// const userRouter = express.Router();

// // =============================
// // 1. Auth Routes
// // =============================
// userRouter.post('/register', register);
// userRouter.post('/login', login);
// userRouter.get('/is-auth', authUser, isAuth);
// userRouter.get('/logout', authUser, logout);

// // =============================
// // 2. Recommendation based on user.purchasedProducts (optional)
// // =============================
// userRouter.get('/recommendations', authUser, async (req, res) => {
//   try {
//     const user = await User.findById(req.userId).populate('purchasedProducts');
//     if (!user || !user.purchasedProducts.length) {
//       return res.json({ success: true, products: [] });
//     }
//     res.json({ success: true, products: user.purchasedProducts });
//   } catch (err) {
//     res.json({ success: false, message: err.message });
//   }
// });

// // =============================
// // 3. ✅ Purchased Products from My Orders — Add This New Route
// // =============================
// userRouter.get('/purchased-products', authUser, async (req, res) => {
//   try {
//     const orders = await Order.find({ user: req.userId }).populate('products.product');
    
//     const allProducts = orders.flatMap(order =>
//       order.products.map(item => item.product)
//     );

//     // Remove duplicates
//     const seen = new Set();
//     const uniqueProducts = allProducts.filter(p => {
//       if (!p || seen.has(p._id.toString())) return false;
//       seen.add(p._id.toString());
//       return true;
//     });

//     res.json({ success: true, products: uniqueProducts });
//   } catch (err) {
//     res.json({ success: false, message: err.message });
//   }
// });

// export default userRouter;


// import express from 'express';
// import {
//   isAuth,
//   login,
//   logout,
//   register,
//   getPurchasedProducts // ✅ NEW: Import controller for recommendations
// } from '../controllers/userController.js';
// import authUser from '../middleware/authUser.js';

// const userRouter = express.Router();

// // =============================
// // 1. Auth Routes
// // =============================
// userRouter.post('/register', register);              // Register a new user
// userRouter.post('/login', login);                    // Login a user
// userRouter.get('/is-auth', authUser, isAuth);        // Check if user is logged in
// userRouter.get('/logout', authUser, logout);         // Logout user

// // =============================
// // 2. Recommendation API (based on real order history)
// // =============================
// userRouter.get('/recommendations', authUser, getPurchasedProducts); // ✅ Updated

// export default userRouter;

import express from 'express';
import {
  isAuth,
  login,
  logout,
  register,
  getPurchasedProducts
} from '../controllers/userController.js';
import authUser from '../middleware/authUser.js';

const userRouter = express.Router();

userRouter.post('/register', register);
userRouter.post('/login', login);
userRouter.get('/is-auth', authUser, isAuth);
userRouter.get('/logout', authUser, logout);

userRouter.get('/purchased-products', authUser, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('purchasedProducts');
    res.json({ success: true, products: user.purchasedProducts });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});


export default userRouter;