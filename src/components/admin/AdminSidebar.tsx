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
  X,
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

interface AdminSidebarProps {
  mobile?: boolean;
  onNavigate?: () => void;
}

export function AdminSidebar({ mobile = false, onNavigate }: AdminSidebarProps) {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    if (mobile) return;
    try {
      const saved = window.localStorage.getItem(SIDEBAR_STORAGE_KEY);
      if (saved === 'true') setIsCollapsed(true);
    } catch {
      // Ignore storage errors
    }
  }, [mobile]);

  const collapsed = mobile ? false : isCollapsed;

  const toggleSidebar = () => {
    if (mobile) {
      onNavigate?.();
      return;
    }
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
        mobile ? 'w-72 max-w-[85vw]' : collapsed ? 'w-20' : 'w-64'
      } sticky top-0 h-screen bg-slate-950 text-slate-300 flex flex-col justify-between border-r border-slate-900 shrink-0 transition-[width] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none overflow-y-auto overflow-x-hidden`}
    >
      <div>
        {/* BRAND + COLLAPSE / CLOSE TOGGLE */}
        <div
          className={`h-16 border-b border-slate-900 flex items-center transition-all duration-300 ${
            collapsed ? 'justify-center px-2' : 'justify-between px-5'
          }`}
        >
          <div
            className={`overflow-hidden transition-all duration-200 ease-out motion-reduce:transition-none ${
              collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'
            }`}
          >
            <Link href="/admin" onClick={onNavigate} className="block whitespace-nowrap">
              <span className="text-lg font-black tracking-widest text-white uppercase block">
                ZEEKR
              </span>
              <span className="text-[10px] font-mono tracking-wider text-emerald-400 uppercase font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 shrink-0" /> Management CRM
              </span>
            </Link>
          </div>

          <button
            type="button"
            onClick={toggleSidebar}
            aria-expanded={mobile ? true : !collapsed}
            aria-label={
              mobile
                ? 'Menyuni yopish'
                : collapsed
                ? 'Menyuni kengaytirish'
                : 'Menyuni yig‘ish'
            }
            title={
              mobile
                ? 'Yopish'
                : collapsed
                ? 'Menyuni kengaytirish'
                : 'Menyuni yig‘ish'
            }
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 active:scale-90 transition-all duration-200 motion-reduce:transition-none shrink-0"
          >
            {mobile ? (
              <X className="w-4 h-4" />
            ) : (
              <PanelLeftClose
                className={`w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                  collapsed ? 'rotate-180' : 'rotate-0'
                }`}
              />
            )}
          </button>
        </div>

        {/* NAVIGATION LINKS */}
        <nav className={`p-3 space-y-1.5 ${collapsed ? 'px-2.5' : 'p-4'}`}>
          <div
            className={`text-[10px] uppercase font-bold text-slate-500 px-3 overflow-hidden whitespace-nowrap transition-all duration-200 ${
              collapsed ? 'h-0 opacity-0 mb-0' : 'h-4 opacity-100 mb-2'
            }`}
          >
            Asosiy Bo&apos;limlar
          </div>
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
                onClick={onNavigate}
                title={collapsed ? item.label : undefined}
                aria-label={item.label}
                className={`flex items-center ${
                  collapsed ? 'justify-center px-2 py-2.5' : 'gap-3 px-3.5 py-2.5'
                } rounded-xl text-xs font-semibold transition-all duration-200 active:scale-[0.97] motion-reduce:transition-none ${
                  isActive
                    ? 'bg-white text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-slate-900'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                    isActive ? 'text-slate-950' : 'text-slate-400'
                  }`}
                />
                <span
                  className={`whitespace-nowrap overflow-hidden transition-all duration-200 ${
                    collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* FOOTER ACTIONS */}
      <div className={`border-t border-slate-900 space-y-2 ${collapsed ? 'p-2.5' : 'p-4'}`}>
        <Link
          href="/"
          target="_blank"
          onClick={onNavigate}
          title={collapsed ? "Saytni ko'rish" : undefined}
          aria-label="Saytni ko'rish"
          className={`flex items-center ${
            collapsed ? 'justify-center px-2 py-2.5' : 'justify-between px-3.5 py-2'
          } rounded-xl text-xs text-slate-400 hover:text-white hover:bg-slate-900 active:scale-[0.97] transition-all duration-200 motion-reduce:transition-none`}
        >
          <span className="flex items-center gap-2">
            <ExternalLink className="w-4 h-4 shrink-0" />
            <span
              className={`whitespace-nowrap overflow-hidden transition-all duration-200 ${
                collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'
              }`}
            >
              Saytni ko&apos;rish
            </span>
          </span>
          {!collapsed && (
            <span className="text-[10px] bg-slate-900 px-1.5 py-0.5 rounded text-slate-500 font-mono">
              /
            </span>
          )}
        </Link>

        <form action={logoutAdminAction}>
          <button
            type="submit"
            title={collapsed ? 'Chiqish' : undefined}
            aria-label="Chiqish"
            className={`w-full flex items-center ${
              collapsed ? 'justify-center px-2 py-2.5' : 'gap-2.5 px-3.5 py-2.5'
            } rounded-xl text-xs font-medium text-red-400 hover:text-red-300 hover:bg-red-500/10 active:scale-[0.97] transition-all duration-200 motion-reduce:transition-none`}
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span
              className={`whitespace-nowrap overflow-hidden transition-all duration-200 ${
                collapsed ? 'w-0 opacity-0' : 'w-auto opacity-100'
              }`}
            >
              Chiqish
            </span>
          </button>
        </form>
      </div>
    </aside>
  );
}
