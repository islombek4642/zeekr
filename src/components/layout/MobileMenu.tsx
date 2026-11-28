'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { formatPhoneNumber } from '@/lib/utils';
import { isNavItemActive, type NavLabels } from './HeaderNav';

interface MobileMenuProps {
  primaryPhone: string;
  navLabels?: NavLabels;
  testDriveLabel?: string;
}

const DEFAULT_NAV_LABELS: NavLabels = {
  home: 'Bosh sahifa',
  models: 'Modellar',
  inventory: 'Mavjud avtomobillar',
  testDrive: 'Test-drayv',
  service: 'Servis va Kafolat',
  contacts: 'Kontaktlar',
};

export function MobileMenu({
  primaryPhone,
  navLabels = DEFAULT_NAV_LABELS,
  testDriveLabel = 'Test-drayvga yozilish',
}: MobileMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: navLabels.home },
    { href: '/models', label: navLabels.models },
    { href: '/inventory', label: navLabels.inventory },
    { href: '/test-drive', label: navLabels.testDrive },
    { href: '/service', label: navLabels.service },
    { href: '/contacts', label: navLabels.contacts },
  ];

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Menyuni yopish' : 'Menyu'}
        className="p-2 rounded-lg text-slate-800 hover:text-slate-950 hover:bg-slate-100 active:scale-90 transition-all duration-150 motion-reduce:transition-none focus:outline-none"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {/* BACKDROP + SLIDE-DOWN DRAWER */}
      <div
        aria-hidden={!isOpen}
        className={`fixed inset-x-0 top-16 bottom-0 z-50 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-slate-950/40 backdrop-blur-xs"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />

        <div
          className={`relative bg-white/95 backdrop-blur-xl border-b border-slate-200 p-6 shadow-2xl flex flex-col gap-4 transform transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isOpen ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
          }`}
        >
          <nav className="flex flex-col gap-1.5 text-base font-medium text-slate-800">
            {navItems.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2.5 rounded-xl transition-all duration-150 active:scale-[0.98] motion-reduce:transition-none ${
                    active
                      ? 'bg-slate-100 text-slate-950 font-semibold border-l-2 border-sky-600'
                      : 'hover:text-sky-600 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
            <a
              href={`tel:${primaryPhone}`}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 text-slate-900 font-semibold text-sm hover:bg-slate-200 active:scale-[0.98] transition-all duration-150 motion-reduce:transition-none"
            >
              <Phone className="w-4 h-4 text-sky-600" />
              {formatPhoneNumber(primaryPhone)}
            </a>
            <Link
              href="/test-drive"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-950 text-white font-semibold text-sm hover:bg-slate-800 active:scale-[0.98] transition-all duration-150 motion-reduce:transition-none shadow-sm"
            >
              <Calendar className="w-4 h-4" />
              {testDriveLabel}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
