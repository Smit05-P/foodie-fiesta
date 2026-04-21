'use client';

import { useState, useEffect } from 'react';
import { useToast } from '@/context/ToastContext';
import { 
  Users, 
  Search, 
  ShieldCheck, 
  User, 
  MoreHorizontal, 
  Mail, 
  Calendar,
  Lock,
  Unlock,
  Loader2,
  Filter,
  ArrowUpDown
} from 'lucide-react';

export default function AdminUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const { addToast } = useToast();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch('/api/admin/users');
      const data = await res.json();
      if (res.ok) setUsers(data);
    } catch (error) {
      addToast('Error loading users', 'error');
    } finally {
      setLoading(false);
    }
  };

  const toggleRole = async (userId, currentRole) => {
    const newRole = currentRole === 'admin' ? 'user' : 'admin';
    try {
      const res = await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, role: newRole }),
      });

      if (res.ok) {
        addToast(`Role updated to ${newRole}`, 'success');
        fetchUsers();
      } else {
        const err = await res.json();
        addToast(err.error || 'Update failed', 'error');
      }
    } catch (error) {
      addToast('Network error', 'error');
    }
  };

  const filteredUsers = users.filter(u => 
    u.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    u.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Identity <span className="text-orange-500">Access</span>
          </h1>
          <p className="text-slate-500 font-medium">Manage user permissions and system security.</p>
        </div>
        <div className="flex bg-orange-50 px-6 py-3 rounded-2xl border border-orange-100 gap-4 items-center">
            <div className="flex flex-col items-center">
                <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest leading-none">Total Active</span>
                <span className="text-2xl font-black text-orange-600">{users.length}</span>
            </div>
            <div className="w-px h-8 bg-orange-200" />
            <div className="flex flex-col items-center">
                <span className="text-[10px] font-black text-orange-400 uppercase tracking-widest leading-none">Admins</span>
                <span className="text-2xl font-black text-orange-600">{users.filter(u => u.role === 'admin').length}</span>
            </div>
        </div>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-3xl border border-slate-100 shadow-sm flex flex-col lg:flex-row gap-4 justify-between">
        <div className="relative w-full lg:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name or email..."
            className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-transparent rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-100 text-slate-700 font-medium transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
           <button className="flex items-center gap-2 px-6 py-3 bg-slate-50 text-slate-600 font-bold rounded-2xl border border-slate-100 hover:bg-white hover:border-orange-200 transition-all text-sm">
                <Filter size={16} />
                Filters
           </button>
           <button className="p-3 bg-slate-50 text-slate-600 rounded-2xl border border-slate-100 hover:bg-white hover:border-orange-200 transition-all">
                <ArrowUpDown size={20} />
           </button>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Profile</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Contact Metadata</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Access Role</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Joined</th>
                <th className="px-8 py-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr>
                  <td colSpan="5" className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center gap-4">
                      <Loader2 className="w-10 h-10 animate-spin text-orange-500" />
                      <p className="font-bold text-slate-400 tracking-tight">Accessing core directories...</p>
                    </div>
                  </td>
                </tr>
              ) : filteredUsers.length > 0 ? (
                filteredUsers.map((user) => (
                  <tr key={user._id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400 overflow-hidden shrink-0 group-hover:border-orange-200 transition-all">
                          {user.image ? (
                            <img src={user.image} alt={user.name} className="w-full h-full object-cover" />
                          ) : (
                            <User size={20} />
                          )}
                        </div>
                        <div>
                          <p className="font-black text-slate-900 leading-tight">{user.name || 'Anonymous User'}</p>
                          <p className="text-xs font-bold text-slate-400">UID: {user._id.slice(-8)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 text-slate-600 font-medium">
                        <Mail size={14} className="text-slate-400" />
                        {user.email}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider ${
                        user.role === 'admin' 
                          ? 'bg-orange-100 text-orange-700 border border-orange-200 shadow-sm' 
                          : 'bg-slate-100 text-slate-600 border border-slate-200'
                      }`}>
                        {user.role === 'admin' ? <ShieldCheck size={14} /> : <User size={14} />}
                        {user.role || 'user'}
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-2 text-slate-500 font-bold text-sm">
                        <Calendar size={14} />
                        {new Date(user.createdAt).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <button 
                        onClick={() => toggleRole(user._id, user.role)}
                        className={`p-3 rounded-2xl transition-all shadow-sm active:scale-90 border overflow-hidden relative group-btn ${
                            user.role === 'admin'
                            ? 'bg-slate-900 border-slate-800 text-white hover:bg-rose-600 hover:border-rose-500'
                            : 'bg-white border-slate-100 text-slate-600 hover:border-orange-200 hover:text-orange-600'
                        }`}
                        title={user.role === 'admin' ? 'Revoke Admin Access' : 'Grant Admin Access'}
                      >
                         {user.role === 'admin' ? <Lock size={18} /> : <Unlock size={18} />}
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center opacity-20">
                        <Users size={64} className="mb-4" />
                        <p className="text-xl font-black text-slate-900">Zero matches in current directory</p>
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
