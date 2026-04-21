'use client';
import { useState } from 'react';
import OrdersDashboard from './OrdersDashboard';
import AdminMenuManager from './AdminMenuManager';
import { ShoppingBag, UtensilsCrossed } from 'lucide-react';

export default function AdminLayout() {
  const [activeTab, setActiveTab] = useState('orders');

  return (
    <div className="space-y-8">
      {/* Tab Navigation */}
      <div className="flex p-1.5 bg-slate-200/50 backdrop-blur-sm rounded-2xl w-fit">
        <button
          onClick={() => setActiveTab('orders')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${
            activeTab === 'orders'
              ? 'bg-white text-orange-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <ShoppingBag size={18} />
          Orders
        </button>
        <button
          onClick={() => setActiveTab('menu')}
          className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold transition-all ${
            activeTab === 'menu'
              ? 'bg-white text-orange-600 shadow-sm'
              : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          <UtensilsCrossed size={18} />
          Menu Items
        </button>
      </div>

      {/* Content Area */}
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-500">
        {activeTab === 'orders' ? <OrdersDashboard /> : <AdminMenuManager />}
      </div>
    </div>
  );
}
