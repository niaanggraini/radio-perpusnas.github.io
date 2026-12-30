import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import CategoryFilter from '../components/catalog/CategoryFilter'
import SeriCard from '../components/catalog/SeriCard'
import { Kosong, Pemuatan } from '../components/common/StateBox'
import { ambilRingkasanEpisode, ambilSemuaSeri, type SeriKatalog } from '../services/catalog'

export default function ProgramListPage() {
  const [params, setParams] = useSearchParams()
  const kategori = params.get('kategori') ?? 'semua_kategori'
  const [seri, setSeri] = useState<SeriKatalog[]>([])
  const [hitung, setHitung] = useState<Record<string, number>>({})
  const [memuat, setMuat] = useState(true)

  function ubahKategori(nilai: string) {
    setParams(nilai === 'semua_kategori' ? {} : { kategori: nilai })
  }

  useEffect(() => {
    let masihAktif = true
    void Promise.all([ambilSemuaSeri(), ambilRingkasanEpisode()]).then(([daftarSeri, daftarEpisode]) => {
      if (!masihAktif) return
      const jumlah: Record<string, number> = {}
      for (const episode of daftarEpisode) {
        jumlah[episode.seri_id] = (jumlah[episode.seri_id] ?? 0) + 1
      }
      setSeri(daftarSeri)
      setHitung(jumlah)
      setMuat(false)
    })
    return () => {
      masihAktif = false
    }
  }, [])

  const tersaring = useMemo(
    () => (kategori === 'semua_kategori' ? seri : seri.filter((item) => item.kategori === kategori)),
    [seri, kategori]
  )

  const totalEpisode = useMemo(
    () => Object.values(hitung).reduce((total, jml) => total + jml, 0),
    [hitung]
  )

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
              Jelajah Program
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              Temukan berbagai seri siaran Widya Bahana Swara, termasuk program unggulan Ruang Literasi dan arsip
              video pilihan.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-6 sm:gap-8">
            <div>
              <p
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                className="text-2xl font-extrabold leading-none tabular-nums text-white sm:text-3xl"
              >
                {memuat ? '-' : seri.length}
              </p>
              <p className="mt-1 text-xs font-medium text-white/75">Seri</p>
            </div>

            <span className="h-9 w-px bg-white/20" aria-hidden="true" />

            <div>
              <p
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                className="text-2xl font-extrabold leading-none tabular-nums text-white sm:text-3xl"
              >
                {memuat ? '-' : totalEpisode}
              </p>
              <p className="mt-1 text-xs font-medium text-white/75">Episode</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Kategori (Underline Tab) */}
      <div className="mt-7">
        <CategoryFilter aktif={kategori} onChange={ubahKategori} />
      </div>

      {/* Grid 3 Kolom */}
      <div className="mt-6">
        {memuat ? (
          <Pemuatan pesan="Memuat katalog seri..." />
        ) : tersaring.length === 0 ? (
          <Kosong
            judul="Tidak ada seri pada topik ini"
            pesan="Pilih topik lain untuk melihat katalog yang tersedia."
          />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {tersaring.map((item) => (
              <SeriCard key={item.id} seri={item} jumlahEpisode={hitung[item.id] ?? 0} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}