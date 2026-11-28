import Link from 'next/link';
import { ArrowRight, Gauge, Zap, BatteryCharging, Sparkles } from 'lucide-react';
import { selectFlagshipModels } from '@/lib/flagship';
import { formatCurrencyUSD, formatCurrencyUZS } from '@/lib/utils';
import { CarImage } from '@/components/ui/CarImage';
import { RevealOnScroll, SpotlightCard } from '@/components/ui/MotionPrimitives';

export interface ModelItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  basePriceUSD: number;
  acceleration0100: number;
  rangeKm: number;
  batteryKwh: number;
  mainImage: string;
  isActive?: boolean;
}

export function FlagshipShowcase({
  models,
  rate,
}: {
  models: ModelItem[];
  rate: number;
}) {
  const flagships = selectFlagshipModels(models, 4);

  return (
    <section id="models" className="py-24 bg-slate-50 border-b border-slate-200 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* SECTION HEADER */}
        <RevealOnScroll className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs uppercase font-bold tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            Flagman Modellar
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            Zeekr Flagman Qatori
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Eng talabgir to&apos;rtta flagman model — rasmiy kafolat, servis va tezkor yetkazib berish bilan.
          </p>
        </RevealOnScroll>

        {/* 2x2 EDITORIAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {flagships.map((model, index) => (
            <RevealOnScroll key={model.id} delayMs={index * 90} className="h-full">
              <SpotlightCard className="zeekr-border-beam bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col h-full justify-between group">
                {/* Rigid Image Container */}
                <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100 shrink-0">
                  <CarImage
                    src={model.mainImage}
                    alt={model.name}
                    className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded bg-slate-950/80 backdrop-blur-md text-[10px] font-bold text-white uppercase tracking-wider">
                      Flagman
                    </span>
                  </div>
                </div>

                {/* BODY */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-6">
                  <div>
                    <h3 className="text-2xl font-extrabold text-slate-900 group-hover:text-sky-600 transition-colors">
                      {model.name}
                    </h3>
                    <p className="text-sm text-slate-500 mt-1 line-clamp-1">
                      {model.tagline}
                    </p>
                  </div>

                  {/* TELEMETRY STRIP */}
                  <div className="grid grid-cols-3 gap-3 py-3.5 border-y border-slate-100 text-center">
                    <div>
                      <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400">
                        <Gauge className="w-3.5 h-3.5 text-sky-500" />
                        0–100 km/s
                      </div>
                      <div className="text-sm font-bold text-slate-900 mt-0.5 tabular-nums">
                        {model.acceleration0100} s
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400">
                        <Zap className="w-3.5 h-3.5 text-sky-500" />
                        Masofa
                      </div>
                      <div className="text-sm font-bold text-slate-900 mt-0.5 tabular-nums">
                        {model.rangeKm} km
                      </div>
                    </div>
                    <div>
                      <div className="flex items-center justify-center gap-1 text-[11px] text-slate-400">
                        <BatteryCharging className="w-3.5 h-3.5 text-sky-500" />
                        Batareya
                      </div>
                      <div className="text-sm font-bold text-slate-900 mt-0.5 tabular-nums">
                        {model.batteryKwh} kVt
                      </div>
                    </div>
                  </div>

                  {/* PRICE & ACTION */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-1 mt-auto">
                    <div>
                      <div className="text-[11px] text-slate-500 font-medium">
                        Boshlang&apos;ich narx:
                      </div>
                      <div className="text-xl font-black text-slate-900 tabular-nums">
                        {formatCurrencyUSD(model.basePriceUSD)}
                      </div>
                      <div className="text-xs text-slate-400 tabular-nums">
                        {formatCurrencyUZS(model.basePriceUSD, rate)}
                      </div>
                    </div>

                    <Link
                      href={`/models/${model.slug}`}
                      className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-slate-900 hover:bg-sky-600 text-white font-semibold text-xs tracking-wide transition-colors shrink-0"
                    >
                      Batafsil & Narxlar
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </SpotlightCard>
            </RevealOnScroll>
          ))}
        </div>

        {/* BOTTOM CATALOG CTA */}
        <RevealOnScroll delayMs={150} className="mt-14 text-center">
          <Link
            href="/models"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm tracking-wide transition-all shadow-lg shadow-slate-900/15 hover:scale-[1.02]"
          >
            Barcha {models.length} ta modelni ko&apos;rish
            <ArrowRight className="w-4 h-4" />
          </Link>
        </RevealOnScroll>
      </div>
    </section>
  );
}
