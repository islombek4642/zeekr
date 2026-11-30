import React from 'react';
import type { DashboardAnalytics } from '@/lib/dashboard-analytics';

interface DashboardChartsProps {
  analytics: DashboardAnalytics;
}

export function DashboardCharts({ analytics }: DashboardChartsProps) {
  const { totalLeads, typeBreakdown, statusFunnel, dailyActivity, maxDailyCount } = analytics;

  // SVG Donut geometry
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  let accumulatedOffset = 0;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
      {/* 1. LEAD TYPES DONUT CHART */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
        <div>
          <h2 className="text-sm font-bold text-slate-900">Arizalar Turlari</h2>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Test-drayv, bron va servis bo&apos;yicha ulush
          </p>
        </div>

        <div className="my-5 flex items-center justify-center gap-6">
          <div className="relative w-28 h-28 shrink-0">
            <svg viewBox="0 0 112 112" className="w-full h-full -rotate-90" aria-label="Arizalar turlari diagrammasi">
              <circle
                cx="56"
                cy="56"
                r={radius}
                fill="none"
                stroke="#f1f5f9"
                strokeWidth="14"
              />
              {totalLeads > 0 &&
                typeBreakdown.map((item) => {
                  if (item.count === 0) return null;
                  const segmentLength = (item.count / totalLeads) * circumference;
                  const strokeDasharray = `${segmentLength} ${circumference - segmentLength}`;
                  const strokeDashoffset = -accumulatedOffset;
                  accumulatedOffset += segmentLength;

                  return (
                    <circle
                      key={item.key}
                      cx="56"
                      cy="56"
                      r={radius}
                      fill="none"
                      stroke={item.colorHex}
                      strokeWidth="14"
                      strokeDasharray={strokeDasharray}
                      strokeDashoffset={strokeDashoffset}
                      strokeLinecap="butt"
                    />
                  );
                })}
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xl font-black text-slate-900 leading-none">
                {totalLeads}
              </span>
              <span className="text-[10px] font-semibold text-slate-400 uppercase mt-0.5">
                Jami
              </span>
            </div>
          </div>

          <div className="flex-1 space-y-2 text-xs min-w-0">
            {typeBreakdown.map((item) => (
              <div key={item.key} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${item.dotClass}`} />
                  <span className="text-slate-600 truncate">{item.label}</span>
                </div>
                <span className="font-mono font-bold text-slate-900 shrink-0">
                  {item.count} <span className="text-slate-400 font-normal">({item.percent}%)</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. STATUS PIPELINE FUNNEL */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
        <div className="mb-4">
          <h2 className="text-sm font-bold text-slate-900">CRM Holatlar Voronkasi</h2>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Arizalarning ishlov berish bosqichlari
          </p>
        </div>

        <div className="space-y-3 flex-1 flex flex-col justify-center">
          {statusFunnel.map((item) => (
            <div key={item.key} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-slate-700">{item.label}</span>
                <span className="font-mono font-bold text-slate-900">
                  {item.count}{' '}
                  <span className="text-[10px] font-normal text-slate-400">
                    ({item.percent}%)
                  </span>
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${item.barClass}`}
                  style={{ width: `${item.percent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. 7-DAY DAILY ACTIVITY BAR CHART */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
        <div className="mb-4">
          <h2 className="text-sm font-bold text-slate-900">So&apos;nggi 7 Kunlik Faollik</h2>
          <p className="text-[11px] text-slate-400 mt-0.5">
            Kunlik kelib tushgan arizalar dinamikasi
          </p>
        </div>

        <div className="flex items-end justify-between gap-2 h-36 pt-4 border-b border-slate-100 pb-2">
          {dailyActivity.map((day) => {
            const heightPercent =
              maxDailyCount > 0 ? Math.max(8, Math.round((day.count / maxDailyCount) * 100)) : 8;
            return (
              <div
                key={day.dateKey}
                className="flex-1 flex flex-col items-center justify-end h-full group"
              >
                <span className="text-[10px] font-mono font-bold text-slate-700 mb-1">
                  {day.count > 0 ? day.count : ''}
                </span>
                <div
                  title={`${day.label}: ${day.count} ta ariza`}
                  className={`w-full max-w-[26px] rounded-t-lg transition-all duration-300 ${
                    day.count > 0
                      ? 'bg-slate-900 group-hover:bg-sky-600'
                      : 'bg-slate-100'
                  }`}
                  style={{ height: `${day.count > 0 ? heightPercent : 10}%` }}
                />
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 pt-2">
          {dailyActivity.map((day) => (
            <span
              key={day.dateKey}
              className="flex-1 text-center text-[10px] font-mono text-slate-400 truncate"
            >
              {day.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

