'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  Car,
  Package,
  Settings,
  ExternalLink,
  LogOut,
  ShieldCheck,
  PanelLeftClose,
  PanelLeftOpen,
} from 'lucide-react';
import { logoutAdminAction } from '@/app/actions/authActions';

const NAV_ITEMS = [
  { label: 'Umumiy ko’rinish', href: '/admin', icon: LayoutDashboard },
  { label: 'Arizalar CRM', href: '/admin/leads', icon: Users },
  { label: 'Modellar katalogi', href: '/admin/cars', icon: Car },
  { label: 'Ombor & Mashinalar', href: '/admin/inventory', icon: Package },
  { label: 'Sayt sozlamalari', href: '/admin/settings', icon: Settings },
];

const SIDEBAR_STORAGE_KEY = 'zeekr_admin_sidebar_collapsed';

export function AdminSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
      if (saved === 'true') setIsCollapsed(true);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleSidebar = () => {
    setIsCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  };

  return (
    <aside
      className={`${
        isCollapsed ? 'w-20' : 'w-64'
      } sticky top-0 h-screen bg-slate-950 text-slate-300 flex flex-col justify-between border-r border-slate-900 shrink-0 transition-[width] duration-200 ease-out overflow-y-auto`}
    >
      <div>
        {/* BRAND + COLLAPSE TOGGLE */}
        <div
          className={`h-16 border-b border-slate-900 flex items-center ${
            isCollapsed ? 'justify-center px-2' : 'justify-between px-5'
          }`}
        >
          {!isCollapsed && (
            <Link href="/admin" className="block min-w-0">
              <span className="text-lg font-black tracking-widest text-white uppercase block truncate">
                ZEEKR
              </span>
              <span className="text-[10px] font-mono tracking-wider text-emerald-400 uppercase font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 shrink-0" /> Management CRM
              </span>
            </Link>
          )}

          <button
            type="button"
            onClick={toggleSidebar}
            aria-expanded={!isCollapsed}
            aria-label={isCollapsed ? 'Menyuni kengaytirish' : 'Menyuni yig‘ish'}
            title={isCollapsed ? 'Menyuni kengaytirish' : 'Menyuni yig‘ish'}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-colors shrink-0"
          >
            {isCollapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className={`p-3 space-y-1.5 ${isCollapsed ? 'px-2.5' : 'p-4'}`}>
          {!isCollapsed && (
            <div className="text-[10px] uppercase font-bold text-slate-500 px-3 mb-2">
              Asosiy Bo&apos;limlar
            </div>
          )}
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === '/admin'
                ? pathname === '/admin'
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                title={isCollapsed ? item.label : undefined}
                aria-label={item.label}
                className={`flex items-center ${
                  isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3.5 py-2.5'
                } rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-slate-950' : 'text-slate-400'
                  }`}
                />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* FOOTER ACTIONS */}
      <div className={`border-t border-slate-900 space-y-2 ${isCollapsed ? 'p-2.5' : 'p-4'}`}>
        <Link
          href="/"
          target="_blank"
          title={isCollapsed ? "Saytni ko'rish" : undefined}
          aria-label="Saytni ko'rish"
          className={`flex items-center ${
            isCollapsed ? 'justify-center px-2 py-2.5' : 'justify-between px-3.5 py-2'
          } rounded-xl text-xs text-slate-400 hover:text-white hover:bg-slate-900 transition-colors`}
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span>Saytni ko&apos;rish</span>}
          </span>
          {!isCollapsed && (
            <span className="text-[10px] bg-slate-900 px-1.5 py-0.5 rounded text-slate-500 font-mono">
              /
            </span>
          )}
        </Link>

        <form action={logoutAdminAction}>
          <button
            type="submit"
            title={isCollapsed ? 'Chiqish' : undefined}
            aria-label="Chiqish"
            className={`w-full flex items-center ${
              isCollapsed ? 'justify-center px-2 py-2.5' : 'gap-2.5 px-3.5 py-2.5'
            } rounded-xl text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 transition-colors`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            {!isCollapsed && <span>Chiqish</span>}
          </button>
        </form>
      </div>
    </aside>
  );
}
