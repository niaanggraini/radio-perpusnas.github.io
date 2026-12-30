import { useEffect, useState } from 'react'
import { MessageCircle } from 'lucide-react'
import { Kosong, Pemuatan } from '../components/common/StateBox'
import { useOnAirProgram } from '../hooks/useOnAirProgram'
import { supabase } from '../services/supabase'
import type { JadwalTetap } from '../types/database.types'
import { dalamRentang, waktuWibSekarang } from '../utils/timeUtils'

type JenisHari = JadwalTetap['hari']

const tabs: { label: string; jenis: JenisHari }[] = [
  { label: 'Senin', jenis: 'hari_kerja' },
  { label: 'Selasa', jenis: 'hari_kerja' },
  { label: 'Rabu', jenis: 'hari_kerja' },
  { label: 'Kamis', jenis: 'hari_kerja' },
  { label: 'Jumat', jenis: 'hari_kerja' },
  { label: 'Sabtu', jenis: 'sabtu' },
  { label: 'Minggu', jenis: 'minggu' },
]

type JadwalRingkas = Pick<
  JadwalTetap,
  'id' | 'jam_mulai' | 'jam_selesai' | 'nama_program' | 'interaktif' | 'deskripsi' | 'hari'
>

export default function SchedulePage() {
  const { jam } = useOnAirProgram()
  const indeksHariIni = (() => {
    const day = waktuWibSekarang().getDay() // 0 = Minggu, 1 = Senin, ..., 6 = Sabtu
    return day === 0 ? 6 : day - 1 // Urutan tabs: 0 = Senin, ..., 6 = Minggu
  })()

  const [tabAktif, setTabAktif] = useState(indeksHariIni)
  const [jadwal, setJadwal] = useState<JadwalRingkas[]>([])
  const [memuat, setMuat] = useState(true)

  useEffect(() => {
    if (!supabase) {
      setMuat(false)
      return
    }
    let masihAktif = true
    void supabase
      .from('jadwal_tetap')
      .select('id, jam_mulai, jam_selesai, nama_program, interaktif, deskripsi, hari')
      .eq('status', 'terbit')
      .in('hari', ['hari_kerja', 'sabtu', 'minggu'])
      .order('jam_mulai', { ascending: true })
      .then(({ data, error }) => {
        if (!masihAktif) return
        if (error) console.error(`[WBS] Gagal memuat jadwal: ${error.message}`)
        else setJadwal((data ?? []) as JadwalRingkas[])
        setMuat(false)
      })
    return () => {
      masihAktif = false
    }
  }, [])

  const tab = tabs[tabAktif]
  const daftar = jadwal.filter((item) => item.hari === tab.jenis)
  const jamSekarang = jam
  const hariIniSesuai = tabAktif === indeksHariIni
  const programAktif = hariIniSesuai
    ? daftar.find((item) => dalamRentang(jamSekarang, item.jam_mulai, item.jam_selesai))
    : undefined

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Dark Navy + Glassmorphism Live Clock */}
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
              Jadwal Siaran Radio
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              Siaran radio WBS berjalan 24 jam setiap hari. Pilih hari untuk melihat blok acara, dengan penanda siaran
              yang sedang mengudara sesuai waktu WIB.
            </p>
          </div>

          <div className="flex shrink-0 flex-col items-start justify-center rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-md dark:border-slate-700/70 dark:bg-slate-950/50 sm:items-center sm:px-6">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-perpusnas-gold">
              <span className="h-2 w-2 animate-pulse rounded-full bg-perpusnas-gold" aria-hidden="true" />
              Waktu Sekarang
            </span>
            <strong
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              className="mt-1 text-2xl font-extrabold tabular-nums tracking-tight text-white sm:text-3xl"
            >
              {jam.slice(0, 5)} <span className="text-sm font-semibold text-white/75">WIB</span>
            </strong>
          </div>
        </div>
      </div>

      {/* Segmented Tab Bar (Inline-flex agar pas lebarnya) */}
      <div className="mt-6 flex overflow-x-auto pb-1">
        <div
          className="inline-flex gap-1 rounded-2xl bg-slate-100 p-1.5 dark:border dark:border-slate-800 dark:bg-slate-900"
          role="tablist"
          aria-label="Pilih hari siaran"
        >
          {tabs.map((item, indeks) => {
            const dipilih = indeks === tabAktif
            return (
              <button
                key={item.label}
                type="button"
                role="tab"
                aria-selected={dipilih}
                onClick={() => setTabAktif(indeks)}
                className={`shrink-0 rounded-xl px-4 py-2 text-sm font-semibold transition-all duration-200 ${
                  dipilih
                    ? 'bg-perpusnas-blue text-white shadow-sm dark:bg-slate-100 dark:text-slate-950'
                    : 'text-perpusnas-gray-600 hover:bg-white/80 hover:text-perpusnas-blue dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-sky-300'
                }`}
              >
                {item.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Spotlight Program yang Sedang Mengudara */}
      {!memuat && programAktif && (
        <div className="mt-5 rounded-2xl border border-perpusnas-gold/50 bg-gradient-to-r from-perpusnas-gold-light via-amber-50/70 to-white p-5 shadow-sm dark:border-amber-400/40 dark:from-amber-950/35 dark:via-slate-900 dark:to-slate-900 sm:px-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-perpusnas-gold px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide text-perpusnas-blue-dark">
              <span
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-perpusnas-blue-dark"
                aria-hidden="true"
              />
              Sedang Mengudara
            </span>
            <span className="text-xs font-semibold tabular-nums text-perpusnas-blue-dark/80 dark:text-amber-200/90">
              {programAktif.jam_mulai.slice(0, 5)} – {programAktif.jam_selesai.slice(0, 5)} WIB
            </span>
          </div>
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="mt-2 text-lg font-bold text-perpusnas-blue-dark dark:text-slate-100 sm:text-xl"
          >
            {programAktif.nama_program}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-perpusnas-gray-600 dark:text-slate-300 sm:text-sm">
            {programAktif.deskripsi ?? (programAktif.interaktif ? 'Sesi interaktif' : 'Siaran reguler')}
          </p>
        </div>
      )}

      {/* Daftar Jadwal Lengkap (Timeline) */}
      <div className="mt-6">
        {memuat ? (
          <Pemuatan pesan="Memuat jadwal siaran..." />
        ) : daftar.length === 0 ? (
          <Kosong
            judul="Jadwal belum tersedia"
            pesan="Jadwal siaran akan muncul setelah petugas menerbitkannya."
          />
        ) : (
          <div className="rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
            <ul className="space-y-0">
              {daftar.map((item, idx) => {
                const aktif = hariIniSesuai && dalamRentang(jamSekarang, item.jam_mulai, item.jam_selesai)
                const terakhir = idx === daftar.length - 1
                return (
                  <li
                    key={item.id}
                    aria-current={aktif ? 'true' : undefined}
                    className={`relative flex flex-col gap-3 rounded-xl px-3 py-4 transition-colors sm:flex-row sm:items-start sm:gap-5 sm:px-4 ${
                      aktif
                        ? 'bg-perpusnas-gold-light/60 dark:bg-amber-950/25'
                        : 'hover:bg-slate-50/80 dark:hover:bg-slate-800/50'
                    }`}
                  >
                    {/* Pill Jam (Kiri) */}
                    <div className="flex shrink-0 items-center sm:w-32 sm:pt-0.5">
                      <span
                        className={`inline-flex items-center rounded-lg px-2.5 py-1 text-xs font-bold tabular-nums sm:text-sm ${
                          aktif
                            ? 'bg-perpusnas-gold/30 text-perpusnas-blue-dark dark:bg-amber-400/20 dark:text-amber-300'
                            : 'bg-perpusnas-blue/5 text-perpusnas-blue dark:bg-slate-800 dark:text-sky-300'
                        }`}
                      >
                        {item.jam_mulai.slice(0, 5)} – {item.jam_selesai.slice(0, 5)}
                      </span>
                    </div>

                    {/* Garis & Titik Timeline (Tengah - Desktop) */}
                    <div className="relative hidden shrink-0 self-stretch sm:flex sm:w-4 sm:flex-col sm:items-center">
                      <span
                        className={`z-10 mt-2 h-2.5 w-2.5 rounded-full ring-4 ${
                          aktif
                            ? 'bg-perpusnas-gold ring-perpusnas-gold/30'
                            : 'bg-slate-300 ring-white dark:bg-slate-600 dark:ring-slate-900'
                        }`}
                        aria-hidden="true"
                      />
                      {!terakhir && (
                        <span
                          className="mt-1 w-px flex-1 bg-slate-200 dark:bg-slate-800"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    {/* Detail Program (Kanan) */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-perpusnas-gray-900 dark:text-slate-100 sm:text-base">
                          {item.nama_program}
                        </h3>
                        <div className="flex flex-wrap items-center gap-1.5">
                          {aktif ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-perpusnas-gold px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-perpusnas-blue-dark shadow-sm">
                              <span
                                className="h-1.5 w-1.5 animate-pulse rounded-full bg-perpusnas-blue-dark"
                                aria-hidden="true"
                              />
                              On-Air
                            </span>
                          ) : item.interaktif ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-perpusnas-blue/10 px-2.5 py-0.5 text-[10px] font-bold text-perpusnas-blue dark:bg-sky-400/15 dark:text-sky-300">
                              <MessageCircle size={11} aria-hidden="true" />
                              Tanya Jawab
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-perpusnas-gray-600 dark:bg-slate-800 dark:text-slate-400">
                              Reguler
                            </span>
                          )}
                        </div>
                      </div>

                      <p className="mt-1 text-xs leading-relaxed text-perpusnas-gray-600 dark:text-slate-400 sm:text-sm">
                        {item.deskripsi ?? (item.interaktif ? 'Sesi interaktif' : 'Siaran reguler')}
                      </p>
                    </div>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}