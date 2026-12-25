import { useEffect, useState } from 'react';
import { Store, CheckCircle2, AlertCircle, RefreshCw } from 'lucide-react';
import api from '../services/api';

export default function HomePage() {
  const [health, setHealth] = useState({ loading: true, ok: false, message: 'Memeriksa API...' });

  const checkHealth = async () => {
    setHealth({ loading: true, ok: false, message: 'Memeriksa API...' });
    try {
      const { data } = await api.get('/health');
      setHealth({
        loading: false,
        ok: Boolean(data?.success),
        message: `API terhubung (${data?.service})`,
      });
    } catch {
      setHealth({
        loading: false,
        ok: false,
        message: 'Backend API belum terjangkau',
      });
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <section className="space-y-6">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              <Store className="h-3.5 w-3.5" />
              Storefront Minimarket Online
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              WarungCloud siap dikembangkan
            </h1>
            <p className="max-w-2xl text-sm text-slate-400">
              Struktur terintegrasi siap: React, Vite, Tailwind CSS, Express.js, Prisma ORM, dan arsitektur berlapis ala Laravel.
            </p>
          </div>

          <div className="flex items-center gap-3 self-start rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 sm:self-auto">
            {health.ok ? (
              <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400" />
            ) : (
              <AlertCircle className={`h-5 w-5 shrink-0 ${health.loading ? 'text-slate-400' : 'text-rose-400'}`} />
            )}
            <span className="text-sm text-slate-200">{health.message}</span>
            <button
              type="button"
              onClick={checkHealth}
              aria-label="Muat ulang status API"
              className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-800 hover:text-white"
            >
              <RefreshCw className={`h-4 w-4 ${health.loading ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
