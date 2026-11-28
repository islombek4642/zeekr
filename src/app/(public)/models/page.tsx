import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, Sparkles } from 'lucide-react';
import { getCarModels } from '@/lib/data-provider';
import { getSiteSettings } from '@/lib/settings';
import { getCurrentLocale, getTranslations } from '@/lib/i18n';
import { ModelShowcase } from '@/components/home/ModelShowcase';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Modellar Katalogi — Zeekr Uzbekistan',
  description:
    "Zeekr elektromobillarining O'zbekistondagi rasmiy modellar qatori. Narxlar, texnik ko'rsatkichlar va o'zaro taqqoslash.",
};

export default async function ModelsPage() {
  const [settings, models, locale] = await Promise.all([
    getSiteSettings(),
    getCarModels(),
    getCurrentLocale(),
  ]);

  const t = getTranslations(locale);
  const homeLabel = locale === 'ru' ? 'Главная' : 'Bosh sahifa';
  const countLabel =
    locale === 'ru'
      ? `${models.length} моделей в линейке`
      : `${models.length} ta rasmiy model`;

  return (
    <main className="min-h-screen bg-white">
      {/* EDITORIAL CATALOG HEADER */}
      <section className="pt-12 pb-10 border-b border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-slate-500"
          >
            <Link href="/" className="hover:text-slate-950 transition-colors">
              {homeLabel}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-slate-900 font-semibold">{t.nav.models}</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-700 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-sky-500" />
                {t.common.officialDealer}
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-950 tracking-tight">
                {t.nav.models}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.models.pageTitle}
              </p>
            </div>

            <div className="inline-flex items-center gap-2.5 self-start md:self-auto px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-slate-800 shrink-0">
              <span className="w-2 h-2 rounded-full bg-sky-500" />
              <span>{countLabel}</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE MODELS CATALOG */}
      <ModelShowcase models={models} rate={settings.usd_to_uzs_rate} hideHeader />
    </main>
  );
}
