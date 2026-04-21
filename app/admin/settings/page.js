'use client';

import { useState } from 'react';
import { useToast } from '@/context/ToastContext';
import { 
  Settings, 
  Store, 
  Bell, 
  Shield, 
  Palette, 
  Smartphone,
  Globe,
  Wallet,
  Save,
  ChevronRight,
  Info
} from 'lucide-react';

export default function AdminSettingsPage() {
  const { addToast } = useToast();
  const [activeTab, setActiveTab] = useState('general');

  const handleSave = () => {
    addToast('Configuration updated successfully', 'success');
  };

  const tabs = [
    { id: 'general', name: 'General', icon: Store },
    { id: 'appearance', name: 'Appearance', icon: Palette },
    { id: 'notifications', name: 'Notifications', icon: Bell },
    { id: 'security', name: 'Security', icon: Shield },
    { id: 'payments', name: 'Payments', icon: Wallet }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 font-sans">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            System <span className="text-orange-500">Preferences</span>
          </h1>
          <p className="text-slate-500 font-medium">Configure global environment and operational parameters.</p>
        </div>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl hover:bg-orange-600 transition-all active:scale-95 font-bold shadow-xl shadow-slate-200"
        >
          <Save size={20} />
          Save Configurations
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Navigation */}
        <div className="w-full lg:w-72 space-y-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all text-sm ${
                activeTab === tab.id 
                  ? 'bg-white text-orange-600 shadow-sm border-l-4 border-orange-500' 
                  : 'text-slate-500 hover:bg-white/50 hover:text-slate-900'
              }`}
            >
              <tab.icon size={18} className={activeTab === tab.id ? 'text-orange-500' : 'text-slate-400'} />
              {tab.name}
              <ChevronRight size={14} className={`ml-auto opacity-0 ${activeTab === tab.id ? 'opacity-50' : ''}`} />
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 space-y-6">
          <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm p-8 lg:p-12">
            
            {activeTab === 'general' && (
              <div className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-slate-50 pb-10">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-900 uppercase tracking-widest ml-1">Restaurant Name</label>
                    <input
                      type="text"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-bold transition-all"
                      defaultValue="FoodieFiesta Digital"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-slate-900 uppercase tracking-widest ml-1">Contact Email</label>
                    <input
                      type="email"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-bold transition-all"
                      defaultValue="ops@foodiefiesta.com"
                    />
                  </div>
                  <div className="space-y-3 md:col-span-2">
                    <label className="text-xs font-black text-slate-900 uppercase tracking-widest ml-1">Store Address</label>
                    <textarea
                      rows="3"
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-orange-500/10 focus:bg-white focus:border-orange-200 text-slate-900 font-medium resize-none transition-all"
                      defaultValue="123 Tech Park, Silicon Valley, CA 94025"
                    />
                  </div>
                </div>

                <div className="space-y-6">
                  <h3 className="text-lg font-black text-slate-900">Operational Hours</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                     {['Mon-Fri', 'Saturday', 'Sunday'].map((day) => (
                       <div key={day} className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                          <p className="text-[10px] font-black uppercase text-slate-400 mb-1">{day}</p>
                          <p className="text-sm font-bold text-slate-700">09:00 AM - 11:00 PM</p>
                       </div>
                     ))}
                  </div>
                </div>

                <div className="p-6 bg-orange-50 rounded-[2rem] border border-orange-100 flex gap-4">
                   <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center text-white shrink-0">
                      <Info size={20} />
                   </div>
                   <div>
                      <p className="font-bold text-orange-900 text-sm">System Update Available</p>
                      <p className="text-xs text-orange-700 font-medium mt-1">Version 2.4.0 includes enhanced security protocols and improved analytics engine.</p>
                      <button className="mt-3 text-xs font-black uppercase tracking-widest text-orange-600 hover:text-orange-800 transition-colors">Apply Now</button>
                   </div>
                </div>
              </div>
            )}

            {activeTab !== 'general' && (
              <div className="py-20 text-center space-y-4">
                 <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
                    <Settings size={40} className="animate-pulse" />
                 </div>
                 <h2 className="text-xl font-black text-slate-900">Module Under Construction</h2>
                 <p className="text-slate-400 font-medium max-w-xs mx-auto text-sm">We're refining this section to ensure maximum performance and security.</p>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
