'use client';
import DishCard from './DishCard';
import menuData from '@/data/menu.json';

export default function DishesSection() {
  const featuredDishes = menuData.filter(d => d.featured).slice(0, 6);

  return (
    <section id="dishes" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 text-sm font-semibold mb-4">
            Popular Choices
          </span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Our <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Popular</span> Dishes
          </h2>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Hand-picked favorites loved by our community — tried, tested, and always delicious
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {featuredDishes.map(dish => (
            <DishCard key={dish.id} dish={dish} />
          ))}
        </div>
      </div>
    </section>
  );
}
