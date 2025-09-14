// models/Rating.js
import mongoose from 'mongoose';

const ratingSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  productId: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  rating: { type: Number, required: true, min: 1, max: 5 },
}, { timestamps: true });

// Prevent model overwrite in dev
const Rating = mongoose.models.Rating || mongoose.model('Rating', ratingSchema);

export default Rating;
