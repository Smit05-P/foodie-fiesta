'use client';

import { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  Clock,
  ExternalLink
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardStats() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch('/api/admin/stats');
        const result = await res.json();
        setData(result);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-32 bg-white rounded-2xl animate-pulse shadow-sm border border-slate-100"></div>
          ))}
        </div>
        <div className="h-96 bg-white rounded-2xl animate-pulse shadow-sm border border-slate-100"></div>
      </div>
    );
  }

  const { metrics, chartData, recentOrders } = data || {};

  const stats = [
    { 
      label: 'Total Revenue', 
      value: `₹${metrics?.totalRevenue?.toLocaleString()}`, 
      icon: DollarSign, 
      color: 'bg-emerald-50 text-emerald-600',
      trend: '+12.5%',
      isUp: true
    },
    { 
      label: 'Total Orders', 
      value: metrics?.totalOrders, 
      icon: ShoppingBag, 
      color: 'bg-blue-50 text-blue-600',
      trend: '+8.2%',
      isUp: true
    },
    { 
      label: 'Total Customers', 
      value: metrics?.totalUsers, 
      icon: Users, 
      color: 'bg-violet-50 text-violet-600',
      trend: '+5.4%',
      isUp: true
    },
    { 
      label: 'Menu Items', 
      value: metrics?.activeMenuItems, 
      icon: TrendingUp, 
      color: 'bg-orange-50 text-orange-600',
      trend: '0%',
      isUp: true
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start mb-4">
              <div className={`p-3 rounded-2xl ${stat.color} group-hover:scale-110 transition-transform`}>
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${
                stat.isUp ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'
              }`}>
                {stat.isUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.trend}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500 mb-1">{stat.label}</p>
              <h3 className="text-2xl font-black text-slate-900 tracking-tight">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Main Charts Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sales Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900">Sales Overview</h3>
              <p className="text-sm text-slate-500">Revenue trends for the last 7 days</p>
            </div>
            <select className="bg-slate-50 border-none text-xs font-bold rounded-lg px-3 py-2 text-slate-600 focus:ring-orange-500">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f97316" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="date" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}}
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 12}}
                  tickFormatter={(value) => `₹${value}`}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#f97316" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-900">Recent Orders</h3>
            <Link href="/admin/orders" className="text-orange-600 hover:text-orange-700 text-xs font-bold flex items-center gap-1 group">
              View All <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
          <div className="space-y-6">
            {recentOrders?.map((order, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-orange-50 group-hover:text-orange-600 transition-colors">
                  <Clock size={18} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-900 truncate">Order #{order._id.slice(-6).toUpperCase()}</p>
                  <p className="text-xs text-slate-500 truncate">{order.userId?.name || 'Guest User'}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-slate-900">₹{order.totalAmount}</p>
                  <p className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full inline-block ${
                    order.status === 'delivered' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
                  }`}>
                    {order.status}
                  </p>
                </div>
              </div>
            ))}
            {(!recentOrders || recentOrders.length === 0) && (
              <div className="text-center py-8">
                <ShoppingBag className="mx-auto text-slate-200 mb-2" size={32} />
                <p className="text-sm text-slate-400">No orders yet</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
