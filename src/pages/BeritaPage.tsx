import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import ArtikelCard from '../components/artikel/ArtikelCard'
import { Kosong, Pemuatan } from '../components/common/StateBox'
import { ambilDaftarArtikelPublik } from '../services/artikel'
import { lacakEvent } from '../services/ga4'
import type { Artikel, KategoriArtikel } from '../types/database.types'
import { KATEGORI_ARTIKEL, namaKategoriArtikel } from '../utils/formatArtikel'

const PER_HALAMAN = 6

type Filter = KategoriArtikel | 'semua'

export default function BeritaPage() {
  const [params, setParams] = useSearchParams()
  const kategoriParam = params.get('kategori') ?? 'semua'
  const kategori: Filter = KATEGORI_ARTIKEL.includes(kategoriParam as KategoriArtikel)
    ? (kategoriParam as KategoriArtikel)
    : 'semua'
  const halaman = Math.max(1, Number(params.get('halaman')) || 1)

  const [artikel, setArtikel] = useState<Artikel[]>([])
  const [total, setTotal] = useState(0)
  const [memuat, setMuat] = useState(true)
  const [galat, setGalat] = useState('')

  useEffect(() => {
    let masihAktif = true
    setMuat(true)
    setGalat('')
    void ambilDaftarArtikelPublik(kategori, halaman, PER_HALAMAN).then((hasil) => {
      if (!masihAktif) return
      setArtikel(hasil.artikel)
      setTotal(hasil.total)
      setGalat(hasil.galat ?? '')
      setMuat(false)
    })
    return () => {
      masihAktif = false
    }
  }, [kategori, halaman])

  const totalHalaman = Math.max(1, Math.ceil(total / PER_HALAMAN))

  useEffect(() => {
    if (!memuat && halaman > totalHalaman) {
      const berikut: Record<string, string> = {}
      if (kategori !== 'semua') berikut.kategori = kategori
      if (totalHalaman > 1) berikut.halaman = String(totalHalaman)
      setParams(berikut, { replace: true })
    }
  }, [halaman, kategori, memuat, setParams, totalHalaman])

  function pilihKategori(pilihan: Filter): void {
    lacakEvent('artikel_filter', { kategori: pilihan })
    setParams(pilihan === 'semua' ? {} : { kategori: pilihan })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function bukaHalaman(nomor: number): void {
    lacakEvent('artikel_halaman', { halaman: nomor, kategori })
    const berikut: Record<string, string> = {}
    if (kategori !== 'semua') berikut.kategori = kategori
    if (nomor > 1) berikut.halaman = String(nomor)
    setParams(berikut)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const daftarFilter: Filter[] = ['semua', ...KATEGORI_ARTIKEL]

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Dark Navy — Statistik Bersih Tanpa Kotak */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-perpusnas-blue to-perpusnas-blue-dark p-6 text-white shadow-md dark:border dark:border-slate-800 dark:from-slate-900 dark:to-sky-950 sm:p-8">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/5 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <h1
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Berita &amp; Artikel
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              Kabar terbaru, tulisan literasi, dan pengumuman resmi dari Radio dan Siniar WBS Perpusnas.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-6 sm:gap-8">
            <div>
              <p
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                className="text-2xl font-extrabold leading-none tabular-nums text-white sm:text-3xl"
              >
                {memuat ? '-' : total}
              </p>
              <p className="mt-1 text-xs font-medium text-white/75">Tulisan</p>
            </div>

            <span className="h-9 w-px bg-white/20" aria-hidden="true" />

            <div>
              <p
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                className="text-2xl font-extrabold leading-none tabular-nums text-white sm:text-3xl"
              >
                {memuat ? '-' : `${halaman}/${totalHalaman}`}
              </p>
              <p className="mt-1 text-xs font-medium text-white/75">Halaman</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Kategori (Underline Tab) */}
      <div className="mt-7 overflow-x-auto border-b border-slate-200 dark:border-slate-800">
        <nav aria-label="Filter kategori artikel" className="flex min-w-max gap-6">
          {daftarFilter.map((item) => {
            const dipilih = kategori === item
            return (
              <button
                key={item}
                type="button"
                aria-pressed={dipilih}
                onClick={() => pilihKategori(item)}
                className={`relative shrink-0 pb-3 text-sm font-semibold transition-colors ${
                  dipilih
                    ? 'text-perpusnas-blue dark:text-slate-100'
                    : 'text-perpusnas-gray-600 hover:text-perpusnas-blue dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {item === 'semua' ? 'Semua' : namaKategoriArtikel(item)}
                {dipilih && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-perpusnas-blue dark:bg-slate-100"
                    aria-hidden="true"
                  />
                )}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Daftar Artikel */}
      <div className="mt-6">
        {memuat ? (
          <Pemuatan pesan="Memuat berita dan artikel..." />
        ) : galat ? (
          <Kosong judul="Berita belum dapat dimuat" pesan={galat} />
        ) : artikel.length === 0 ? (
          <Kosong
            judul="Belum ada tulisan"
            pesan="Tulisan untuk kategori ini belum tersedia. Coba pilih kategori lain."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {artikel.map((item) => (
              <ArtikelCard key={item.id} artikel={item} />
            ))}
          </div>
        )}
      </div>

      {/* Paginasi */}
      {!memuat && total > PER_HALAMAN && (
        <nav aria-label="Navigasi halaman berita" className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => bukaHalaman(halaman - 1)}
            disabled={halaman <= 1}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-perpusnas-blue transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <ChevronLeft size={15} aria-hidden="true" />
            Sebelumnya
          </button>
          <span className="text-sm font-semibold tabular-nums text-perpusnas-gray-900 dark:text-slate-200">
            {halaman} / {totalHalaman}
          </span>
          <button
            type="button"
            onClick={() => bukaHalaman(halaman + 1)}
            disabled={halaman >= totalHalaman}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-perpusnas-blue transition hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Berikutnya
            <ChevronRight size={15} aria-hidden="true" />
          </button>
        </nav>
      )}
    </div>
  )
}