'use client';
import { useState, useEffect } from 'react';
import { useToast } from '@/context/ToastContext';
import { Plus, Edit2, Trash2, Search, X, Check, Loader2, Image as ImageIcon } from 'lucide-react';

const CATEGORIES = ['Indian', 'Chinese', 'Italian', 'Bestseller', 'Trending', 'Desert', 'Beverage'];

export default function AdminMenuManager() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentDish, setCurrentDish] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    category: 'Indian',
    image: '',
    isVeg: true,
    prepTime: '20-30 min',
    tags: []
  });

  useEffect(() => {
    fetchDishes();
  }, []);

  const fetchDishes = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/menu');
      const data = await res.json();
      if (res.ok) setDishes(data);
    } catch (error) {
      showToast('Error loading menu', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const method = currentDish ? 'PATCH' : 'POST';
    const url = currentDish ? `/api/admin/menu/${currentDish._id}` : '/api/admin/menu';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        showToast(`Dish ${currentDish ? 'updated' : 'added'} successfully`, 'success');
        setIsEditing(false);
        setCurrentDish(null);
        fetchDishes();
        resetForm();
      } else {
        const err = await res.json();
        showToast(err.error || 'Operation failed', 'error');
      }
    } catch (error) {
      showToast('Network error', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this dish?')) return;

    try {
      const res = await fetch(`/api/admin/menu/${id}`, { method: 'DELETE' });
      if (res.ok) {
        showToast('Dish deleted', 'success');
        fetchDishes();
      }
    } catch (error) {
      showToast('Delete failed', 'error');
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      originalPrice: '',
      category: 'Indian',
      image: '',
      isVeg: true,
      prepTime: '20-30 min',
      tags: []
    });
  };

  const startEdit = (dish) => {
    setCurrentDish(dish);
    setFormData({
      name: dish.name,
      description: dish.description,
      price: dish.price,
      originalPrice: dish.originalPrice || '',
      category: dish.category,
      image: dish.image,
      isVeg: dish.isVeg,
      prepTime: dish.prepTime,
      tags: dish.tags || []
    });
    setIsEditing(true);
  };

  const filteredDishes = dishes.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search menu items..."
            className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 text-slate-700"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button
          onClick={() => { resetForm(); setCurrentDish(null); setIsEditing(true); }}
          className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-600 text-white px-5 py-2.5 rounded-xl hover:shadow-lg hover:shadow-orange-500/20 transition-all active:scale-95 font-medium"
        >
          <Plus size={20} />
          Add New Dish
        </button>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {loading ? (
          <div className="col-span-full py-20 flex flex-col items-center gap-4 text-slate-400">
            <Loader2 className="w-10 h-10 animate-spin text-orange-500" />
            <p>Loading your kitchen...</p>
          </div>
        ) : filteredDishes.length > 0 ? (
          filteredDishes.map((dish) => (
            <div key={dish._id} className="group bg-white rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all overflow-hidden relative">
              <div className="aspect-[4/3] relative">
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${dish.isVeg ? 'bg-green-100 text-green-600 border border-green-200' : 'bg-red-100 text-red-600 border border-red-200'}`}>
                    {dish.isVeg ? 'Veg' : 'Non-Veg'}
                  </span>
                  <span className="bg-white/90 backdrop-blur-sm text-slate-700 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase border border-white/20">
                    {dish.category}
                  </span>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 backdrop-blur-[2px]">
                   <button onClick={() => startEdit(dish)} className="p-3 bg-white text-orange-600 rounded-full hover:bg-orange-600 hover:text-white transition-colors shadow-lg">
                      <Edit2 size={20} />
                   </button>
                   <button onClick={() => handleDelete(dish._id)} className="p-3 bg-white text-red-600 rounded-full hover:bg-red-600 hover:text-white transition-colors shadow-lg">
                      <Trash2 size={20} />
                   </button>
                </div>
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-800 text-lg leading-tight">{dish.name}</h3>
                  <div className="text-right">
                    <p className="text-orange-600 font-black">₹{dish.price}</p>
                    {dish.originalPrice && <p className="text-xs text-slate-400 line-through">₹{dish.originalPrice}</p>}
                  </div>
                </div>
                <p className="text-sm text-slate-500 line-clamp-2">{dish.description}</p>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-slate-400 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <Search size={48} className="mx-auto mb-4 opacity-20" />
            <p className="text-lg font-medium">No dishes found matching your search</p>
          </div>
        )}
      </div>

      {/* Edit/Add Modal Overlay */}
      {isEditing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setIsEditing(false)} />
          <div className="relative bg-white w-full max-w-2xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-8 pb-0 flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-slate-800">{currentDish ? 'Refine Dish' : 'New Dish'}</h2>
                <p className="text-slate-500">Shape your restaurant's culinary offerings</p>
              </div>
              <button onClick={() => setIsEditing(false)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                <X size={24} className="text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-8 space-y-6 overflow-y-auto max-h-[70vh]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Dish Name</label>
                  <input
                    required
                    type="text"
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 text-slate-800"
                    placeholder="e.g. Paneer Tikka Masala"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Category</label>
                  <select
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 text-slate-800"
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Price (₹)</label>
                  <input
                    required
                    type="number"
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 text-slate-800"
                    placeholder="250"
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Original Price (optional)</label>
                  <input
                    type="number"
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 text-slate-800"
                    placeholder="299"
                    value={formData.originalPrice}
                    onChange={e => setFormData({ ...formData, originalPrice: e.target.value })}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Image URL</label>
                  <div className="relative">
                    <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                    <input
                      required
                      type="url"
                      className="w-full pl-12 pr-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 text-slate-800"
                      placeholder="https://images.unsplash.com/..."
                      value={formData.image}
                      onChange={e => setFormData({ ...formData, image: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-bold text-slate-700 ml-1">Description</label>
                  <textarea
                    required
                    rows="3"
                    className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 text-slate-800 resize-none"
                    placeholder="Describe the flavors..."
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div className="flex items-center gap-3 md:col-span-2">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, isVeg: !formData.isVeg })}
                    className={`relative w-14 h-7 rounded-full transition-colors flex items-center ${formData.isVeg ? 'bg-green-500' : 'bg-red-500'}`}
                  >
                    <div className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-transform transform ${formData.isVeg ? 'translate-x-8' : 'translate-x-1'}`} />
                  </button>
                  <span className="text-sm font-bold text-slate-700">
                    {formData.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}
                  </span>
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-3 rounded-2xl font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-10 py-3 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl font-bold shadow-lg shadow-orange-500/20 hover:scale-105 active:scale-95 transition-all"
                >
                  {currentDish ? 'Save Changes' : 'Launch Dish'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
