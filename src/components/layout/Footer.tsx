import Link from 'next/link';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { getSiteSettings } from '@/lib/settings';
import { getCarModels } from '@/lib/data-provider';
import { formatPhoneNumber } from '@/lib/utils';
import { getCurrentLocale, getTranslations } from '@/lib/i18n';

export async function Footer() {
  const [settings, allModels, locale] = await Promise.all([
    getSiteSettings(),
    getCarModels(),
    getCurrentLocale(),
  ]);
  const t = getTranslations(locale);

  // Filter only active models
  const models = (allModels || []).filter((m) => m.isActive !== false);

  return (
    <footer className="w-full bg-slate-950 text-slate-400 text-sm border-t border-slate-900 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* COL 1: BRAND */}
          <div className="space-y-4">
            <Link href="/" className="inline-block text-2xl font-black tracking-widest text-white uppercase">
              ZEEKR
            </Link>
            <p className="text-xs leading-relaxed text-slate-400 max-w-xs">
              {t.footer.brandDesc}
            </p>
            <div className="flex items-center gap-3 pt-2">
              {settings.telegram_channel && (
                <a
                  href={settings.telegram_channel}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-slate-900 hover:bg-[#229ED9] flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm"
                  aria-label="Telegram"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.665 3.717l-17.73 6.837c-1.21.486-1.203 1.161-.222 1.462l4.552 1.42 10.532-6.645c.498-.303.953-.14.579.192l-8.533 7.701h-.002l.002.001-.314 4.692c.46 0 .663-.211.921-.46l2.211-2.15 4.599 3.397c.848.467 1.457.227 1.668-.785l3.019-14.228c.309-1.239-.473-1.8-1.282-1.434z" />
                  </svg>
                </a>
              )}
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-slate-900 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-600 hover:to-purple-600 flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm"
                  aria-label="Instagram"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
              )}
              {settings.youtube_url && (
                <a
                  href={settings.youtube_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-slate-900 hover:bg-[#FF0000] flex items-center justify-center text-slate-300 hover:text-white transition-all shadow-sm"
                  aria-label="YouTube"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              )}
            </div>
          </div>

          {/* COL 2: MODELLAR */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.modelsTitle}
            </h4>
            <ul className="space-y-2 text-xs">
              {models.map((model) => (
                <li key={model.slug}>
                  <Link href={`/models/${model.slug}`} className="hover:text-white transition-colors">
                    {model.name}
                    {model.tagline ? ` — ${model.tagline}` : ''}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* COL 3: MIJOZLARGA */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.clientsTitle}
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/inventory" className="hover:text-white transition-colors">
                  {t.footer.inStockCars}
                </Link>
              </li>
              <li>
                <Link href="/test-drive" className="hover:text-white transition-colors">
                  {t.footer.bookDrive}
                </Link>
              </li>
              <li>
                <Link href="/service" className="hover:text-white transition-colors">
                  {t.footer.serviceWarranty}
                </Link>
              </li>
              <li>
                <Link href="/contacts" className="hover:text-white transition-colors">
                  {t.nav.contacts}
                </Link>
              </li>
            </ul>
          </div>

          {/* COL 4: ALOQA */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">
              {t.footer.contactsTitle}
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              {settings.showroom_address && (
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-sky-500 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    {settings.showroom_address}
                  </p>
                </div>
              )}
              {settings.primary_phone && (
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                  <a href={`tel:${settings.primary_phone}`} className="hover:text-white transition-colors font-medium">
                    {formatPhoneNumber(settings.primary_phone)}
                  </a>
                </div>
              )}
              {settings.contact_email && (
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                  <a href={`mailto:${settings.contact_email}`} className="hover:text-white transition-colors">
                    {settings.contact_email}
                  </a>
                </div>
              )}
              {settings.working_hours && (
                <div className="flex items-center gap-2.5 pt-1 text-[11px] text-slate-500">
                  <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <span>{settings.working_hours}</span>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* BOTTOM COPYRIGHT */}
        <div className="mt-12 pt-8 border-t border-slate-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            &copy; {new Date().getFullYear()} Zeekr Uzbekistan. {t.common.allRightsReserved}.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/contacts" className="hover:text-slate-400 transition-colors">
              {t.nav.contacts}
            </Link>
            <Link href="/service" className="hover:text-slate-400 transition-colors">
              {t.nav.service}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
