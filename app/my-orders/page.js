'use client';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { redirect } from 'next/navigation';
import { Clock, MapPin, CheckCircle2, Package, Truck, Utensils, AlertCircle, RefreshCw } from 'lucide-react';
import Link from 'next/link';

const STATUS_ICONS = {
  pending: <Clock className="text-amber-500" />,
  confirmed: <CheckCircle2 className="text-blue-500" />,
  preparing: <Utensils className="text-orange-500" />,
  shipped: <Truck className="text-purple-500" />,
  delivered: <Package className="text-green-500" />,
  cancelled: <AlertCircle className="text-red-500" />,
};

const STATUS_LABELS = {
  pending: 'Finding Chef',
  confirmed: 'Order Accepted',
  preparing: 'Cooking Now',
  shipped: 'On the Way',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export default function MyOrdersPage() {
  const { data: session, status } = useSession();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isPolling, setIsPolling] = useState(false);

  useEffect(() => {
    if (status === 'unauthenticated') {
      redirect('/login?callbackUrl=/my-orders');
    }
    if (status === 'authenticated') {
      fetchOrders();
    }
  }, [status]);

  // Polling for active orders
  useEffect(() => {
    let interval;
    const activeOrders = orders.some(o => !['delivered', 'cancelled'].includes(o.status));
    
    if (activeOrders) {
      interval = setInterval(() => {
        setIsPolling(true);
        fetchOrders(false);
      }, 15000); // 15 seconds
    }

    return () => clearInterval(interval);
  }, [orders]);

  const fetchOrders = async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      const res = await fetch('/api/orders');
      const data = await res.json();
      if (res.ok) setOrders(data);
    } catch (error) {
      console.error('Failed to fetch orders');
    } finally {
      if (showLoading) setLoading(false);
      setIsPolling(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center bg-slate-50">
        <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-slate-500 font-bold animate-pulse">Retrieving your food journey...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-4xl font-black text-slate-800 mb-2">My <span className="text-orange-500">Orders</span></h1>
            <p className="text-slate-500">Track and manage your delicious cravings</p>
          </div>
          {isPolling && (
            <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-slate-400">
               <RefreshCw size={12} className="animate-spin" />
               Live Update
            </div>
          )}
        </div>

        {orders.length === 0 ? (
          <div className="bg-white rounded-[2rem] p-12 text-center shadow-xl shadow-slate-200/50 border border-slate-100">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package size={40} className="text-orange-500" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">No orders found yet</h2>
            <p className="text-slate-500 mb-8">Your stomach called... it's feeling empty!</p>
            <Link href="/menu" className="inline-flex items-center justify-center px-8 py-4 bg-orange-500 text-white rounded-2xl font-black shadow-lg shadow-orange-500/30 hover:scale-105 transition-all">
              Go to Menu
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => (
              <div 
                key={order._id}
                className="bg-white rounded-[2rem] p-6 md:p-8 shadow-xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden group hover:border-orange-200 transition-colors"
              >
                {/* Status Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-50">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-slate-50 rounded-xl">
                      {STATUS_ICONS[order.status]}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Order Status</p>
                      <p className="text-lg font-black text-slate-800">{STATUS_LABELS[order.status]}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Order ID</p>
                    <p className="font-mono text-sm text-slate-600">#{order._id.slice(-8).toUpperCase()}</p>
                  </div>
                </div>

                {/* Items List */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-6">
                  <div>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Items Ordered</h3>
                    <div className="space-y-3">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-sm">
                          <span className="text-slate-700 font-medium">
                            <span className="text-orange-500 font-bold">{item.quantity}x</span> {item.name}
                          </span>
                          <span className="text-slate-500 font-bold">₹{item.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-50 flex justify-between items-center">
                      <span className="font-black text-slate-800">Total Paid</span>
                      <span className="text-2xl font-black text-orange-600">₹{order.totalAmount}</span>
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <div className="bg-slate-50/50 rounded-2xl p-6 border border-slate-100">
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Delivery Details</h3>
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <MapPin size={18} className="text-slate-400 shrink-0 mt-1" />
                        <div>
                          <p className="text-sm font-bold text-slate-800">{order.deliveryAddress.name}</p>
                          <p className="text-xs text-slate-500 leading-relaxed">{order.deliveryAddress.address}</p>
                          <p className="text-xs font-bold text-slate-500 mt-1">{order.deliveryAddress.phone}</p>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <Clock size={18} className="text-slate-400 shrink-0 mt-1" />
                        <div>
                          <p className="text-xs text-slate-500 uppercase font-black tracking-tighter">Ordered On</p>
                          <p className="text-sm font-bold text-slate-700">
                            {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tracking Progress Mockup */}
                {!['cancelled', 'delivered'].includes(order.status) && (
                   <div className="mt-8 pt-6 border-t border-slate-50">
                      <div className="flex justify-between mb-4">
                         {['pending', 'confirmed', 'preparing', 'shipped', 'delivered'].map((s, i) => {
                            const steps = ['pending', 'confirmed', 'preparing', 'shipped', 'delivered'];
                            const currentIdx = steps.indexOf(order.status);
                            const stepIdx = steps.indexOf(s);
                            const isActive = stepIdx <= currentIdx;
                            return (
                               <div key={s} className="flex flex-col items-center">
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${isActive ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/30' : 'bg-slate-100 text-slate-300'}`}>
                                     {stepIdx < currentIdx ? <CheckCircle2 size={16} /> : i + 1}
                                  </div>
                               </div>
                            )
                         })}
                      </div>
                      <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                         <div 
                           className="h-full bg-gradient-to-r from-orange-400 to-orange-600 transition-all duration-1000" 
                           style={{ width: `${(Math.max(0, ['pending', 'confirmed', 'preparing', 'shipped', 'delivered'].indexOf(order.status)) / 4) * 100}%` }}
                         />
                      </div>
                   </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
