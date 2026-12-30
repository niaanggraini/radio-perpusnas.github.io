import { Loader2, Inbox } from 'lucide-react'

export function Pemuatan({ pesan = 'Memuat data...' }: { pesan?: string }) {
  return (
    <div className="flex items-center justify-center gap-3 rounded-xl border border-perpusnas-blue/10 bg-white p-10 text-sm text-perpusnas-gray-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
      <Loader2 size={18} aria-hidden="true" className="animate-spin text-perpusnas-blue dark:text-sky-400" />
      {pesan}
    </div>
  )
}

export function Kosong({ judul, pesan }: { judul: string; pesan: string }) {
  return (
    <div className="rounded-xl border border-dashed border-perpusnas-blue/20 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900/60">
      <Inbox size={24} aria-hidden="true" className="mx-auto text-perpusnas-blue/60 dark:text-slate-400" />
      <p className="mt-3 font-semibold text-perpusnas-gray-900 dark:text-slate-100">{judul}</p>
      <p className="mt-1 text-sm text-perpusnas-gray-600 dark:text-slate-400">{pesan}</p>
    </div>
  )
}

export function PenandaKosong({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800 dark:border-amber-400/30 dark:bg-amber-950/40 dark:text-amber-300">
      {label} kosong
    </span>
  )
}