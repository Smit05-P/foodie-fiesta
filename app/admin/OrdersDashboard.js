'use client';
import { useState, useEffect } from 'react';
import { useToast } from '@/context/ToastContext';

const STATUS_FLOW = ['pending', 'confirmed', 'preparing', 'shipped', 'delivered', 'cancelled'];

const STATUS_COLORS = {
  pending: 'bg-amber-100 text-amber-700 border-amber-200',
  confirmed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  preparing: 'bg-blue-100 text-blue-700 border-blue-200',
  shipped: 'bg-indigo-100 text-indigo-700 border-indigo-200',
  delivered: 'bg-green-100 text-green-700 border-green-200',
  cancelled: 'bg-rose-100 text-rose-700 border-rose-200',
};

export default function OrdersDashboard() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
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
    // In a real app, we might set up a websocket or polling here
    const interval = setInterval(fetchOrders, 30000); // Refresh every 30s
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

  const filteredOrders = filter === 'all' 
    ? orders 
    : orders.filter(o => o.status === filter);

  // Stats calculation
  const stats = {
    total: orders.length,
    revenue: orders.reduce((sum, o) => o.paymentStatus === 'paid' ? sum + o.totalAmount : sum, 0),
    pending: orders.filter(o => o.status === 'pending').length,
    active: orders.filter(o => ['confirmed', 'preparing', 'shipped'].includes(o.status)).length,
  };

  if (loading && orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="w-10 h-10 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4"></div>
        <p className="text-slate-500 font-medium">Synchronizing orders...</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: 'Total Orders', value: stats.total, icon: '📦', color: 'bg-white' },
          { label: 'Total Revenue', value: `₹${stats.revenue}`, icon: '💰', color: 'bg-white' },
          { label: 'New Orders', value: stats.pending, icon: '🔥', color: 'bg-orange-50' },
          { label: 'In Progress', value: stats.active, icon: '⚡', color: 'bg-white' },
        ].map((stat, i) => (
          <div key={i} className={`${stat.color} p-6 rounded-3xl shadow-sm border border-slate-200 flex items-center justify-between`}>
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{stat.label}</p>
              <h3 className="text-2xl font-black text-slate-900">{stat.value}</h3>
            </div>
            <span className="text-3xl">{stat.icon}</span>
          </div>
        ))}
      </div>

      {/* Filters & Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex bg-white p-1 rounded-2xl border border-slate-200 shadow-sm overflow-x-auto no-scrollbar">
          {['all', ...STATUS_FLOW].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                filter === s 
                  ? 'bg-slate-900 text-white shadow-lg' 
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <button 
          onClick={fetchOrders}
          className="p-3 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-orange-500 transition-colors shadow-sm"
          title="Refresh Data"
        >
          🔄
        </button>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-100">
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Order Info</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Customer</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Items</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Total</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-xs font-black text-slate-400 uppercase tracking-widest">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredOrders.length > 0 ? filteredOrders.map((order) => (
                <tr key={order._id} className="hover:bg-slate-50/50 transition-colors group">
                  <td className="px-6 py-5">
                    <p className="font-bold text-slate-900 text-sm">#{order._id.slice(-6).toUpperCase()}</p>
                    <p className="text-[10px] text-slate-400 font-medium">{new Date(order.createdAt).toLocaleString()}</p>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-bold text-slate-800 text-sm">{order.deliveryAddress.name}</p>
                    <p className="text-xs text-slate-500 font-medium">{order.deliveryAddress.phone}</p>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex -space-x-2">
                      {order.items.slice(0, 3).map((item, idx) => (
                        <div 
                          key={idx} 
                          className="w-8 h-8 rounded-full bg-orange-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-orange-600 shadow-sm"
                          title={`${item.name} x ${item.quantity}`}
                        >
                          {item.name[0]}
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <div className="w-8 h-8 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[10px] font-bold text-slate-500">
                          +{order.items.length - 3}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <p className="font-black text-slate-900 text-sm">₹{order.totalAmount}</p>
                    <p className={`text-[10px] font-bold uppercase ${order.paymentStatus === 'paid' ? 'text-emerald-500' : 'text-amber-500'}`}>
                      {order.paymentStatus}
                    </p>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider border ${STATUS_COLORS[order.status]}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex gap-2">
                      {STATUS_FLOW.map((s, idx) => {
                        const currentIdx = STATUS_FLOW.indexOf(order.status);
                        const isNext = idx === currentIdx + 1;
                        if (!isNext && s !== 'cancelled') return null;
                        if (order.status === 'delivered' || order.status === 'cancelled') return null;

                        return (
                          <button
                            key={s}
                            onClick={() => updateStatus(order._id, s)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all ${
                              s === 'cancelled' 
                                ? 'border border-rose-200 text-rose-500 hover:bg-rose-50'
                                : 'bg-slate-900 text-white hover:bg-orange-500 shadow-md'
                            }`}
                          >
                            {s === 'cancelled' ? 'Cancel' : s}
                          </button>
                        );
                      })}
                      {(order.status === 'delivered' || order.status === 'cancelled') && (
                        <span className="text-xs font-bold text-slate-300 italic">Archived</span>
                      )}
                    </div>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="6" className="px-6 py-20 text-center">
                    <p className="text-slate-400 font-medium italic">No orders found matching the filter</p>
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
