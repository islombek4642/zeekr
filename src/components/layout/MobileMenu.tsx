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
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-slate-800 hover:text-slate-950 focus:outline-none"
        aria-label="Menyu"
      >
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      {isOpen && (
        <div className="fixed inset-x-0 top-16 bg-white/95 backdrop-blur-xl border-b border-slate-200 p-6 shadow-xl z-50 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4">
          <nav className="flex flex-col gap-1.5 text-base font-medium text-slate-800">
            {navItems.map((item) => {
              const active = isNavItemActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setIsOpen(false)}
                  className={`px-3 py-2 rounded-lg transition-colors ${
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
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-slate-100 text-slate-900 font-semibold text-sm hover:bg-slate-200 transition-colors"
            >
              <Phone className="w-4 h-4 text-sky-600" />
              {formatPhoneNumber(primaryPhone)}
            </a>
            <Link
              href="/test-drive"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-slate-950 text-white font-semibold text-sm hover:bg-slate-800 transition-colors"
            >
              <Calendar className="w-4 h-4" />
              {testDriveLabel}
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

