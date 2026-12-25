import { ClipboardList } from 'lucide-react';

export default function OrdersStaffPage() {
  return (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
      <div className="flex items-center gap-3 text-sky-400">
        <ClipboardList className="h-5 w-5" />
        <h1 className="text-xl font-semibold text-white">Order Management</h1>
      </div>
      <p className="mt-2 text-sm text-slate-400">
        Panel operasional kasir dan penyiapan pesanan akan dibangun setelah skema pesanan dan autentikasi siap.
      </p>
    </section>
  );
}
