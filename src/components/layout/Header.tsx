import Link from 'next/link';
import { Phone, Calendar } from 'lucide-react';
import { HeaderNav } from './HeaderNav';
import { MobileMenu } from './MobileMenu';
import { LanguageSwitcher } from './LanguageSwitcher';
import { getSiteSettings } from '@/lib/settings';
import { formatPhoneNumber } from '@/lib/utils';
import { getCurrentLocale, getTranslations } from '@/lib/i18n';

export async function Header() {
  const [settings, locale] = await Promise.all([
    getSiteSettings(),
    getCurrentLocale(),
  ]);
  const t = getTranslations(locale);

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group active:scale-[0.98] transition-transform duration-150 motion-reduce:transition-none">
          <span className="text-xl sm:text-2xl font-black tracking-widest text-slate-950 uppercase group-hover:text-sky-600 transition-colors">
            ZEEKR
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 border border-slate-200">
            Uzbekistan
          </span>
        </Link>

        {/* DESKTOP NAV */}
        <HeaderNav labels={t.nav} />

        {/* ACTIONS & LANGUAGE SWITCHER */}
        <div className="hidden md:flex items-center gap-3">
          <LanguageSwitcher currentLocale={locale} />

          {settings.primary_phone && (
            <a
              href={`tel:${settings.primary_phone}`}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-950 py-1.5 px-3 rounded-lg hover:bg-slate-100/80 active:scale-[0.97] transition-all duration-150 motion-reduce:transition-none"
            >
              <Phone className="w-3.5 h-3.5 text-sky-600" />
              {formatPhoneNumber(settings.primary_phone)}
            </a>
          )}

          <Link
            href="/test-drive"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-lg bg-slate-950 text-white hover:bg-slate-800 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:scale-[0.97] transition-all duration-200 shadow-sm motion-reduce:transition-none"
          >
            <Calendar className="w-3.5 h-3.5" />
            {t.common.testDrive}
          </Link>
        </div>

        {/* MOBILE MENU TOGGLE & LANG */}
        <div className="flex md:hidden items-center gap-2">
          <LanguageSwitcher currentLocale={locale} />
          <MobileMenu primaryPhone={settings.primary_phone} navLabels={t.nav} testDriveLabel={t.common.testDrive} />
        </div>
      </div>
    </header>
  );
}
