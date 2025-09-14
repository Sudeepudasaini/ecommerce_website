import express from 'express';
import Rating from '../models/Rating.js';
import Product from '../models/Product.js';

const router = express.Router();

router.post('/add', async (req, res) => {
  try {
    const { userId, productId, rating } = req.body;
    if (!userId || !productId || !rating) {
      return res.json({ success: false, message: 'All fields required' });
    }

    await Rating.findOneAndUpdate(
      { userId, productId },
      { rating },
      { upsert: true, new: true }
    );

    const allRatings = await Rating.find({ productId });
    const averageRating = parseFloat(
      (allRatings.reduce((acc, r) => acc + r.rating, 0) / allRatings.length).toFixed(1)
    );

    await Product.findByIdAndUpdate(productId, { rating: averageRating });

    res.json({ success: true, message: 'Rating saved', averageRating });
  } catch (error) {
    res.json({ success: false, message: error.message });
  }
});

export default router; // ✅ Use ESM export
