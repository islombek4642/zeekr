import { Zap, Gauge, BatteryCharging, ShieldCheck, Cpu } from 'lucide-react';

const TICKER_ITEMS = [
  { icon: Cpu, label: '800V SEA Arxitektura', value: 'Ultra-Fast Platform' },
  { icon: Gauge, label: '0–100 km/s Tezlanish', value: '2.84 s' },
  { icon: Zap, label: 'Maksimal Masofa (CLTC)', value: '870 km' },
  { icon: BatteryCharging, label: '10–80% Tezkor Zaryad', value: '11.5 daqiqa' },
  { icon: ShieldCheck, label: 'Rasmiy Zavod Kafolati', value: '8 yil / 200,000 km' },
];

function TickerTrack() {
  return (
    <div className="flex shrink-0 items-center gap-10 pr-10">
      {TICKER_ITEMS.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.label} className="flex items-center gap-3 whitespace-nowrap">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-500/10 border border-sky-400/20 text-sky-400">
              <Icon className="w-3.5 h-3.5" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              {item.label}
            </span>
            <span className="text-xs font-extrabold tracking-tight text-white tabular-nums">
              {item.value}
            </span>
            <span className="ml-4 h-1 w-1 rounded-full bg-slate-700" />
          </div>
        );
      })}
    </div>
  );
}

export function KineticSpecTicker() {
  return (
    <section
      aria-label="Zeekr muhandislik ko'rsatkichlari"
      className="group relative w-full overflow-hidden bg-slate-950 border-y border-slate-800/90 py-3.5 select-none"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-950 to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-950 to-transparent z-10" />

      <div className="flex w-max animate-zeekr-ticker">
        <TickerTrack />
        <div aria-hidden="true" className="flex shrink-0">
          <TickerTrack />
        </div>
      </div>
    </section>
  );
}
