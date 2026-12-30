import { Loader2, Pause, Play } from 'lucide-react'
import { useAudio } from '../../context/AudioContext'
import { useOnAirProgram } from '../../hooks/useOnAirProgram'

export default function HeroOnAir() {
  const { isPlaying, isBuffering, toggle } = useAudio()
  const { program, berikutnya, jam } = useOnAirProgram()

  return (
    <section
      className="overflow-hidden rounded-2xl bg-[#eef4fc] text-[#0B3B60] transition-colors dark:border dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
      aria-label="Siaran radio langsung"
    >
      <div className="grid gap-10 px-6 py-12 sm:px-12 lg:grid-cols-[1.45fr_1fr] lg:items-center lg:px-16 lg:py-16">
        {/* Bagian Kiri: Teks & Tombol */}
        <div>
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B3B60] dark:text-sky-300">
            <span
              className="h-1.5 w-1.5 rounded-full bg-[#0B3B60] dark:bg-sky-400"
              aria-hidden="true"
            />
            Live On-Air
          </span>

          <h1
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="mt-4 text-4xl font-extrabold leading-[1.04] tracking-tight text-[#0B3B60] dark:text-slate-100 sm:text-5xl lg:text-[60px]"
          >
            Radio &amp; Siniar
            <br />
            WBS Perpusnas
          </h1>

          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#0B3B60]/85 dark:text-slate-300">
            Dengarkan siaran literasi Widya Bahana Swara langsung dari studio Perpustakaan Nasional RI,
            lalu jelajahi rekaman program favorit Anda kapan saja.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              disabled={isBuffering}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#0B3B60] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#082d4a] disabled:cursor-wait disabled:opacity-70 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              {isBuffering ? (
                <Loader2 size={16} aria-hidden="true" className="animate-spin" />
              ) : isPlaying ? (
                <Pause size={16} aria-hidden="true" className="fill-current" />
              ) : (
                <Play size={16} aria-hidden="true" className="fill-current" />
              )}
              {isBuffering ? 'Menghubungkan...' : isPlaying ? 'Jeda siaran' : 'Dengarkan siaran'}
            </button>
          </div>

          <p className="mt-3 text-sm font-medium text-[#0B3B60]/75 dark:text-slate-400">
            {program ? `Sedang mengudara: ${program.nama_program}` : 'Siaran langsung dari studio WBS'}
          </p>
        </div>

        {/* Bagian Kanan: Kartu Jadwal */}
        <div className="mx-auto w-full max-w-[380px] rounded-[28px] bg-white p-8 shadow-[0_14px_36px_rgba(11,59,96,0.08)] dark:border dark:border-slate-800 dark:bg-slate-950/80 dark:shadow-none sm:p-9">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B3B60]/60 dark:text-slate-400">
              Jadwal siaran
            </p>
            <div className="mt-2 flex items-baseline gap-2.5">
              <p
                style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                className="text-5xl font-extrabold leading-none tracking-tight tabular-nums text-[#0B3B60] dark:text-slate-100 sm:text-[64px]"
              >
                {jam.slice(0, 5)}
              </p>
              <span className="text-sm font-bold text-[#0B3B60] dark:text-sky-300">WIB</span>
            </div>
          </div>

          <div className="mt-6 border-t border-slate-200 pt-5 dark:border-slate-800">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-[#0B3B60]/60 dark:text-slate-400">
              Program saat ini
            </p>
            <p className="mt-1 text-lg font-bold text-[#0B3B60] dark:text-slate-100">
              {program?.nama_program ?? 'Siaran umum'}
            </p>

            <p className="mt-4 text-[11px] font-semibold uppercase tracking-wider text-[#0B3B60]/60 dark:text-slate-400">
              Berikutnya
            </p>
            <p className="mt-1 text-base font-medium text-[#0B3B60]/80 dark:text-slate-300">
              {berikutnya?.nama_program ?? 'Jadwal menyusul'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}