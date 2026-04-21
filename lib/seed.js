const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');

// Basic script to seed MongoDB from local JSON
// Run with: node lib/seed.js

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('Error: MONGODB_URI is not defined in environment');
  process.exit(1);
}

const DishSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  originalPrice: Number,
  image: String,
  category: String,
  isVeg: Boolean,
  rating: Number,
  prepTime: String,
  tags: [String],
});

const Dish = mongoose.models.Dish || mongoose.model('Dish', DishSchema);

async function seedData() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB for seeding...');

    // Read JSON file
    const dataPath = path.join(__dirname, '../data/menu.json');
    const menuData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

    // Clear existing dishes
    await Dish.deleteMany({});
    console.log('Cleared existing dishes.');

    // Flatten nested JSON structure if necessary
    // Based on previous knowledge, menu.json might have categories as keys or a list
    let dishesToInsert = [];
    if (Array.isArray(menuData)) {
      dishesToInsert = menuData;
    } else {
      // Assuming categories are keys
      Object.keys(menuData).forEach(category => {
        menuData[category].forEach(dish => {
          dishesToInsert.push({ ...dish, category });
        });
      });
    }

    await Dish.insertMany(dishesToInsert);
    console.log(`Successfully seeded ${dishesToInsert.length} dishes!`);

    process.exit(0);
  } catch (error) {
    console.error('Seeding Error:', error);
    process.exit(1);
  }
}

seedData();
