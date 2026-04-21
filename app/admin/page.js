import DashboardStats from '@/components/DashboardStats';

export const metadata = {
  title: 'Admin Dashboard | FoodieFiesta',
};

export default function AdminPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">
          Dashboard <span className="text-orange-500">Overview</span>
        </h1>
        <p className="text-slate-500 font-medium">Real-time metrics and business performance tracking.</p>
      </div>

      <DashboardStats />
    </div>
  );
}
