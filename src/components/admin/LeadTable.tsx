'use client';

import React, { useState } from 'react';
import { LeadStatusBadge } from './LeadStatusBadge';
import { Pagination } from './Pagination';
import { paginateItems, ADMIN_PAGE_SIZE } from '@/lib/pagination';
import { updateLeadStatusAction } from '@/app/actions/adminLeadActions';
import { formatPhoneNumber } from '@/lib/utils';
import {
  getLeadTypeLabel,
  getLeadStatusOptionsForType,
  isValidStatusTransition,
} from '@/lib/lead-workflow';
import {
  Phone,
  Send,
  Calendar,
  Clock,
  Search,
  MessageSquare,
  AlertCircle,
} from 'lucide-react';

interface LeadItem {
  id: string;
  fullName: string;
  phone: string;
  type: string;
  status: string;
  preferredDate: Date | string | null;
  preferredTime: string | null;
  managerNotes: string | null;
  source: string | null;
  createdAt: Date | string;
  model: {
    name: string;
  } | null;
  inventoryItem: {
    vinOrCode: string | null;
    exteriorColor: string;
    trim: {
      name: string;
      model: {
        name: string;
      };
    };
  } | null;
}

interface LeadTableProps {
  initialLeads: LeadItem[];
}

const TYPE_OPTIONS = [
  { label: 'Barchasi', value: 'ALL' },
  { label: 'Test-drayv', value: 'TEST_DRIVE' },
  { label: 'Bron qilish', value: 'CAR_RESERVE' },
  { label: 'Servis', value: 'SERVICE' },
  { label: 'Konsultatsiya', value: 'CONSULTATION' },
];

const STATUS_FILTER_OPTIONS = [
  { label: 'Barchasi', value: 'ALL' },
  { label: 'Yangi', value: 'NEW' },
  { label: 'Bog’lanildi', value: 'CONTACTED' },
  { label: 'Belgilandi / Band', value: 'SCHEDULED' },
  { label: 'Yakunlangan', value: 'DEAL_WON' },
  { label: 'Bekor', value: 'CANCELLED' },
];

