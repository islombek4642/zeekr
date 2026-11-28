import { prisma } from '@/lib/prisma';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { AdminCarsList, type AdminCarModelItem } from '@/components/admin/AdminCarsList';

export const dynamic = 'force-dynamic';

export default async function AdminCarsPage() {
  let models: AdminCarModelItem[] = [];
  try {
    models = (await prisma.carModel.findMany({
      include: {
        trims: { select: { id: true } },
        colors: { select: { id: true } },
        _count: {
          select: { leads: true },
        },
      },
      orderBy: {
        orderIndex: 'asc',
      },
    })) as AdminCarModelItem[];
  } catch (err) {
    console.error('Error fetching admin cars:', err);
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Modellar Katalogi
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Sayt vitrinasidagi Zeekr elektromobillari modellari va komplektatsiyalari
          </p>
        </div>
        <Link
          href="/admin/cars/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold tracking-wider uppercase shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Yangi model qo&apos;shish</span>
        </Link>
      </div>

      {/* PAGINATED MODELS LIST */}
      <AdminCarsList initialModels={models} />
    </div>
  );
}
