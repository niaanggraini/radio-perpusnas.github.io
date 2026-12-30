import { Link } from 'react-router-dom'
import { ArrowRight, Layers3, PlayCircle } from 'lucide-react'
import type { SeriKatalog } from '../../services/catalog'
import { labelKategori } from '../../utils/formatters'

type Props = {
  seri: SeriKatalog
  jumlahEpisode?: number
}

export default function SeriCard({ seri, jumlahEpisode }: Props) {
  return (
    <Link
      to={`/program/${seri.slug}`}
      className="group flex h-full flex-col transition-transform duration-300 hover:-translate-y-0.5"
    >
      {/* Thumbnail saja yang membulat */}
      <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-perpusnas-blue via-perpusnas-blue to-sky-700 shadow-sm dark:from-slate-800 dark:via-sky-950 dark:to-sky-900">
        {seri.gambar_url ? (
          <img
            src={seri.gambar_url}
            alt={seri.teks_alternatif ?? `Sampul seri ${seri.nama}`}
            width={480}
            height={270}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <>
            <Layers3
              size={130}
              aria-hidden="true"
              className="absolute -bottom-6 -right-6 text-white/10 transition-transform duration-300 group-hover:scale-110"
            />
            <div className="relative z-10 px-6 text-center">
              <p
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                className="line-clamp-2 text-lg font-bold tracking-tight text-white drop-shadow-sm"
              >
                {seri.nama}
              </p>
            </div>
          </>
        )}
        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-perpusnas-blue shadow-sm backdrop-blur-sm">
          {labelKategori(seri.kategori)}
        </span>
      </div>

      {/* Konten teks langsung di atas latar halaman (tanpa kotak putih) */}
      <div className="flex flex-1 flex-col px-1 pt-4">
        <h3
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          className="line-clamp-2 text-base font-bold leading-snug text-perpusnas-gray-900 transition-colors group-hover:text-perpusnas-blue dark:text-slate-100 dark:group-hover:text-sky-300"
        >
          {seri.nama}
        </h3>
        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-perpusnas-gray-600 dark:text-slate-400">
          {seri.deskripsi}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex items-center justify-between border-t border-slate-200/80 pt-3 text-xs font-semibold text-perpusnas-blue dark:border-slate-800 dark:text-sky-300">
            <span className="inline-flex items-center gap-1.5">
              <PlayCircle size={15} aria-hidden="true" />
              {seri.jenis === 'keranjang'
                ? 'Rekaman lepasan'
                : jumlahEpisode === undefined
                  ? 'Lihat episode'
                  : `${jumlahEpisode} episode`}
            </span>
            <ArrowRight
              size={14}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </div>
        </div>
      </div>
    </Link>
  )
}