export function LeadTable({ initialLeads }: LeadTableProps) {
  const [leads, setLeads] = useState<LeadItem[]>(initialLeads);
  const [filterType, setFilterType] = useState<string>('ALL');
  const [filterStatus, setFilterStatus] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeNoteModalLeadId, setActiveNoteModalLeadId] = useState<string | null>(null);
  const [newNote, setNewNote] = useState<string>('');
  const [updatingLeadId, setUpdatingLeadId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  const filteredLeads = leads.filter((lead) => {
    if (filterType !== 'ALL' && lead.type !== filterType) {
      return false;
    }
    if (filterStatus !== 'ALL' && lead.status !== filterStatus) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = lead.fullName.toLowerCase().includes(q);
      const matchPhone = lead.phone.includes(q);
      const matchModel =
        lead.model?.name.toLowerCase().includes(q) ||
        lead.inventoryItem?.trim.model.name.toLowerCase().includes(q);
      if (!matchName && !matchPhone && !matchModel) {
        return false;
      }
    }
    return true;
  });

  const paginated = paginateItems(filteredLeads, currentPage, ADMIN_PAGE_SIZE);

  const handleStatusChange = async (leadId: string, nextStatus: string) => {
    setErrorMsg('');
    setUpdatingLeadId(leadId);

    const res = await updateLeadStatusAction(leadId, nextStatus);
    if (!res.success) {
      setErrorMsg(res.error || 'Statusni yangilashda xatolik yuz berdi');
      setUpdatingLeadId(null);
      return;
    }

    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, status: nextStatus } : l))
    );
    setUpdatingLeadId(null);
  };

  const handleSaveNote = async (leadId: string) => {
    if (!newNote.trim()) return;
    setErrorMsg('');
    setUpdatingLeadId(leadId);

    const targetLead = leads.find((l) => l.id === leadId);
    const res = await updateLeadStatusAction(leadId, targetLead ? targetLead.status : 'CONTACTED', newNote);
    if (!res.success) {
      setErrorMsg(res.error || 'Izohni saqlashda xatolik');
      setUpdatingLeadId(null);
      return;
    }

    const timestamp = new Date().toLocaleString('uz-UZ');
    const appended = `[${timestamp}] ${newNote.trim()}`;

    setLeads((prev) =>
      prev.map((l) =>
        l.id === leadId
          ? {
              ...l,
              managerNotes: l.managerNotes ? `${l.managerNotes}\n${appended}` : appended,
            }
          : l
      )
    );

    setNewNote('');
    setActiveNoteModalLeadId(null);
    setUpdatingLeadId(null);
  };

  const renderScheduleOrDetail = (lead: LeadItem) => {
    if (lead.preferredDate) {
      return (
        <div className="space-y-0.5">
          <div className="font-semibold text-slate-800 flex items-center gap-1">
            <Calendar className="w-3 h-3 text-slate-400" />
            {new Date(lead.preferredDate).toLocaleDateString('uz-UZ')}
          </div>
          {lead.preferredTime && (
            <div className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
              <Clock className="w-3 h-3 text-slate-400" />
              {lead.preferredTime}
            </div>
          )}
        </div>
      );
    }

    if (lead.type === 'CAR_RESERVE') {
      return (
        <span className="text-[11px] text-amber-700 bg-amber-50/80 border border-amber-200/60 px-2 py-0.5 rounded-md font-medium inline-block">
          Shartnoma / Aloqa kutilmoqda
        </span>
      );
    }

    return <span className="text-slate-400 italic text-[11px]">Aloqa kutilmoqda</span>;
  };

  return (
    <div className="space-y-4">
      {errorMsg && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-600 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* LEAD TYPE TABS */}
      <div className="flex flex-wrap items-center gap-1.5 bg-white p-2.5 rounded-2xl border border-slate-200">
        {TYPE_OPTIONS.map((opt) => {
          const count =
            opt.value === 'ALL'
              ? leads.length
              : leads.filter((l) => l.type === opt.value).length;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                setFilterType(opt.value);
                setCurrentPage(1);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                filterType === opt.value
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
              }`}
            >
              {opt.label}
              <span className="ml-1.5 opacity-75 text-[10px] font-mono">{count}</span>
            </button>
          );
        })}
      </div>

      {/* STATUS FILTERS & SEARCH BAR */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200">
        {/* STATUS PILLS */}
        <div className="flex flex-wrap items-center gap-1.5">
          {STATUS_FILTER_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => {
                setFilterStatus(opt.value);
                setCurrentPage(1);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                filterStatus === opt.value
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200/60'
              }`}
            >
              {opt.label}
              {opt.value !== 'ALL' && (
                <span className="ml-1.5 opacity-60 text-[10px] font-mono">
                  {leads.filter((l) => (filterType === 'ALL' || l.type === filterType) && l.status === opt.value).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* SEARCH INPUT */}
        <div className="relative w-full md:w-64">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Mijoz ismi yoki telefoni..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:ring-2 focus:ring-slate-900 bg-slate-50/50"
          />
        </div>
      </div>

      {/* LEADS TABLE */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
        {filteredLeads.length === 0 ? (
          <div className="p-12 text-center text-xs text-slate-400">
            Tanlangan filtrlarga mos arizalar mavjud emas.
          </div>
        ) : (
          <>
            {/* MOBILE CARD LIST */}
            <div className="md:hidden divide-y divide-slate-100">
              {paginated.items.map((lead) => {
                const rawPhone = lead.phone.replace(/\D/g, '');
                const cleanPhone = rawPhone.startsWith('998') ? rawPhone : `998${rawPhone}`;
                const tgLink = `https://t.me/+${cleanPhone}`;
                const vehicleDisplay =
                  lead.inventoryItem
                    ? `${lead.inventoryItem.trim.model.name} (${lead.inventoryItem.exteriorColor})`
                    : lead.model
                    ? lead.model.name
                    : 'Umumiy';
                const statusOptions = getLeadStatusOptionsForType(lead.type);

                return (
                  <div key={lead.id} className="p-4 space-y-3 text-xs">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 text-sm truncate">
                          {lead.fullName}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <a
                            href={`tel:${lead.phone}`}
                            className="font-mono text-slate-600 hover:text-emerald-600 flex items-center gap-1"
                          >
                            <Phone className="w-3 h-3 text-slate-400" />
                            {formatPhoneNumber(lead.phone)}
                          </a>
                          <a
                            href={tgLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 hover:text-sky-500 p-0.5"
                            title="Telegram orqali yozish"
                          >
                            <Send className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                      <LeadStatusBadge status={lead.status} type={lead.type} />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-[11px]">
                      <span className="font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded-md">
                        {getLeadTypeLabel(lead.type)}
                      </span>
                      <span className="font-semibold text-slate-900">{vehicleDisplay}</span>
                    </div>

                    <div>{renderScheduleOrDetail(lead)}</div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <select
                        value={lead.status}
                        disabled={updatingLeadId === lead.id}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        className="text-[11px] font-medium bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-slate-700 focus:outline-none"
                      >
                        {statusOptions.map((opt) => (
                          <option
                            key={opt.value}
                            value={opt.value}
                            disabled={!isValidStatusTransition(lead.status, opt.value)}
                          >
                            {opt.label}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveNoteModalLeadId(lead.id);
                          setNewNote('');
                        }}
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-900 bg-slate-100 hover:bg-slate-200 px-2.5 py-1.5 rounded-lg"
                      >
                        <MessageSquare className="w-3 h-3" />
                        <span>Izoh qo&apos;shish</span>
                      </button>
                    </div>

                    {lead.managerNotes && (
                      <p className="text-[11px] text-slate-600 bg-slate-50 p-2 rounded-xl border border-slate-100 whitespace-pre-wrap font-mono leading-relaxed line-clamp-2">
                        {lead.managerNotes}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* DESKTOP TABLE */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-100 text-slate-400 uppercase text-[10px] tracking-wider font-semibold">
                  <tr>
                    <th className="px-5 py-3">Mijoz / Aloqa</th>
                    <th className="px-5 py-3">Ariza turi</th>
                    <th className="px-5 py-3">Avtomobil</th>
                    <th className="px-5 py-3">Sana / Tafsilot</th>
                    <th className="px-5 py-3">Holat (Pipeline)</th>
                    <th className="px-5 py-3">Menejer izohi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {paginated.items.map((lead) => {
                    const rawPhone = lead.phone.replace(/\D/g, '');
                    const cleanPhone = rawPhone.startsWith('998') ? rawPhone : `998${rawPhone}`;
                    const tgLink = `https://t.me/+${cleanPhone}`;

                    const vehicleDisplay =
                      lead.inventoryItem
                        ? `${lead.inventoryItem.trim.model.name} (${lead.inventoryItem.exteriorColor})`
                        : lead.model
                        ? lead.model.name
                        : 'Umumiy';
                    const statusOptions = getLeadStatusOptionsForType(lead.type);

                    return (
                      <tr key={lead.id} className="hover:bg-slate-50/70 transition-colors">
                        {/* CLIENT & CONTACTS */}
                        <td className="px-5 py-4">
                          <div className="font-bold text-slate-900 text-sm">
                            {lead.fullName}
                          </div>
                          <div className="flex items-center gap-2 mt-1">
                            <a
                              href={`tel:${lead.phone}`}
                              className="font-mono text-slate-600 hover:text-emerald-600 flex items-center gap-1 hover:underline"
                            >
                              <Phone className="w-3 h-3 text-slate-400" />
                              {formatPhoneNumber(lead.phone)}
                            </a>
                            <a
                              href={tgLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-slate-400 hover:text-sky-500 transition-colors p-0.5"
                              title="Telegram orqali yozish"
                            >
                              <Send className="w-3 h-3" />
                            </a>
                          </div>
                          <div className="text-[10px] text-slate-400 mt-1">
                            {new Date(lead.createdAt).toLocaleString('uz-UZ')}
                          </div>
                        </td>

                        {/* LEAD TYPE */}
                        <td className="px-5 py-4">
                          <span className="font-semibold text-slate-800 bg-slate-100 px-2.5 py-1 rounded-md text-[11px] inline-block">
                            {getLeadTypeLabel(lead.type)}
                          </span>
                        </td>

                        {/* VEHICLE */}
                        <td className="px-5 py-4 font-semibold text-slate-900">
                          <div>{vehicleDisplay}</div>
                          {lead.inventoryItem?.vinOrCode && (
                            <div className="text-[10px] font-mono text-slate-400 font-normal">
                              VIN: {lead.inventoryItem.vinOrCode}
                            </div>
                          )}
                        </td>

                        {/* APPOINTMENT DATE OR RESERVATION DETAIL */}
                        <td className="px-5 py-4 text-slate-600">
                          {renderScheduleOrDetail(lead)}
                        </td>

                        {/* STATUS SELECTOR */}
                        <td className="px-5 py-4">
                          <div className="space-y-1.5">
                            <LeadStatusBadge status={lead.status} type={lead.type} />
                            <div>
                              <select
                                value={lead.status}
                                disabled={updatingLeadId === lead.id}
                                onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                                className="text-[11px] font-medium bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-slate-700 focus:outline-none focus:ring-1 focus:ring-slate-900"
                              >
                                {statusOptions.map((opt) => (
                                  <option
                                    key={opt.value}
                                    value={opt.value}
                                    disabled={!isValidStatusTransition(lead.status, opt.value)}
                                  >
                                    {opt.label}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </td>

                        {/* MANAGER NOTES */}
                        <td className="px-5 py-4">
                          <div className="max-w-xs space-y-1.5">
                            {lead.managerNotes ? (
                              <p className="text-[11px] text-slate-600 bg-slate-50 p-2 rounded-xl border border-slate-100 whitespace-pre-wrap font-mono leading-relaxed line-clamp-3">
                                {lead.managerNotes}
                              </p>
                            ) : (
                              <span className="text-[11px] text-slate-400 italic block">
                                Izoh yo&apos;q
                              </span>
                            )}

                            <button
                              type="button"
                              onClick={() => {
                                setActiveNoteModalLeadId(lead.id);
                                setNewNote('');
                              }}
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-900 hover:underline"
                            >
                              <MessageSquare className="w-3 h-3" />
                              <span>Izoh qo&apos;shish</span>
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
        <Pagination
          currentPage={paginated.currentPage}
          totalPages={paginated.totalPages}
          totalItems={paginated.totalItems}
          startIndex={paginated.startIndex}
          endIndex={paginated.endIndex}
          onPageChange={setCurrentPage}
        />
      </div>

      {/* ADD NOTE MODAL */}
      {activeNoteModalLeadId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-slate-100 space-y-4">
            <h3 className="text-base font-bold text-slate-900">
              Menejer izohi qo&apos;shish
            </h3>
            <textarea
              rows={3}
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="Mijoz bilan suhbat natijasi, kelishilgan vaqt yoki qo'shimcha ma'lumot..."
              className="w-full p-3 rounded-xl border border-slate-200 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
            />
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveNoteModalLeadId(null)}
                className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl"
              >
                Bekor qilish
              </button>
              <button
                type="button"
                onClick={() => handleSaveNote(activeNoteModalLeadId)}
                className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-sm"
              >
                Saqlash
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
