import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const daftarMitra = [
  {
    nama: 'Ombudsman RI',
    logo: `${import.meta.env.BASE_URL}partners/ombudsman.png`,
    tautan: 'https://ombudsman.go.id',
  },
  {
    nama: 'Mahkamah Konstitusi RI',
    logo: `${import.meta.env.BASE_URL}partners/mk.svg`,
    tautan: 'https://www.mkri.id',
  },
  {
    nama: 'Komnas Perempuan',
    logo: `${import.meta.env.BASE_URL}partners/komnas-perempuan.png`,
    tautan: 'https://komnasperempuan.go.id',
  },
]

export default function MitraKami() {
  const sliderRef = useRef<HTMLDivElement>(null)
  const [bisaGeser, setBisaGeser] = useState(false)
  const [bisaKiri, setBisaKiri] = useState(false)
  const [bisaKanan, setBisaKanan] = useState(false)

  const cekScroll = () => {
    const el = sliderRef.current
    if (!el) return
    const overflow = el.scrollWidth > el.clientWidth + 4
    setBisaGeser(overflow)
    setBisaKiri(el.scrollLeft > 4)
    setBisaKanan(el.scrollLeft + el.clientWidth < el.scrollWidth - 4)
  }

  useEffect(() => {
    cekScroll()
    window.addEventListener('resize', cekScroll)
    return () => window.removeEventListener('resize', cekScroll)
  }, [])

  const geser = (arah: 'kiri' | 'kanan') => {
    const el = sliderRef.current
    if (!el) return
    const jarak = Math.max(el.clientWidth * 0.7, 260)
    el.scrollBy({
      left: arah === 'kiri' ? -jarak : jarak,
      behavior: 'smooth',
    })
  }

  return (
    <section aria-labelledby="judul-mitra" className="pt-4">
      <div className="text-center">
        <h2
          id="judul-mitra"
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          className="text-xl font-bold tracking-tight text-perpusnas-blue dark:text-slate-100 sm:text-2xl"
        >
          Mitra Kolaborasi
        </h2>
        <p className="mx-auto mt-1.5 max-w-xl text-sm text-perpusnas-gray-600 dark:text-slate-400">
          Berbagai pihak yang telah berkolaborasi bersama Radio dan Siniar WBS Perpusnas.
        </p>
      </div>

      <div className="mt-10 flex items-center gap-3 sm:gap-4">
        {/* Panah kiri (muncul hanya kalau sudah overflow) */}
        {bisaGeser && (
          <button
            type="button"
            onClick={() => geser('kiri')}
            disabled={!bisaKiri}
            aria-label="Geser mitra ke kiri"
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-perpusnas-blue shadow-sm transition dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300 ${
              bisaKiri
                ? 'hover:border-perpusnas-blue hover:bg-perpusnas-blue hover:text-white dark:hover:border-sky-400 dark:hover:bg-sky-400 dark:hover:text-slate-950'
                : 'cursor-not-allowed opacity-30'
            }`}
          >
            <ChevronLeft size={18} strokeWidth={2.5} aria-hidden="true" />
          </button>
        )}

        {/* Deretan horizontal */}
        <div
          ref={sliderRef}
          onScroll={cekScroll}
          className={`flex min-w-0 flex-1 snap-x snap-mandatory gap-10 overflow-x-auto scroll-smooth py-2 sm:gap-14 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
            bisaGeser ? 'justify-start' : 'justify-center'
          }`}
        >
          {daftarMitra.map((mitra) => (
            <a
              key={mitra.nama}
              href={mitra.tautan}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex shrink-0 snap-start flex-col items-center text-center transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Lingkaran logo tetap bg-white di dark mode agar logo selalu jelas */}
              <div className="flex h-32 w-32 items-center justify-center rounded-full border border-slate-200/80 bg-white p-2.5 shadow-sm transition-all duration-200 group-hover:border-perpusnas-blue/30 group-hover:shadow-md dark:border-slate-700 dark:group-hover:border-sky-400/50 sm:h-36 sm:w-36">
                <img
                  src={mitra.logo}
                  alt={`Logo ${mitra.nama}`}
                  loading="lazy"
                  decoding="async"
                  className="max-h-full max-w-full object-contain opacity-85 grayscale transition-all duration-200 group-hover:opacity-100 group-hover:grayscale-0"
                />
              </div>
              <h3 className="mt-3.5 text-sm font-bold text-perpusnas-gray-900 transition-colors group-hover:text-perpusnas-blue dark:text-slate-200 dark:group-hover:text-sky-300">
                {mitra.nama}
              </h3>
            </a>
          ))}
        </div>

        {/* Panah kanan (muncul hanya kalau sudah overflow) */}
        {bisaGeser && (
          <button
            type="button"
            onClick={() => geser('kanan')}
            disabled={!bisaKanan}
            aria-label="Geser mitra ke kanan"
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-perpusnas-blue shadow-sm transition dark:border-slate-700 dark:bg-slate-900 dark:text-sky-300 ${
              bisaKanan
                ? 'hover:border-perpusnas-blue hover:bg-perpusnas-blue hover:text-white dark:hover:border-sky-400 dark:hover:bg-sky-400 dark:hover:text-slate-950'
                : 'cursor-not-allowed opacity-30'
            }`}
          >
            <ChevronRight size={18} strokeWidth={2.5} aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  )
}