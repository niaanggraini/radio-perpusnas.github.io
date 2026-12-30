import { useEffect, useState } from 'react'
import { BookOpen, ChevronLeft, ChevronRight, Headphones, Mic, Radio } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface SlideItem {
  id: string
  judulBaris1: string
  judulBaris2: string
  jadwal: string
  deskripsi: string
  bg: string
  accent: string
  ikon: LucideIcon
}

const SLIDES: SlideItem[] = [
  {
    id: 'radio-wbs',
    judulBaris1: 'RADIO',
    judulBaris2: 'WBS',
    jadwal: 'SIARAN LANGSUNG • 24 JAM',
    deskripsi: 'Alunan musik, informasi literasi, dan kabar terbaru dari Perpusnas RI.',
    bg: 'bg-[#0B3B60]',
    accent: 'text-[#124e7d]',
    ikon: Radio,
  },
  {
    id: 'lib-talks',
    judulBaris1: 'LIB',
    judulBaris2: 'TALKS',
    jadwal: 'SETIAP SENIN • 10:00 WIB',
    deskripsi: 'Bincang santai seputar dunia perpustakaan, buku, dan pegiat literasi.',
    bg: 'bg-[#0d6268]',
    accent: 'text-[#127a82]',
    ikon: Mic,
  },
  {
    id: 'naskah-nusantara',
    judulBaris1: 'NASKAH',
    judulBaris2: 'NUSANTARA',
    jadwal: 'SETIAP RABU • 13:00 WIB',
    deskripsi: 'Mengupas kisah dan kekayaan manuskrip kuno koleksi Nusantara.',
    bg: 'bg-[#7a2835]',
    accent: 'text-[#963343]',
    ikon: BookOpen,
  },
  {
    id: 'audio-book',
    judulBaris1: 'AUDIO',
    judulBaris2: 'BOOK',
    jadwal: '00:00 - 05:00 WIB',
    deskripsi: 'Dengarkan pembacaan kisah sastra pilihan untuk menemani waktu istirahat.',
    bg: 'bg-[#2c2f7a]',
    accent: 'text-[#393d96]',
    ikon: Headphones,
  },
]

export default function HeroCarousel() {
  const [index, setIndex] = useState(0)

  const prev = () => setIndex((curr) => (curr === 0 ? SLIDES.length - 1 : curr - 1))
  const next = () => setIndex((curr) => (curr === SLIDES.length - 1 ? 0 : curr + 1))

  // Geser otomatis setiap 6 detik
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((curr) => (curr === SLIDES.length - 1 ? 0 : curr + 1))
    }, 6000)
    return () => clearInterval(timer)
  }, [])

  const aktif = SLIDES[index]
  const IkonProgram = aktif.ikon

  return (
    <section
      aria-label="Sorotan program siaran"
      className={`relative overflow-hidden rounded-2xl transition-colors duration-500 ${aktif.bg} text-white`}
    >
      {/* Aksen latar belakang geometris miring */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-12 left-[10%] h-[160%] w-[56%] -rotate-12 rounded-[64px] border-[48px] border-white/10 ${aktif.accent}`}
      />

      {/* Konten Utama Slide: Teks di kiri, Ikon di kanan */}
      <div className="relative z-10 mx-auto flex min-h-[250px] max-w-5xl flex-col items-center justify-between gap-8 px-14 py-8 sm:min-h-[280px] sm:px-20 md:flex-row lg:py-10">
        {/* Kiri: Jadwal + Judul Besar + Deskripsi */}
        <div className="flex flex-col items-center text-center md:items-start md:text-left">
          <span className="inline-block rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            {aktif.jadwal}
          </span>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="mt-3 text-5xl font-extrabold uppercase leading-[0.94] tracking-tight sm:text-6xl lg:text-[72px]"
          >
            {aktif.judulBaris1}
            <br />
            {aktif.judulBaris2}
          </h2>
          <p className="mt-3 max-w-md text-sm font-medium leading-relaxed text-white/90 sm:text-base">
            {aktif.deskripsi}
          </p>
        </div>

        {/* Kanan: Kotak Ikon Program */}
        <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-[32px] bg-white/15 text-white shadow-inner backdrop-blur-sm sm:h-40 sm:w-40 lg:h-44 lg:w-44">
          <IkonProgram size={64} strokeWidth={1.75} aria-hidden="true" />
        </div>
      </div>

      {/* Tombol Panah Kiri */}
      <button
        type="button"
        onClick={prev}
        aria-label="Slide sebelumnya"
        className="absolute left-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white transition hover:bg-black/55 sm:left-4"
      >
        <ChevronLeft size={18} aria-hidden="true" />
      </button>

      {/* Tombol Panah Kanan */}
      <button
        type="button"
        onClick={next}
        aria-label="Slide berikutnya"
        className="absolute right-3 top-1/2 z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-black/35 text-white transition hover:bg-black/55 sm:right-4"
      >
        <ChevronRight size={18} aria-hidden="true" />
      </button>

      {/* Indikator Titik di Bawah */}
      <div className="relative z-20 flex justify-center gap-2 pb-4">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.id}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Tampilkan slide ${slide.judulBaris1} ${slide.judulBaris2}`}
            className={`h-2.5 w-2.5 rounded-full border border-white transition ${
              i === index ? 'bg-white' : 'bg-transparent hover:bg-white/40'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
