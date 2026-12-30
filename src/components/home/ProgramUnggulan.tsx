import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { ambilSeriUnggulan, type SeriKatalog } from '../../services/catalog'
import SeriCard from '../catalog/SeriCard'
import { Kosong, Pemuatan } from '../common/StateBox'

export default function ProgramUnggulan() {
  const [seri, setSeri] = useState<SeriKatalog[]>([])
  const [memuat, setMuat] = useState(true)
  const [bisaKiri, setBisaKiri] = useState(false)
  const [bisaKanan, setBisaKanan] = useState(false)
  const sliderRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let masihAktif = true
    void ambilSeriUnggulan().then((data) => {
      if (!masihAktif) return
      setSeri(data)
      setMuat(false)
    })
    return () => {
      masihAktif = false
    }
  }, [])

  const cekScroll = () => {
    const el = sliderRef.current
    if (!el) return
    setBisaKiri(el.scrollLeft > 4)
    setBisaKanan(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    cekScroll()
    window.addEventListener('resize', cekScroll)
    return () => window.removeEventListener('resize', cekScroll)
  }, [seri, memuat])

  const geser = (arah: 'kiri' | 'kanan') => {
    const el = sliderRef.current
    if (!el) return
    const jarak = Math.max(el.clientWidth * 0.8, 300)
    el.scrollBy({
      left: arah === 'kiri' ? -jarak : jarak,
      behavior: 'smooth',
    })
  }

  return (
    <section aria-labelledby="judul-unggulan">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="judul-unggulan"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="text-xl font-bold text-perpusnas-blue dark:text-slate-100 sm:text-2xl"
          >
            Program Unggulan
          </h2>
          <p className="mt-1 text-sm text-perpusnas-gray-600 dark:text-slate-400">
            Seri pilihan untuk mulai menjelajah arsip WBS.
          </p>
        </div>
        <Link
          to="/program"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-perpusnas-blue/10 px-4 py-2 text-xs font-semibold text-perpusnas-blue transition-colors hover:bg-perpusnas-blue hover:text-white dark:bg-sky-400/15 dark:text-sky-300 dark:hover:bg-sky-400 dark:hover:text-slate-950"
        >
          Semua seri
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-5">
        {memuat ? (
          <Pemuatan pesan="Memuat program unggulan..." />
        ) : seri.length === 0 ? (
          <Kosong
            judul="Belum ada seri unggulan"
            pesan="Daftar seri akan muncul setelah katalog tersedia."
          />
        ) : (
          <div className="relative flex items-center gap-3 sm:gap-4">
            {/* Tombol Panah Kiri (di luar kartu) */}
            <button
              type="button"
              onClick={() => geser('kiri')}
              disabled={!bisaKiri}
              aria-label="Geser ke kiri"
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B3B60] text-white shadow-md transition dark:border dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300 ${
                bisaKiri
                  ? 'hover:scale-105 hover:bg-[#0d6268] dark:hover:bg-sky-400 dark:hover:text-slate-950'
                  : 'cursor-not-allowed opacity-30'
              }`}
            >
              <ChevronLeft size={20} strokeWidth={2.5} aria-hidden="true" />
            </button>

            {/* Container Slider (terjepit rapi di tengah) */}
            <div
              ref={sliderRef}
              onScroll={cekScroll}
              className="flex min-w-0 flex-1 snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {seri.map((item) => (
                <div
                  key={item.id}
                  className="w-[82%] shrink-0 snap-start sm:w-[47%] lg:w-[32%]"
                >
                  <SeriCard seri={item} />
                </div>
              ))}
            </div>

            {/* Tombol Panah Kanan (di luar kartu) */}
            <button
              type="button"
              onClick={() => geser('kanan')}
              disabled={!bisaKanan}
              aria-label="Geser ke kanan"
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B3B60] text-white shadow-md transition dark:border dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300 ${
                bisaKanan
                  ? 'hover:scale-105 hover:bg-[#0d6268] dark:hover:bg-sky-400 dark:hover:text-slate-950'
                  : 'cursor-not-allowed opacity-30'
              }`}
            >
              <ChevronRight size={20} strokeWidth={2.5} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}