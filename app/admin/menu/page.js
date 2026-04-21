'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/context/ToastContext';
import { 
  Plus, 
  Edit2, 
  Trash2, 
  Search, 
  X, 
  Check, 
  Loader2, 
  Image as ImageIcon,
  ChefHat,
  Tag,
  Clock,
  LayoutGrid,
  Filter
} from 'lucide-react';

const CATEGORIES = ['Indian', 'Chinese', 'Italian', 'Bestseller', 'Trending', 'Desert', 'Beverage'];

export default function AdminMenuPage() {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [currentDish, setCurrentDish] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const { addToast } = useToast();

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
      addToast('Error loading menu', 'error');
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
        addToast(`Ish ${currentDish ? 'updated' : 'added'} successfully`, 'success');
        setIsEditing(false);
        setCurrentDish(null);
        fetchDishes();
        resetForm();
      } else {
        const err = await res.json();
        addToast(err.error || 'Operation failed', 'error');
      }
    } catch (error) {
      addToast('Network error', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this dish?')) return;

    try {
      const res = await fetch(`/api/admin/menu/${id}`, { method: 'DELETE' });
      if (res.ok) {
        addToast('Dish deleted', 'success');
        fetchDishes();
      }
    } catch (error) {
      addToast('Delete failed', 'error');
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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 font-sans">
      {/* Header Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Menu <span className="text-orange-500">Manager</span>
          </h1>
          <p className="text-slate-500 font-medium">Curate and refine your restaurant's digital kitchen.</p>
        </div>
        <button
          onClick={() => { resetForm(); setCurrentDish(null); setIsEditing(true); }}
          className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3.5 rounded-2xl hover:bg-orange-600 transition-all active:scale-95 font-bold shadow-lg shadow-slate-200"
        >
          <Plus size={20} />
          Add New Dish
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col lg:flex-row gap-4 justify-between">
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search flavor profile..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-100 text-slate-700 font-medium transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
           <div className="flex bg-slate-50 p-1 rounded-2xl border border-slate-100 items-center">
             <LayoutGrid size={16} className="ml-3 text-slate-400" />
             <select className="bg-transparent border-none text-xs font-bold px-4 py-2 pr-8 text-slate-600 focus:ring-0 cursor-pointer">
               <option>All Categories</option>
               {CATEGORIES.map(c => <option key={c}>{c}</option>)}
             </select>
           </div>
        </div>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {loading ? (
          <div className="col-span-full py-20 flex flex-col items-center gap-4 text-slate-400">
            <Loader2 className="w-10 h-10 animate-spin text-orange-500" />
            <p className="font-bold tracking-tight">Synchronizing inventory...</p>
          </div>
        ) : filteredDishes.length > 0 ? (
          filteredDishes.map((dish) => (
            <div key={dish._id} className="group bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all overflow-hidden relative">
              <div className="aspect-[4/3] relative">
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-4 left-4 flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm ${dish.isVeg ? 'bg-white/95 text-emerald-600' : 'bg-white/95 text-rose-600'}`}>
                    {dish.isVeg ? 'Veg' : 'Non-Veg'}
                  </span>
                </div>
                {/* Desktop Hover Overlay */}
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
                   <button onClick={() => startEdit(dish)} className="p-3.5 bg-white text-slate-900 rounded-full hover:bg-orange-600 hover:text-white transition-all shadow-xl active:scale-90">
                      <Edit2 size={20} />
                   </button>
                   <button onClick={() => handleDelete(dish._id)} className="p-3.5 bg-white text-red-600 rounded-full hover:bg-red-600 hover:text-white transition-all shadow-xl active:scale-90">
                      <Trash2 size={20} />
                   </button>
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-bold text-slate-900 text-lg leading-tight group-hover:text-orange-600 transition-colors">{dish.name}</h3>
                </div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-slate-100 rounded-full text-slate-500">
                    <Tag size={10} />
                    {dish.category}
                  </div>
                  <div className="flex items-center gap-1 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 bg-slate-100 rounded-full text-slate-500">
                    <Clock size={10} />
                    {dish.prepTime || '20m'}
                  </div>
                </div>
                <div className="flex items-end justify-between border-t border-slate-50 pt-4 mt-auto">
                    <div>
                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Current Price</p>
                        <p className="text-xl font-black text-slate-900 tracking-tighter">₹{dish.price}</p>
                    </div>
                    {dish.originalPrice && (
                        <p className="text-sm text-slate-400 line-through font-bold mb-1">₹{dish.originalPrice}</p>
                    )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-20 text-center text-slate-400 bg-white rounded-[2rem] border-2 border-dashed border-slate-200">
            <ChefHat size={64} className="mx-auto mb-4 opacity-10" />
            <p className="text-xl font-bold tracking-tight text-slate-900">No dishes found in this category</p>
            <p className="text-sm font-medium mt-1">Try broadening your search or creating a new masterpiece.</p>
          </div>
        )}
      </div>

      {/* Edit/Add Modal Overlay */}
      {isEditing && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-md" onClick={() => setIsEditing(false)} />
          <div className="relative bg-white w-full max-w-2xl rounded-[3rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="bg-slate-900 p-8 text-white relative flex justify-between items-start">
              <div className="relative z-10">
                <span className="text-[10px] font-black uppercase tracking-widest text-orange-500 mb-2 block">Menu Kitchen</span>
                <h2 className="text-4xl font-black tracking-tight">{currentDish ? 'Refine' : 'Add'} <span className="text-orange-500">Dish</span></h2>
              </div>
              <button onClick={() => setIsEditing(false)} className="p-3 hover:bg-white/10 rounded-full transition-colors relative z-10">
                <X size={24} className="text-white" />
              </button>
              {/* Abstract Background element */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
            </div>

            <form onSubmit={handleSubmit} className="p-10 space-y-8 overflow-y-auto max-h-[70vh] no-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-900 uppercase tracking-widest ml-1">Dish Identity</label>
                  <input
                    required
                    type="text"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-bold transition-all"
                    placeholder="e.g. Signature Butter Chicken"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-900 uppercase tracking-widest ml-1">Classification</label>
                  <select
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-bold transition-all cursor-pointer"
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value })}
                  >
                    {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-900 uppercase tracking-widest ml-1">Price Point (₹)</label>
                  <input
                    required
                    type="number"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-black transition-all"
                    placeholder="e.g. 450"
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-900 uppercase tracking-widest ml-1">MSRP (Strike-through)</label>
                  <input
                    type="number"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-black transition-all"
                    placeholder="e.g. 499"
                    value={formData.originalPrice}
                    onChange={e => setFormData({ ...formData, originalPrice: e.target.value })}
                  />
                </div>
                <div className="space-y-3 md:col-span-2">
                  <label className="text-xs font-black text-slate-900 uppercase tracking-widest ml-1">Visual Asset URL</label>
                  <div className="relative group">
                    <ImageIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={20} />
                    <input
                      required
                      type="url"
                      className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-medium transition-all"
                      placeholder="https://images.unsplash.com/..."
                      value={formData.image}
                      onChange={e => setFormData({ ...formData, image: e.target.value })}
                    />
                  </div>
                </div>
                <div className="space-y-3 md:col-span-2">
                  <label className="text-xs font-black text-slate-900 uppercase tracking-widest ml-1">Flavour Description</label>
                  <textarea
                    required
                    rows="3"
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-medium resize-none transition-all"
                    placeholder="Describe the aroma and taste profile..."
                    value={formData.description}
                    onChange={e => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
                <div className="md:col-span-2">
                   <div 
                    onClick={() => setFormData({ ...formData, isVeg: !formData.isVeg })}
                    className={`p-6 rounded-[2rem] border-2 cursor-pointer transition-all flex items-center justify-between group ${
                        formData.isVeg ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'
                    }`}
                   >
                     <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all ${
                            formData.isVeg ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                        }`}>
                           {formData.isVeg ? <Check size={24} /> : <X size={24} />}
                        </div>
                        <div>
                            <p className="font-black text-slate-900 uppercase tracking-widest text-xs">Dietary Preference</p>
                            <p className={`text-lg font-bold ${formData.isVeg ? 'text-emerald-700' : 'text-rose-700'}`}>
                                {formData.isVeg ? 'Vegetarian Dish' : 'Non-Vegetarian Dish'}
                            </p>
                        </div>
                     </div>
                     <div className={`w-12 h-6 rounded-full relative transition-colors ${formData.isVeg ? 'bg-emerald-200' : 'bg-rose-200'}`}>
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${formData.isVeg ? 'translate-x-7' : 'translate-x-1'}`} />
                     </div>
                   </div>
                </div>
              </div>

              <div className="pt-8 flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 px-8 py-5 rounded-[1.5rem] font-black text-slate-400 hover:bg-slate-50 transition-colors uppercase tracking-[0.2em] text-xs"
                >
                  Discard Changes
                </button>
                <button
                  type="submit"
                  className="flex-[2] px-8 py-5 bg-slate-900 text-white rounded-[1.5rem] font-black hover:bg-orange-600 active:scale-95 transition-all shadow-2xl shadow-slate-200 uppercase tracking-[0.2em] text-xs"
                >
                  {currentDish ? 'Finalize Updates' : 'Launch to Menu'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
