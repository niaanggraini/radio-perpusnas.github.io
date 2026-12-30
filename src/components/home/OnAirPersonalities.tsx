import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Headphones, Mic2, Radio } from 'lucide-react'
import { ambilPenyiar, type Penyiar } from '../../services/catalog'
import { Kosong, Pemuatan } from '../common/StateBox'

const fotoBawaan = `${import.meta.env.BASE_URL}placeholder-penyiar.svg`

type FilterPeran = 'semua' | 'announcer' | 'host'

type PenyiarDenganPeran = Penyiar & {
  peran?: string | null
  role?: string | null
}

function deteksiPeran(orang: PenyiarDenganPeran): 'announcer' | 'host' {
  const nilai = (orang.peran ?? orang.role ?? '').toLowerCase()
  if (nilai.includes('host') || nilai.includes('moderator')) return 'host'
  return 'announcer'
}

interface OnAirPersonalitiesProps {
  tampilkanFilter?: boolean
}

export default function OnAirPersonalities({
  tampilkanFilter = false,
}: OnAirPersonalitiesProps) {
  const [penyiar, setPenyiar] = useState<PenyiarDenganPeran[]>([])
  const [memuat, setMuat] = useState(true)
  const [filter, setFilter] = useState<FilterPeran>('semua')

  useEffect(() => {
    let masihAktif = true
    void ambilPenyiar().then((data) => {
      if (!masihAktif) return
      setPenyiar(data)
      setMuat(false)
    })
    return () => {
      masihAktif = false
    }
  }, [])

  const tersaring = useMemo(() => {
    if (!tampilkanFilter || filter === 'semua') return penyiar
    return penyiar.filter((orang) => deteksiPeran(orang) === filter)
  }, [penyiar, filter, tampilkanFilter])

  const daftarTab: { id: FilterPeran; label: string; ikon: typeof Radio }[] = [
    { id: 'semua', label: 'Semua', ikon: Radio },
    { id: 'announcer', label: 'Announcer / Broadcaster', ikon: Mic2 },
    { id: 'host', label: 'Host', ikon: Headphones },
  ]

  return (
    <section aria-labelledby="judul-penyiar">
      {/* Header Section */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-4 dark:border-slate-800 sm:flex-row sm:items-end">
        <div>
          <h2
            id="judul-penyiar"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="mt-1 text-xl font-bold tracking-tight text-[#0B3B60] dark:text-slate-100 sm:text-2xl"
          >
            On-Air Personalities
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Suara-suara di balik siaran radio dan siniar Widya Bahana Swara Perpusnas.
          </p>
        </div>

        {/* Filter hanya tampil di halaman Tentang; di Beranda tampil tombol pill seragam */}
        {tampilkanFilter ? (
          <div role="tablist" aria-label="Filter peran penyiar" className="flex gap-5 overflow-x-auto">
            {daftarTab.map((tab) => {
              const Ikon = tab.ikon
              const aktif = filter === tab.id
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={aktif}
                  onClick={() => setFilter(tab.id)}
                  className={`relative inline-flex shrink-0 items-center gap-1.5 pb-2 text-xs font-bold transition-colors sm:text-sm ${
                    aktif
                      ? 'text-[#0B3B60] dark:text-sky-300'
                      : 'text-slate-500 hover:text-[#0B3B60] dark:text-slate-400 dark:hover:text-sky-300'
                  }`}
                >
                  <Ikon size={14} aria-hidden="true" />
                  {tab.label}
                  {aktif && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#0B3B60] dark:bg-sky-400"
                    />
                  )}
                </button>
              )
            })}
          </div>
        ) : (
          <Link
            to="/tentang"
            className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-perpusnas-blue/10 px-4 py-2 text-xs font-semibold text-perpusnas-blue transition-colors hover:bg-perpusnas-blue hover:text-white dark:bg-sky-400/15 dark:text-sky-300 dark:hover:bg-sky-400 dark:hover:text-slate-950"
          >
            Kenali semua tim
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* Konten Kartu */}
      <div className="mt-6">
        {memuat ? (
          <Pemuatan pesan="Memuat daftar penyiar..." />
        ) : tersaring.length === 0 ? (
          <Kosong
            judul={
              filter === 'semua'
                ? 'Profil penyiar belum diisi'
                : `Belum ada data ${filter === 'host' ? 'Host' : 'Announcer / Broadcaster'}`
            }
            pesan={
              filter === 'semua'
                ? 'Foto dan bio penyiar akan muncul di sini setelah pengelola menambahkannya.'
                : 'Pilih tab Semua untuk melihat jajaran tim siaran WBS lainnya.'
            }
          />
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tersaring.map((orang) => {
              const isHost = deteksiPeran(orang) === 'host'
              const IkonPeran = isHost ? Headphones : Mic2

              const headerBg = isHost
                ? 'bg-gradient-to-r from-[#0d6268] via-[#117a82] to-[#1a9aa3] dark:from-teal-950 dark:via-teal-900 dark:to-teal-800'
                : 'bg-gradient-to-r from-[#0B3B60] via-[#105082] to-[#1a6ba6] dark:from-slate-800 dark:via-sky-950 dark:to-sky-900'

              const badgeStyle = isHost
                ? 'bg-[#0d6268] text-white shadow-sm shadow-[#0d6268]/25 dark:bg-teal-500/20 dark:text-teal-300 dark:shadow-none'
                : 'bg-[#0B3B60] text-white shadow-sm shadow-[#0B3B60]/25 dark:bg-sky-500/20 dark:text-sky-300 dark:shadow-none'

              const borderHover = isHost
                ? 'hover:border-[#0d6268]/45 dark:hover:border-teal-400/40'
                : 'hover:border-[#0B3B60]/45 dark:hover:border-sky-400/40'

              return (
                <li
                  key={orang.id}
                  className={`group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 ${borderHover}`}
                >
                  {/* Banner Warna di Bagian Atas */}
                  <div className={`relative h-20 w-full overflow-hidden ${headerBg}`}>
                    <IkonPeran
                      aria-hidden="true"
                      size={92}
                      strokeWidth={1.25}
                      className="pointer-events-none absolute -bottom-5 -right-2 text-white/15 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                    />
                  </div>

                  {/* Area Konten + Foto Mengapung */}
                  <div className="relative flex flex-1 flex-col items-center px-6 pb-6 text-center">
                    <img
                      src={orang.foto_url ?? fotoBawaan}
                      alt={orang.foto_url ? `Foto ${orang.nama}` : 'Foto penyiar belum tersedia'}
                      width={96}
                      height={96}
                      loading="lazy"
                      decoding="async"
                      className="-mt-12 h-24 w-24 rounded-full bg-slate-100 object-cover shadow-md ring-4 ring-white transition-transform duration-200 group-hover:scale-105 dark:bg-slate-800 dark:ring-slate-900"
                    />

                    {/* Badge Peran */}
                    <span
                      className={`mt-3.5 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide ${badgeStyle}`}
                    >
                      <IkonPeran size={12} aria-hidden="true" />
                      {isHost ? 'Host' : 'Announcer / Broadcaster'}
                    </span>

                    {/* Nama & Bio */}
                    <h3
                      style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                      className="mt-2.5 text-lg font-bold text-[#0B3B60] dark:text-slate-100"
                    >
                      {orang.nama}
                    </h3>
                    {orang.bio && (
                      <p className="mt-1 line-clamp-2 max-w-xs text-xs leading-relaxed text-slate-600 dark:text-slate-400 sm:text-sm">
                        {orang.bio}
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        )}
      </div>
    </section>
  )
}