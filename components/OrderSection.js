'use client';
import { useState } from 'react';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import { useSession } from 'next-auth/react';
import Link from 'next/link';

export default function OrderSection() {
  const { data: session, status } = useSession();
  const { items, totalPrice, clearCart } = useCart();
  const { addToast } = useToast();
  
  const [formData, setFormData] = useState({
    name: '', phone: '', address: '', notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [simulationMode, setSimulationMode] = useState('success'); // 'success' or 'failure'

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!session) {
      addToast('Please login to place an order', 'error');
      return;
    }

    if (items.length === 0) {
      addToast('Your cart is empty', 'error');
      return;
    }

    if (!formData.name.trim() || !formData.phone.trim() || !formData.address.trim()) {
      addToast('Please fill in all required fields', 'error');
      return;
    }

    setSubmitting(true);
    
    try {
      // 1. Create Order
      const orderRes = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map(item => ({
            dishId: item.id,
            name: item.name,
            quantity: item.qty,
            price: item.price,
          })),
          totalAmount: totalPrice,
          deliveryAddress: formData,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderData.message || 'Failed to place order');

      // 2. Simulate Payment Verification
      addToast(simulationMode === 'failure' ? 'Simulating payment failure...' : 'Order created! Verifying payment...', 'info');
      
      const paymentRes = await fetch('/api/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderId: orderData._id,
          paymentId: `PAY-${Math.random().toString(36).substr(2, 9).toUpperCase()}`,
          simulateFailure: simulationMode === 'failure' // Pass the flag to backend if supported
        }),
      });

      const paymentData = await paymentRes.json();
      if (!paymentRes.ok) throw new Error(paymentData.message || 'Payment verification failed');

      // Success
      clearCart();
      setOrderDetails(paymentData.order);
      addToast('Payment success! Order confirmed. 🎊', 'success');
    } catch (error) {
      addToast(error.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (status === 'loading') {
    return (
      <section className="py-20 lg:py-28 text-center">
        <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-500">Checking session...</p>
      </section>
    );
  }

  if (!session) {
    return (
      <section className="py-20 lg:py-28 bg-gradient-to-br from-orange-50/30 via-white to-red-50/30 min-h-[60vh] flex items-center">
        <div className="max-w-md mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl text-orange-600">🔒</span>
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Login Required</h2>
          <p className="text-gray-600 mb-8">
            You need to be logged in to place orders and track your food fiesta!
          </p>
          <Link
            href="/login"
            className="inline-block w-full px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold shadow-xl hover:shadow-orange-500/40 transition-all"
          >
            Sign In to Continue
          </Link>
        </div>
      </section>
    );
  }

  if (orderDetails) {
    return (
      <section id="order" className="py-20 lg:py-28 bg-gradient-to-br from-green-50 to-emerald-50">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-[2rem] shadow-2xl border border-emerald-100 p-8 lg:p-12 text-center animate-fade-in-up">
            <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce-in">
              <span className="text-5xl">✅</span>
            </div>
            <h2 className="text-4xl font-black text-gray-900 mb-2">Order Confirmed!</h2>
            <p className="text-gray-500 mb-8 font-medium">Order ID: <span className="text-emerald-600 font-bold">#{orderDetails._id.slice(-8).toUpperCase()}</span></p>
            
            <div className="bg-gray-50 rounded-2xl p-6 mb-8 text-left space-y-4">
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <span className="text-gray-500 font-semibold">Status</span>
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-wider">{orderDetails.status}</span>
              </div>
              <div className="flex justify-between border-b border-gray-100 pb-3">
                <span className="text-gray-500 font-semibold">Total Paid</span>
                <span className="text-gray-900 font-bold">₹{orderDetails.totalAmount}</span>
              </div>
              <div>
                <span className="block text-gray-500 font-semibold mb-2">Delivery To</span>
                <p className="text-sm text-gray-700 leading-relaxed italic">{orderDetails.deliveryAddress.address}</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setOrderDetails(null)}
                className="flex-1 px-8 py-4 rounded-2xl bg-white border-2 border-gray-100 text-gray-600 font-bold hover:bg-gray-50 transition-all"
              >
                Order More
              </button>
              <Link
                href="/menu"
                className="flex-1 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 text-white font-bold shadow-xl shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all"
              >
                Back to Feast
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="order" className="py-20 lg:py-28 bg-gradient-to-br from-orange-50/30 via-white to-red-50/30">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 text-sm font-semibold mb-4">
            Order Now
          </span>
          <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-4">
            Fast & <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Free</span> Delivery
          </h2>
          <p className="text-lg text-gray-500">Fill in your details and we&apos;ll bring the feast to your doorstep</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 lg:p-10">
          {/* Cart summary if items exist */}
          {items.length > 0 ? (
            <div className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 border border-orange-100">
              <div className="flex items-center justify-between mb-4">
                <span className="text-sm font-black text-gray-900 uppercase tracking-widest">🛒 Your Feast</span>
                <span className="text-2xl font-black text-orange-600">₹{totalPrice}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {items.map(item => (
                  <span key={item.id} className="inline-flex items-center px-4 py-2 rounded-xl bg-white text-xs font-bold text-gray-700 shadow-sm border border-orange-100">
                    <span className="w-5 h-5 flex items-center justify-center bg-orange-100 text-orange-700 rounded-lg mr-2 text-[10px]">{item.qty}×</span>
                    {item.name}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="mb-8 p-8 rounded-2xl bg-gray-50 border-2 border-dashed border-gray-200 text-center">
              <p className="text-gray-500 font-medium mb-4">Your cart is feeling a bit light...</p>
              <Link href="/menu" className="text-orange-500 font-bold hover:underline">Go add some spicy treats! 🌶️</Link>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-1">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Recipient Name *</label>
              <input
                type="text" name="name" value={formData.name} onChange={handleChange}
                placeholder="Who are we feeding?"
                className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none text-gray-700 font-medium transition-all"
                required
              />
            </div>
            <div className="md:col-span-1">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
              <input
                type="tel" name="phone" value={formData.phone} onChange={handleChange}
                placeholder="For delivery updates"
                className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none text-gray-700 font-medium transition-all"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Delivery Address *</label>
              <textarea
                name="address" value={formData.address} onChange={handleChange}
                placeholder="Type your complete delivery address here..."
                rows={3}
                className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none text-gray-700 font-medium transition-all resize-none"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Kitchen Notes</label>
              <textarea
                name="notes" value={formData.notes} onChange={handleChange}
                placeholder="Any special requests? (e.g. less spicy, extra chutney, gate code)"
                rows={2}
                className="w-full px-5 py-4 rounded-xl bg-gray-50 border border-gray-100 focus:border-orange-400 focus:ring-4 focus:ring-orange-100 outline-none text-gray-700 font-medium transition-all resize-none"
              />
            </div>
          </div>

          <div className="mt-10 p-6 rounded-[2rem] bg-slate-900 text-white shadow-2xl relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10">
               <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
            </div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse"></span>
                <p className="text-[10px] font-black uppercase tracking-widest text-orange-500">Demo Environment</p>
              </div>
              <h4 className="text-sm font-bold mb-3">Payment Simulation Mode</h4>
              <div className="flex p-1 bg-white/10 rounded-xl w-fit">
                <button
                  type="button"
                  onClick={() => setSimulationMode('success')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    simulationMode === 'success' ? 'bg-orange-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Always Succeed
                </button>
                <button
                  type="button"
                  onClick={() => setSimulationMode('failure')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                    simulationMode === 'failure' ? 'bg-red-500 text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Simulate Failure
                </button>
              </div>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting || items.length === 0}
            className="w-full mt-6 py-5 rounded-2xl bg-gradient-to-r from-orange-500 via-red-500 to-red-600 text-white font-black text-xl shadow-2xl shadow-orange-500/40 hover:shadow-orange-500/60 hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-3 group"
          >
            {submitting ? (
              <>
                <div className="w-6 h-6 border-[3px] border-white/30 border-t-white rounded-full animate-spin" />
                {simulationMode === 'failure' ? 'Testing Error Handling...' : 'Processing Fiesta...'}
              </>
            ) : (
              <>
                Confirm & Pay ₹{totalPrice}
                <span className="group-hover:translate-x-1 transition-transform">🚀</span>
              </>
            )}
          </button>
          
          <p className="text-center text-xs text-gray-400 mt-6 font-medium italic">
            {simulationMode === 'failure' 
              ? '🚨 Warning: Failure simulation active. Checkout will error out.'
              : '✨ Smooth sailing: Payment will be auto-verified instantly.'}
          </p>
        </form>
      </div>
    </section>
  );
}
