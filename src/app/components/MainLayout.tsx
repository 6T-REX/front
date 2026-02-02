import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/app/components/Sidebar';

export function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Sidebar />
      <main className="lg:ml-64 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
}
