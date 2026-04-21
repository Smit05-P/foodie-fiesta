import mongoose from 'mongoose';

const DishSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a dish name'],
    trim: true,
  },
  description: {
    type: String,
    required: [true, 'Please provide a description'],
  },
  price: {
    type: Number,
    required: [true, 'Please provide a price'],
  },
  originalPrice: {
    type: Number,
  },
  image: {
    type: String,
    required: [true, 'Please provide an image URL'],
  },
  category: {
    type: String,
    required: [true, 'Please provide a category'],
    enum: ['Indian', 'Chinese', 'Italian', 'Bestseller', 'Trending', 'Desert', 'Beverage'],
  },
  isVeg: {
    type: Boolean,
    default: true,
  },
  rating: {
    type: Number,
    default: 4.5,
  },
  prepTime: {
    type: String,
    default: '20-30 min',
  },
  tags: {
    type: [String],
    default: [],
  },
}, {
  timestamps: true,
});

export default mongoose.models.Dish || mongoose.model('Dish', DishSchema);
