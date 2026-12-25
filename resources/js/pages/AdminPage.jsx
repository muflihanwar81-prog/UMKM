import { LayoutDashboard } from 'lucide-react';

export default function AdminPage() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
      <div className="flex items-center gap-3 text-emerald-400">
        <LayoutDashboard className="h-5 w-5" />
        <h1 className="text-xl font-semibold text-white">Admin Dashboard</h1>
      </div>
      <p className="mt-2 text-sm text-slate-400">
        Panel pengelolaan toko, produk, stok, dan laporan akan dibangun pada tahap berikutnya.
      </p>
    </section>
  );
}
