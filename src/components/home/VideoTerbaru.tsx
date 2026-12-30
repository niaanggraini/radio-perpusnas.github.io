import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Clock3, ImageOff, Play } from 'lucide-react'
import {
  ambilEpisodeTerbaru,
  ambilSemuaSeri,
  type EpisodeKatalog,
  type SeriKatalog,
} from '../../services/catalog'
import { formatDurasi, formatTanggal, posterYouTube } from '../../utils/formatters'
import EpisodeCard from '../catalog/EpisodeCard'
import { Kosong, Pemuatan } from '../common/StateBox'

function VideoRingkasItem({
  episode,
  seriSlug,
  seriNama,
}: {
  episode: EpisodeKatalog
  seriSlug: string
  seriNama?: string
}) {
  const [posterGagal, setPosterGagal] = useState(false)
  const [webpGagal, setWebpGagal] = useState(false)

  return (
    <Link
      to={`/program/${seriSlug}/${episode.slug}`}
      className="group flex flex-1 items-center gap-4 overflow-hidden rounded-2xl border border-slate-200/70 bg-white p-3 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-perpusnas-blue/30 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-400/40"
    >
      {/* Thumbnail kecil (Kiri) */}
      <div className="relative aspect-video w-32 shrink-0 overflow-hidden rounded-xl bg-perpusnas-blue-light dark:bg-slate-800 sm:w-36">
        {posterGagal ? (
          <div className="flex h-full w-full items-center justify-center text-perpusnas-gray-600 dark:text-slate-400">
            <ImageOff size={18} aria-hidden="true" />
          </div>
        ) : (
          <img
            src={posterYouTube(episode.video_id, !webpGagal)}
            alt={`Poster episode ${episode.judul}`}
            width={240}
            height={135}
            loading="lazy"
            decoding="async"
            onError={() => (webpGagal ? setPosterGagal(true) : setWebpGagal(true))}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        )}

        {!posterGagal && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors duration-300 group-hover:bg-black/25">
            <span className="flex h-8 w-8 scale-90 items-center justify-center rounded-full bg-white/95 text-perpusnas-blue opacity-0 shadow transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
              <Play size={14} className="ml-0.5 fill-current" aria-hidden="true" />
            </span>
          </div>
        )}
      </div>

      {/* Info ringkas (Kanan) */}
      <div className="flex min-w-0 flex-1 flex-col justify-center">
        {seriNama && (
          <span className="inline-flex w-fit items-center rounded-full bg-perpusnas-blue/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-perpusnas-blue dark:bg-sky-400/15 dark:text-sky-300">
            {seriNama}
          </span>
        )}
        <h3 className="mt-1.5 line-clamp-2 text-xs font-bold leading-snug text-perpusnas-gray-900 transition-colors group-hover:text-perpusnas-blue dark:text-slate-100 dark:group-hover:text-sky-300 sm:text-sm">
          {episode.judul}
        </h3>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-perpusnas-gray-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1">
            <CalendarDays size={12} aria-hidden="true" />
            {formatTanggal(episode.tanggal_tayang)}
          </span>
          {episode.durasi_detik > 0 && (
            <span className="inline-flex items-center gap-1">
              <Clock3 size={12} aria-hidden="true" />
              {formatDurasi(episode.durasi_detik)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}

export default function VideoTerbaru() {
  const [episode, setEpisode] = useState<EpisodeKatalog[]>([])
  const [seri, setSeri] = useState<SeriKatalog[]>([])
  const [memuat, setMuat] = useState(true)

  useEffect(() => {
    let masihAktif = true
    void Promise.all([ambilEpisodeTerbaru(4), ambilSemuaSeri()]).then(([daftarEpisode, daftarSeri]) => {
      if (!masihAktif) return
      setEpisode(daftarEpisode)
      setSeri(daftarSeri)
      setMuat(false)
    })
    return () => {
      masihAktif = false
    }
  }, [])

  const petaSeri = new Map(seri.map((item) => [item.id, item]))
  const [utama, ...lainnya] = episode

  return (
    <section aria-labelledby="judul-video-terbaru">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="judul-video-terbaru"
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="text-xl font-bold text-perpusnas-blue dark:text-slate-100 sm:text-2xl"
          >
            Video Terbaru
          </h2>
          <p className="mt-1 text-sm text-perpusnas-gray-600 dark:text-slate-400">
            Rekaman siaran dan siniar yang baru tayang.
          </p>
        </div>
        <Link
          to="/video-terbaru"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-perpusnas-blue/10 px-4 py-2 text-xs font-semibold text-perpusnas-blue transition-colors hover:bg-perpusnas-blue hover:text-white dark:bg-sky-400/15 dark:text-sky-300 dark:hover:bg-sky-400 dark:hover:text-slate-950"
        >
          Jelajahi semua
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-5">
        {memuat ? (
          <Pemuatan pesan="Memuat video terbaru..." />
        ) : episode.length === 0 ? (
          <Kosong
            judul="Belum ada video tayang"
            pesan="Rekaman akan muncul setelah petugas menerbitkannya."
          />
        ) : (
          <div className="grid gap-5 lg:grid-cols-12">
            {/* Featured Video (Kiri) */}
            {utama && (
              <div className={lainnya.length > 0 ? 'lg:col-span-7' : 'lg:col-span-12'}>
                <EpisodeCard
                  episode={utama}
                  seriSlug={petaSeri.get(utama.seri_id)?.slug ?? 'lainnya'}
                  seriNama={petaSeri.get(utama.seri_id)?.nama}
                />
              </div>
            )}

            {/* 3 Video Lainnya (Kanan) */}
            {lainnya.length > 0 && (
              <div className="flex flex-col gap-3.5 lg:col-span-5">
                {lainnya.map((item) => {
                  const induk = petaSeri.get(item.seri_id)
                  return (
                    <VideoRingkasItem
                      key={item.id}
                      episode={item}
                      seriSlug={induk?.slug ?? 'lainnya'}
                      seriNama={induk?.nama}
                    />
                  )
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}