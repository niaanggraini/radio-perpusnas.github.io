import { useEffect, useState, type ReactNode } from 'react'
import { ambilHalaman } from '../../services/catalog'
import type { HalamanStatis } from '../../types/database.types'
import { Pemuatan } from './StateBox'

type Props = {
  slug: string
  judulFallback: string
  isiFallback: string
  children?: ReactNode
}

export default function HalamanStatisView({ slug, judulFallback, isiFallback, children }: Props) {
  const [halaman, setHalaman] = useState<HalamanStatis | null>(null)
  const [memuat, setMuat] = useState(true)

  useEffect(() => {
    let masihAktif = true
    void ambilHalaman(slug).then((data) => {
      if (!masihAktif) return
      setHalaman(data)
      setMuat(false)
    })
    return () => {
      masihAktif = false
    }
  }, [slug])

  if (memuat) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Pemuatan pesan="Memuat halaman..." />
      </div>
    )
  }

  const judul = halaman?.judul ?? judulFallback
  const isi = halaman?.konten_markdown ?? isiFallback
  const paragraf = isi.split(/\n{2,}/).map((bagian) => bagian.trim()).filter(Boolean)

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Dark Navy — Konsisten dengan Jadwal, Program & Berita */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-perpusnas-blue to-perpusnas-blue-dark p-6 text-white shadow-md dark:border dark:border-slate-800 dark:from-slate-900 dark:to-sky-950 sm:p-8">
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/5 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative max-w-2xl">
          <h1
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            {judul}
          </h1>
          {halaman?.ringkasan && (
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              {halaman.ringkasan}
            </p>
          )}
        </div>
      </div>

      {/* Konten Utama */}
      <div className="mt-8 space-y-4 rounded-2xl border border-slate-200/70 border-l-4 border-l-perpusnas-gold bg-white p-6 shadow-sm dark:border-slate-800 dark:border-l-perpusnas-gold dark:bg-slate-900 sm:p-8">
        {paragraf.map((bagian, indeks) => (
          <p
            key={indeks}
            className="text-sm leading-relaxed text-perpusnas-gray-600 dark:text-slate-300 sm:text-base"
          >
            {bagian}
          </p>
        ))}
      </div>

      {/* Slot Tambahan (misalnya 4 Fokus Utama di halaman Tentang) */}
      {children}
    </div>
  )
}