'use client';

import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { AdminSidebar } from './AdminSidebar';

interface AdminShellProps {
  userEmail: string;
  children: React.ReactNode;
}

export function AdminShell({ userEmail, children }: AdminShellProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="h-screen overflow-hidden flex bg-slate-100 text-slate-900 font-sans">
      {/* DESKTOP STICKY SIDEBAR */}
      <div className="hidden md:flex shrink-0">
        <AdminSidebar />
      </div>

      {/* MOBILE DRAWER OVERLAY (SMOOTH SLIDE + BACKDROP FADE) */}
      <div
        aria-hidden={!isMobileMenuOpen}
        className={`fixed inset-0 z-50 md:hidden flex transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
          isMobileMenuOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs"
          aria-hidden="true"
          onClick={() => setIsMobileMenuOpen(false)}
        />
        <div
          className={`relative z-10 flex h-full transform transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <AdminSidebar
            mobile
            onNavigate={() => setIsMobileMenuOpen(false)}
          />
        </div>
      </div>

      {/* MAIN COLUMN */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        <header className="h-16 sticky top-0 z-30 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Menyuni ochish"
              aria-expanded={isMobileMenuOpen}
              className="md:hidden p-2 -ml-2 rounded-lg text-slate-700 hover:bg-slate-100 active:scale-95 transition-all duration-150 motion-reduce:transition-none shrink-0"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="text-[11px] sm:text-xs font-semibold text-slate-500 uppercase tracking-wider truncate">
              Zeekr Uzbekistan CRM Portal
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="text-xs font-semibold text-slate-700 truncate max-w-[130px] sm:max-w-none">
              {userEmail}
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
