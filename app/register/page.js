'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { User, Mail, Lock, Loader2, ArrowRight, UtensilsCrossed, AlertCircle, ShieldCheck } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function RegisterPage() {
  const router = useRouter();
  const { addToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await res.json();

      if (res.ok) {
        addToast('Welcome to the Fiesta! You can now log in.', 'success');
        router.push('/login');
      } else {
        setError(data.error || 'Registration failed');
        addToast(data.error || 'Registration failed', 'error');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-lg">
        {/* Logo Section */}
        <div className="text-center mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <Link href="/" className="inline-flex items-center gap-3 group">
            <div className="w-12 h-12 bg-orange-600 rounded-2xl flex items-center justify-center shadow-xl shadow-orange-100 group-hover:rotate-12 transition-transform duration-500">
              <UtensilsCrossed size={24} className="text-white" />
            </div>
            <span className="font-black text-3xl tracking-tighter text-slate-900 italic">
              Foodie<span className="text-orange-600">Fiesta</span>
            </span>
          </Link>
          <p className="text-slate-500 font-medium mt-4">Join our culinary community and start ordering!</p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-[3rem] shadow-2xl shadow-slate-200/60 p-10 lg:p-14 border border-slate-100 relative overflow-hidden animate-in zoom-in duration-500">
          {/* Decorative gradients */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-100/40 rounded-full blur-3xl opacity-50" />
          <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-orange-100/40 rounded-full blur-3xl opacity-50" />

          {error && (
            <div className="mb-8 p-5 bg-rose-50 border border-rose-100 rounded-[1.5rem] flex items-start gap-4 animate-in fade-in slide-in-from-top-2">
              <AlertCircle size={20} className="text-rose-500 shrink-0 mt-0.5" />
              <p className="text-sm font-bold text-rose-600 leading-relaxed">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={18} />
                  <input
                    required
                    type="text"
                    placeholder="John Doe"
                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-bold transition-all"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={18} />
                  <input
                    required
                    type="email"
                    placeholder="john@example.com"
                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-bold transition-all"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={18} />
                  <input
                    required
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-bold transition-all"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 ml-1">Confirm Password</label>
                <div className="relative group">
                  <ShieldCheck className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-orange-500 transition-colors" size={18} />
                  <input
                    required
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-transparent rounded-[1.5rem] focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-bold transition-all"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  />
                </div>
              </div>
            </div>

            <button
              disabled={loading}
              type="submit"
              className="w-full bg-slate-900 text-white py-5 rounded-[1.5rem] font-black text-xs uppercase tracking-[0.2em] hover:bg-orange-600 shadow-xl shadow-slate-200 active:scale-[0.98] transition-all flex items-center justify-center gap-3 disabled:opacity-70 disabled:pointer-events-none mt-6"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={20} />
                  Creating Account...
                </>
              ) : (
                <>
                  Create Account
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </form>

          <div className="mt-12 pt-8 border-t border-slate-50 text-center relative z-10">
            <p className="text-slate-400 font-bold text-sm">
              Already a member of the fiesta?{' '}
              <Link href="/login" className="text-orange-600 hover:text-orange-700 ml-1">
                Sign in here
              </Link>
            </p>
          </div>
        </div>

        {/* Footer info */}
        <div className="mt-10 flex flex-col items-center gap-2">
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-300">
            BY JOINING YOU AGREE TO OUR TERMS & POLICIES
            </p>
            <div className="flex gap-4 opacity-30 grayscale items-center">
                 <div className="w-8 h-8 bg-slate-400 rounded-full" />
                 <div className="w-8 h-8 bg-slate-400 rounded-full" />
                 <div className="w-8 h-8 bg-slate-400 rounded-full" />
            </div>
        </div>
      </div>
    </div>
  );
}
