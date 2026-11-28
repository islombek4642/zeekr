'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export interface NavLabels {
  home: string;
  models: string;
  inventory: string;
  testDrive: string;
  service: string;
  contacts: string;
}

interface HeaderNavProps {
  labels: NavLabels;
}

export function isNavItemActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function HeaderNav({ labels }: HeaderNavProps) {
  const pathname = usePathname();

  const items = [
    { href: '/', label: labels.home },
    { href: '/models', label: labels.models },
    { href: '/inventory', label: labels.inventory },
    { href: '/test-drive', label: labels.testDrive },
    { href: '/service', label: labels.service },
    { href: '/contacts', label: labels.contacts },
  ];

  return (
    <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 text-[13px] lg:text-sm font-medium">
      {items.map((item) => {
        const active = isNavItemActive(pathname, item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={`relative px-2.5 lg:px-3 py-1.5 rounded-lg transition-all whitespace-nowrap ${
              active
                ? 'text-slate-950 font-semibold bg-slate-100/90'
                : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
            }`}
          >
            {item.label}
            {active && (
              <span
                aria-hidden="true"
                className="absolute inset-x-3 -bottom-[1px] h-0.5 rounded-full bg-sky-600"
              />
            )}
          </Link>
        );
      })}
    </nav>
  );
}

