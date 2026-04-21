'use client';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';

export default function DishCard({ dish }) {
  const { items, addItem, updateQty } = useCart();
  const { addToast } = useToast();

  const cartItem = items.find(item => item.id === dish.id);

  const handleAdd = () => {
    addItem(dish);
    addToast(`${dish.name} added to cart!`, 'success');
  };

  const discount = dish.originalPrice 
    ? Math.round((1 - dish.price / dish.originalPrice) * 100)
    : 0;

  return (
    <div className="group relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100">
      {/* Image area */}
      <div className="relative h-52 overflow-hidden bg-gradient-to-br from-orange-50 to-amber-50">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {discount > 0 && (
            <span className="px-2.5 py-1 rounded-full bg-red-500 text-white text-xs font-bold shadow-lg">
              -{discount}%
            </span>
          )}
          {dish.tags?.includes('bestseller') && (
            <span className="px-2.5 py-1 rounded-full bg-amber-500 text-white text-xs font-bold shadow-lg">
              ★ Bestseller
            </span>
          )}
          {dish.tags?.includes('trending') && (
            <span className="px-2.5 py-1 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-bold shadow-lg">
              🔥 Trending
            </span>
          )}
        </div>
        {/* Wishlist button */}
        <button className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/80 backdrop-blur flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-white shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
        {/* Veg/Non-veg indicator */}
        <div className={`absolute bottom-3 right-3 w-6 h-6 rounded-sm border-2 flex items-center justify-center ${
          dish.isVeg ? 'border-green-600' : 'border-red-600'
        }`}>
          <div className={`w-3 h-3 rounded-full ${dish.isVeg ? 'bg-green-600' : 'bg-red-600'}`} />
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="text-lg font-bold text-gray-900 leading-snug">{dish.name}</h3>
          <div className="flex items-center gap-1 shrink-0 bg-green-50 px-2 py-0.5 rounded-md">
            <span className="text-green-700 text-xs">★</span>
            <span className="text-green-700 text-sm font-bold">{dish.rating}</span>
          </div>
        </div>
        <p className="text-sm text-gray-500 mb-3 line-clamp-2">{dish.description}</p>
        
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {dish.tags?.slice(0, 3).map(tag => (
            <span key={tag} className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-[11px] font-medium capitalize">
              {tag.replace('-', ' ')}
            </span>
          ))}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-xl font-extrabold text-gray-900">₹{dish.price}</span>
            {dish.originalPrice && (
              <span className="text-sm text-gray-400 line-through">₹{dish.originalPrice}</span>
            )}
          </div>
          
          {cartItem ? (
            <div className="flex items-center gap-2.5 bg-orange-50 rounded-xl px-2 py-1.5 border border-orange-100">
              <button 
                onClick={() => updateQty(dish.id, -1)}
                className="w-7 h-7 flex items-center justify-center rounded-lg bg-white text-orange-600 shadow-sm hover:shadow-orange-200 transition-all active:scale-90"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                </svg>
              </button>
              <span className="text-gray-900 font-bold min-w-[1.25rem] text-center text-sm">{cartItem.qty}</span>
              <button 
                onClick={() => updateQty(dish.id, 1)}
                className="w-7 h-7 flex items-center justify-center rounded-lg bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-sm hover:shadow-orange-500/25 transition-all active:scale-90"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </button>
            </div>
          ) : (
            <button
              onClick={handleAdd}
              className="group/btn flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white text-sm font-semibold shadow-lg shadow-orange-500/20 hover:shadow-orange-500/40 hover:scale-105 active:scale-95 transition-all duration-200"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add
            </button>
          )}
        </div>

        {/* Prep time */}
        <div className="flex items-center gap-1.5 mt-3 text-xs text-gray-400">
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {dish.prepTime}
        </div>
      </div>
    </div>
  );
}
