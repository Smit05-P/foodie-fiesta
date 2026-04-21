'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/context/ToastContext';
import { 
  Search, 
  Filter, 
  RefreshCw, 
  Clock, 
  CheckCircle2, 
  Truck, 
  Timer, 
  XCircle,
  MoreVertical,
  ChevronRight,
  Package,
  User as UserIcon,
  Phone,
  Calendar
} from 'lucide-react';

const STATUS_FLOW = ['pending', 'confirmed', 'preparing', 'shipped', 'delivered', 'cancelled'];

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: 'bg-amber-50 text-amber-600 border-amber-100', icon: Clock },
  confirmed: { label: 'Confirmed', color: 'bg-emerald-50 text-emerald-600 border-emerald-100', icon: CheckCircle2 },
  preparing: { label: 'Preparing', color: 'bg-blue-50 text-blue-600 border-blue-100', icon: Timer },
  shipped: { label: 'Shipped', color: 'bg-indigo-50 text-indigo-600 border-indigo-100', icon: Truck },
  delivered: { label: 'Delivered', color: 'bg-green-50 text-green-600 border-green-100', icon: CheckCircle2 },
  cancelled: { label: 'Cancelled', color: 'bg-rose-50 text-rose-600 border-rose-100', icon: XCircle },
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const { addToast } = useToast();

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/orders');
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setOrders(data);
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
    const interval = setInterval(fetchOrders, 30000);
    return () => clearInterval(interval);
  }, []);

  const updateStatus = async (orderId, newStatus) => {
    try {
      const res = await fetch(`/api/admin/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.message);
      }

      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, status: newStatus } : o));
      addToast(`Order updated to ${newStatus}`, 'success');
    } catch (error) {
      addToast(error.message, 'error');
    }
  };

  const filteredOrders = orders.filter(o => {
    const matchesFilter = filter === 'all' || o.status === filter;
    const matchesSearch = o._id.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          o.deliveryAddress.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          o.deliveryAddress.phone.includes(searchQuery);
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Orders <span className="text-orange-500">Management</span>
          </h1>
          <p className="text-slate-500 font-medium font-sans">Track and fulfill customer orders in real-time.</p>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={fetchOrders}
            className={`p-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-orange-500 transition-all shadow-sm ${loading ? 'animate-spin' : ''}`}
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </div>

      {/* Filters & Search */}
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col lg:flex-row gap-4 justify-between">
        <div className="flex bg-slate-50 p-1 rounded-2xl w-fit overflow-x-auto no-scrollbar">
          {['all', ...STATUS_FLOW].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                filter === s 
                  ? 'bg-white text-orange-600 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-2xl w-full lg:w-80 border border-transparent focus-within:border-orange-200 focus-within:bg-white transition-all">
          <Search size={18} className="text-slate-400" />
          <input 
            type="text" 
            placeholder="Search by ID, name or phone..." 
            className="bg-transparent border-none text-sm focus:ring-0 placeholder:text-slate-400 w-full font-sans"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden font-sans">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Order</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Details</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Payment</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {filteredOrders.map((order) => {
                const config = STATUS_CONFIG[order.status];
                return (
                  <tr key={order._id} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-600">
                          <Package size={20} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900 text-sm">#{order._id.slice(-6).toUpperCase()}</p>
                          <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
                            <Calendar size={10} />
                            {new Date(order.createdAt).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-800 text-sm flex items-center gap-1">
                          <UserIcon size={14} className="text-slate-400" />
                          {order.deliveryAddress.name}
                        </span>
                        <span className="text-xs text-slate-500 font-medium flex items-center gap-1">
                          <Phone size={14} className="text-slate-400" />
                          {order.deliveryAddress.phone}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="text-xs space-y-1">
                        <p className="font-medium text-slate-600">
                          <span className="font-bold text-slate-900">{order.items.length} items</span> — ₹{order.totalAmount}
                        </p>
                        <p className="text-slate-400 italic truncate max-w-[150px]">{order.deliveryAddress.address}</p>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest border ${config.color}`}>
                        <config.icon size={12} />
                        {config.label}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex flex-col">
                        <span className={`text-[10px] font-black uppercase tracking-widest ${order.paymentStatus === 'paid' ? 'text-emerald-600' : 'text-amber-600'}`}>
                          {order.paymentStatus}
                        </span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase">VIA STRIPE SIM</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex justify-end gap-2">
                        {STATUS_FLOW.map((s, idx) => {
                          const currentIdx = STATUS_FLOW.indexOf(order.status);
                          const isNext = idx === currentIdx + 1;
                          if (!isNext && s !== 'cancelled') return null;
                          if (order.status === 'delivered' || order.status === 'cancelled') return null;

                          return (
                            <button
                              key={s}
                              onClick={() => updateStatus(order._id, s)}
                              className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                s === 'cancelled' 
                                  ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                                  : 'bg-slate-900 text-white hover:bg-orange-600 shadow-md shadow-slate-200'
                              }`}
                            >
                              {s === 'cancelled' ? 'Cancel' : `Mark ${s}`}
                            </button>
                          );
                        })}
                        {(order.status === 'delivered' || order.status === 'cancelled') && (
                          <div className="flex items-center gap-1 text-slate-300">
                            <CheckCircle2 size={16} />
                            <span className="text-[10px] font-black uppercase tracking-widest">Archived</span>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredOrders.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-6 py-32 text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Package size={48} className="text-slate-100" />
                      <p className="text-slate-400 font-bold italic">No orders match your current filters.</p>
                      <button onClick={() => {setFilter('all'); setSearchQuery('');}} className="text-orange-600 text-xs font-bold underline">Clear all filters</button>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
