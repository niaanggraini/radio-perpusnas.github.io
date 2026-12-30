import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CalendarDays, Clock3, ImageOff, Play } from 'lucide-react'
import type { EpisodeKatalog } from '../../services/catalog'
import { formatDurasi, formatTanggal, posterYouTube } from '../../utils/formatters'

type Props = {
  episode: EpisodeKatalog
  seriSlug: string
  seriNama?: string
}

export default function EpisodeCard({ episode, seriSlug, seriNama }: Props) {
  const [posterGagal, setPosterGagal] = useState(false)
  const [webpGagal, setWebpGagal] = useState(false)

  return (
    <Link
      to={`/program/${seriSlug}/${episode.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-perpusnas-blue/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-400/40"
    >
      <div className="relative aspect-video overflow-hidden bg-perpusnas-blue-light dark:bg-slate-800">
        {posterGagal ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-perpusnas-gray-600 dark:text-slate-400">
            <ImageOff size={26} aria-hidden="true" />
            <span className="text-xs">Poster tidak tersedia</span>
          </div>
        ) : (
          <img
            src={posterYouTube(episode.video_id, !webpGagal)}
            alt={`Poster episode ${episode.judul}`}
            width={480}
            height={270}
            loading="lazy"
            decoding="async"
            onError={() => (webpGagal ? setPosterGagal(true) : setWebpGagal(true))}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}

        {/* Overlay Play saat hover */}
        {!posterGagal && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25">
            <span className="flex h-11 w-11 scale-90 items-center justify-center rounded-full bg-white/95 text-perpusnas-blue opacity-0 shadow-md transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
              <Play size={18} className="ml-0.5 fill-current" aria-hidden="true" />
            </span>
          </div>
        )}

        {episode.nomor_episode !== null && (
          <span className="absolute left-3 top-3 rounded-full bg-perpusnas-blue/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm backdrop-blur-sm">
            Episode {episode.nomor_episode}
          </span>
        )}

        {episode.durasi_detik > 0 && (
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md bg-black/75 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur-sm">
            <Clock3 size={11} aria-hidden="true" />
            {formatDurasi(episode.durasi_detik)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        {seriNama && (
          <span className="inline-flex w-fit items-center rounded-full bg-perpusnas-blue/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-perpusnas-blue dark:bg-sky-400/15 dark:text-sky-300">
            {seriNama}
          </span>
        )}

        <h3 className="mt-2.5 line-clamp-2 text-sm font-bold leading-snug text-perpusnas-gray-900 transition-colors group-hover:text-perpusnas-blue dark:text-slate-100 dark:group-hover:text-sky-300">
          {episode.judul}
        </h3>

        <div className="mt-auto flex items-center gap-1.5 pt-3 text-xs text-perpusnas-gray-600 dark:text-slate-400">
          <CalendarDays size={13} aria-hidden="true" />
          <span>{formatTanggal(episode.tanggal_tayang)}</span>
        </div>
      </div>
    </Link>
  )
}