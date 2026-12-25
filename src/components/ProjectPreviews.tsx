import { CheckCircle2, ShieldCheck, TrendingUp, Milk, FileText, Users, Package } from 'lucide-react';

interface PreviewProps {
  type: 'voucher' | 'stockmind' | 'dairy';
}

export function ProjectDashboardPreview({ type }: PreviewProps) {
  if (type === 'voucher') {
    return (
      <div className="h-full w-full rounded-xl border border-indigo-400/20 bg-[#0d1020] p-3.5 sm:p-4 text-left shadow-2xl overflow-hidden flex flex-col gap-3">
        {/* Top window bar */}
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-[10px] text-indigo-300/80">
              kantex-vouchers.app
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/20 px-2 py-0.5 font-mono text-[9px] text-indigo-300">
            <ShieldCheck size={10} /> RBAC · JWT
          </span>
        </div>

        {/* KPI Row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Total Vouchers', val: '1,248', sub: '+14% mo' },
            { label: 'Audit Verified', val: '100%', sub: 'Logged' },
            { label: 'Backend Tests', val: '62 / 62', sub: 'Passing' },
          ].map((k) => (
            <div
              key={k.label}
              className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-2"
            >
              <p className="text-[9px] font-mono uppercase tracking-wider text-zinc-500 truncate">
                {k.label}
              </p>
              <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">{k.val}</p>
              <p className="text-[9px] text-indigo-300">{k.sub}</p>
            </div>
          ))}
        </div>

        {/* Voucher Table + Signature Preview */}
        <div className="grid flex-1 grid-cols-1 sm:grid-cols-[1.5fr_1fr] gap-2.5 min-h-0">
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5 flex flex-col gap-1.5 overflow-hidden">
            <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
              Recent Approvals
            </p>
            {[
              { id: 'EV-2094', title: 'Client Travel Claim', status: 'Approved', color: 'text-emerald-300 bg-emerald-500/15' },
              { id: 'EV-2095', title: 'Cloud Infra Invoice', status: 'In Review', color: 'text-amber-300 bg-amber-500/15' },
              { id: 'EV-2096', title: 'Team Workshop Kit', status: 'Approved', color: 'text-emerald-300 bg-emerald-500/15' },
              { id: 'EV-2097', title: 'Field Audit Transit', status: 'Pending', color: 'text-indigo-300 bg-indigo-500/15' },
            ].map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-2 rounded-md border border-white/[0.04] bg-white/[0.02] px-2 py-1.5"
              >
                <div className="min-w-0">
                  <p className="truncate text-[10px] font-medium text-zinc-200">{row.title}</p>
                  <p className="font-mono text-[8px] text-zinc-500">{row.id}</p>
                </div>
                <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[8px] font-mono ${row.color}`}>
                  {row.status}
                </span>
              </div>
            ))}
          </div>

          <div className="hidden sm:flex flex-col justify-between rounded-lg border border-indigo-400/20 bg-indigo-500/[0.06] p-2.5">
            <div>
              <p className="font-mono text-[9px] uppercase tracking-wider text-indigo-300">
                Digital Sign-Off
              </p>
              <div className="mt-2 flex h-14 items-center justify-center rounded border border-dashed border-indigo-300/30 bg-[#080a16]">
                <svg viewBox="0 0 120 36" className="h-8 w-24 text-indigo-300" fill="none">
                  <path
                    d="M8 26 C18 8, 28 8, 32 22 C36 32, 48 12, 56 18 C64 24, 72 10, 82 20 C90 28, 102 14, 112 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-[9px] text-emerald-300">
              <CheckCircle2 size={11} />
              <span>Audit trail hashed &amp; saved</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'stockmind') {
    return (
      <div className="h-full w-full rounded-xl border border-emerald-400/20 bg-[#07120e] p-3.5 sm:p-4 text-left shadow-2xl overflow-hidden flex flex-col gap-3">
        <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-400/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
            <span className="ml-2 font-mono text-[10px] text-emerald-300/85">
              stockmind-ai.vercel.app
            </span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
            <TrendingUp size={10} /> ~74% Accuracy
          </span>
        </div>

        <div className="grid flex-1 grid-cols-1 sm:grid-cols-[1.55fr_1fr] gap-2.5 min-h-0">
          {/* Chart card */}
          <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-3 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                  10-Day Forecast Signal
                </p>
                <p className="text-sm font-semibold text-white">Next-Day Direction: Bullish</p>
              </div>
              <span className="rounded-md bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-emerald-300">
                +2.4% est
              </span>
            </div>

            <svg viewBox="0 0 260 95" className="mt-2 h-24 w-full" fill="none">
              <defs>
                <linearGradient id="stockFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid lines */}
              {[20, 45, 70].map((y) => (
                <line key={y} x1="0" y1={y} x2="260" y2={y} stroke="rgba(255,255,255,0.06)" strokeDasharray="3 4" />
              ))}
              {/* Area fill */}
              <path
                d="M6 74 L34 65 L62 69 L90 52 L118 57 L146 39 L174 44 L202 28 L228 24 L254 14 L254 90 L6 90 Z"
                fill="url(#stockFill)"
              />
              {/* Historical line */}
              <path
                d="M6 74 L34 65 L62 69 L90 52 L118 57 L146 39 L174 44 L202 28"
                stroke="#10b981"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              {/* Forecast dotted segment */}
              <path
                d="M202 28 L228 24 L254 14"
                stroke="#34d399"
                strokeWidth="2.2"
                strokeDasharray="4 4"
                strokeLinecap="round"
              />
              <circle cx="202" cy="28" r="3.5" fill="#10b981" />
              <circle cx="254" cy="14" r="4" fill="#34d399" stroke="#07120e" strokeWidth="1.5" />
            </svg>

            <div className="flex justify-between font-mono text-[8px] text-zinc-500">
              <span>D-10</span>
              <span>D-6</span>
              <span>D-3</span>
              <span>Today</span>
              <span className="text-emerald-300">T+1 Pred</span>
            </div>
          </div>

          {/* Watchlist panel */}
          <div className="hidden sm:flex flex-col gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
            <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
              Watchlist &amp; Portfolio
            </p>
            {[
              { sym: 'TCS.NS', val: '+1.82%', up: true },
              { sym: 'INFY.NS', val: '+0.94%', up: true },
              { sym: 'HDFC.NS', val: '-0.31%', up: false },
              { sym: 'RELI.NS', val: '+2.14%', up: true },
            ].map((s) => (
              <div
                key={s.sym}
                className="flex items-center justify-between rounded-md bg-white/[0.025] px-2 py-1.5"
              >
                <span className="font-mono text-[10px] font-medium text-zinc-200">{s.sym}</span>
                <span
                  className={`font-mono text-[9px] font-semibold ${
                    s.up ? 'text-emerald-300' : 'text-rose-400'
                  }`}
                >
                  {s.val}
                </span>
              </div>
            ))}
            <div className="mt-auto rounded-md border border-emerald-400/20 bg-emerald-500/10 px-2 py-1.5 text-center font-mono text-[8px] uppercase tracking-widest text-emerald-300">
              Django · ML · PostgreSQL
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Dairy ERP System preview
  return (
    <div className="h-full w-full rounded-xl border border-rose-400/20 bg-[#130a0e] p-3.5 sm:p-4 text-left shadow-2xl overflow-hidden flex flex-col gap-3">
      <div className="flex items-center justify-between border-b border-white/[0.07] pb-2">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-rose-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          <span className="ml-2 font-mono text-[10px] text-rose-300/85">
            dairy-erp-alpha.vercel.app
          </span>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 px-2 py-0.5 font-mono text-[9px] text-rose-300">
          Spring Boot ERP
        </span>
      </div>

      {/* Ops KPI Row */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Collection', val: '1,420 L', icon: Milk },
          { label: 'Customers', val: '312', icon: Users },
          { label: 'Auto Bills', val: 'Ready', icon: FileText },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="rounded-lg border border-white/[0.06] bg-white/[0.03] px-2.5 py-2"
            >
              <div className="flex items-center justify-between text-zinc-500">
                <span className="text-[9px] font-mono uppercase tracking-wider truncate">
                  {item.label}
                </span>
                <Icon size={10} className="text-rose-400 shrink-0" />
              </div>
              <p className="mt-0.5 text-sm sm:text-base font-semibold text-white">{item.val}</p>
            </div>
          );
        })}
      </div>

      {/* Collection bars + Inventory module */}
      <div className="grid flex-1 grid-cols-1 sm:grid-cols-[1.45fr_1fr] gap-2.5 min-h-0">
        <div className="rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5 flex flex-col justify-between min-h-0">
          <div className="flex items-center justify-between gap-2">
            <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
              Morning vs Evening Yield
            </p>
            <div className="flex items-center gap-2 font-mono text-[8px] text-zinc-500">
              <span className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-rose-400" /> AM
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-300" /> PM
              </span>
            </div>
          </div>
          <div className="relative mt-2 flex flex-1 min-h-[110px] items-end justify-between gap-2 px-1 pb-0.5">
            {/* Subtle horizontal chart gridlines */}
            <div className="pointer-events-none absolute inset-x-0 top-1 bottom-4 flex flex-col justify-between">
              <span className="w-full border-t border-dashed border-white/[0.06]" />
              <span className="w-full border-t border-dashed border-white/[0.06]" />
              <span className="w-full border-t border-dashed border-white/[0.06]" />
            </div>
            {[
              { day: 'M', am: 68, pm: 52 },
              { day: 'T', am: 82, pm: 64 },
              { day: 'W', am: 58, pm: 48 },
              { day: 'T', am: 90, pm: 72 },
              { day: 'F', am: 76, pm: 60 },
              { day: 'S', am: 96, pm: 80 },
              { day: 'S', am: 84, pm: 68 },
            ].map((item, idx) => (
              <div
                key={idx}
                className="relative z-10 flex flex-1 flex-col items-center gap-1 h-full justify-end"
              >
                <div className="flex w-full flex-1 items-end justify-center gap-1">
                  <div
                    className="w-1/2 rounded-t bg-gradient-to-t from-rose-600/85 to-rose-400/95"
                    style={{ height: `${item.am}%` }}
                  />
                  <div
                    className="w-1/2 rounded-t bg-gradient-to-t from-amber-500/75 to-amber-300/90"
                    style={{ height: `${item.pm}%` }}
                  />
                </div>
                <span className="font-mono text-[7.5px] text-zinc-500">{item.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden sm:flex flex-col gap-1.5 rounded-lg border border-white/[0.06] bg-white/[0.02] p-2.5">
          <div className="flex items-center gap-1.5 text-zinc-300">
            <Package size={11} className="text-rose-400" />
            <p className="font-mono text-[9px] uppercase tracking-wider">Modules</p>
          </div>
          {['Milk Collection', 'Customer Ledger', 'Auto Billing', 'Inventory Reports'].map((m) => (
            <div
              key={m}
              className="flex items-center justify-between rounded bg-white/[0.03] px-2 py-1 text-[9.5px] text-zinc-300"
            >
              <span>{m}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
