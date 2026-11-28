import { Zap, ShieldCheck, Cpu, Flame, Sparkles } from 'lucide-react';
import { getTechnologies } from '@/lib/data-provider';
import { RevealOnScroll, SpotlightCard } from '@/components/ui/MotionPrimitives';

const ICON_MAP: Record<string, any> = {
  Zap,
  Cpu,
  ShieldCheck,
  Flame,
};

export function TechnologySection() {
  const techCards = getTechnologies();

  return (
    <section className="py-24 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <RevealOnScroll className="max-w-2xl mb-16 space-y-3">
          <div className="text-xs uppercase font-bold tracking-widest text-sky-400">
            Ilg&apos;or Texnologiyalar
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Kelajak Muhandisligi Bugun Siz Bilan
          </h2>
          <p className="text-sm text-slate-400">
            Zeekr avtomobillari faqatgina hashamatli emas, balki eng yangi xavfsizlik va akkumulyator muhandisligining cho&apos;qqisidir.
          </p>
        </RevealOnScroll>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {techCards.map((card, i) => {
            const Icon = ICON_MAP[card.icon] || Sparkles;
            return (
              <RevealOnScroll key={i} delayMs={i * 90} className="h-full">
                <SpotlightCard
                  className="zeekr-border-beam h-full p-6 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="w-12 h-12 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2 leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                </SpotlightCard>
              </RevealOnScroll>
            );
          })}
        </div>

      </div>
    </section>
  );
}
