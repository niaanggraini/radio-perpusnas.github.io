import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  Landmark,
  Mic2,
  ScrollText,
} from 'lucide-react'
import HalamanStatisView from '../components/common/HalamanStatisView'
import OnAirPersonalities from '../components/home/OnAirPersonalities'

const fokusUtama = [
  {
    id: 'literasi',
    ikon: BookOpen,
    judul: 'Literasi',
    deskripsi: 'Menyuarakan kekayaan literasi dan informasi bagi pemustaka di seluruh Indonesia.',
    detail:
      'Melalui bincang santai, bedah buku, dan dialog interaktif, WBS menghadirkan wawasan literasi yang relevan bagi pelajar, mahasiswa, keluarga, dan masyarakat umum.',
    tautan: '/program?kategori=literasi_keluarga',
    labelTautan: 'Lihat Program Literasi',
  },
  {
    id: 'naskah',
    ikon: ScrollText,
    judul: 'Naskah Nusantara',
    deskripsi: 'Kajian dan sosialisasi naskah kuno Nusantara yang dikelola Perpustakaan Nasional RI.',
    detail:
      'Mengulas kekayaan manuskrip dan khazanah kuno Nusantara secara ringan dan mudah dipahami agar warisan intelektual bangsa tetap dikenal generasi sekarang.',
    tautan: '/program?kategori=naskah_nusantara',
    labelTautan: 'Jelajahi Arsip Naskah',
  },
  {
    id: 'sejarah',
    ikon: Landmark,
    judul: 'Sejarah & Budaya',
    deskripsi: 'Mengangkat jejak sejarah bangsa serta kekayaan kebudayaan Indonesia.',
    detail:
      'Menyajikan cerita sejarah lokal maupun nasional, tradisi daerah, dan dinamika kebudayaan yang memperkaya perspektif pendengar di seluruh Nusantara.',
    tautan: '/program?kategori=sejarah_kebudayaan',
    labelTautan: 'Telusuri Topik Budaya',
  },
  {
    id: 'pustakawan',
    ikon: Mic2,
    judul: 'Profesi Pustakawan',
    deskripsi: 'Mendukung pengembangan kompetensi dan wawasan pustakawan di Indonesia.',
    detail:
      'Berbagi praktik baik layanan perpustakaan, inovasi digital, serta isu strategis dunia kepustakawanan langsung bersama narasumber dan pustakawan ahli.',
    tautan: '/program?kategori=layanan_perpustakaan',
    labelTautan: 'Lihat Layanan & Pustakawan',
  },
]

const daftarFaq = [
  {
    tanya: 'Bagaimana cara mendengarkan siaran langsung WBS Perpusnas?',
    jawab:
      'Kamu bisa langsung menekan tombol putar (ikon play) pada pemutar audio di bagian bawah layar dari halaman mana saja tanpa harus pindah tab.',
  },
  {
    tanya: 'Apakah siaran radio WBS mengudara setiap hari?',
    jawab:
      'Ya, siaran radio WBS Perpusnas berjalan 24 jam setiap hari dengan blok program reguler maupun sesi interaktif sesuai jadwal yang berlaku.',
  },
  {
    tanya: 'Di mana saya bisa mendengarkan ulang episode atau siniar yang terlewat?',
    jawab:
      'Semua seri siaran dan episode pilihan tersedia di halaman Program. Kamu dapat memfilter berdasarkan kategori topik seperti Layanan Perpustakaan atau Literasi Keluarga.',
  },
  {
    tanya: 'Bagaimana cara mengajukan saran, kritik, atau kolaborasi program?',
    jawab:
      'Kunjungi halaman Kontak untuk mengirim pesan cepat langsung ke WhatsApp Studio WBS atau melalui email resmi wbsradio@perpusnas.go.id.',
  },
]

export default function AboutPage() {
  const [fokusAktif, setFokusAktif] = useState(fokusUtama[0].id)
  const [faqTerbuka, setFaqTerbuka] = useState<number | null>(0)

  const itemAktif = fokusUtama.find((item) => item.id === fokusAktif) ?? fokusUtama[0]

  return (
    <HalamanStatisView
      slug="tentang"
      judulFallback="Tentang WBS"
      isiFallback="Widya Bahana Swara (WBS) adalah layanan radio dan siniar Perpustakaan Nasional RI yang menyiarkan program literasi untuk pemustaka di seluruh Indonesia."
    >
      {/* Fokus Utama Siaran (Interaktif — Klik untuk Lihat Detail) */}
      <div className="mt-10">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              className="text-lg font-bold text-perpusnas-blue dark:text-slate-100 sm:text-xl"
            >
              Fokus Utama Siaran
            </h2>
            <p className="mt-1 text-xs text-perpusnas-gray-600 dark:text-slate-400 sm:text-sm">
              Pilih salah satu pilar di bawah ini untuk melihat penjelasan lengkapnya.
            </p>
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {fokusUtama.map((item) => {
            const Ikon = item.ikon
            const aktif = item.id === fokusAktif
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setFokusAktif(item.id)}
                aria-pressed={aktif}
                className={`rounded-2xl border p-5 text-left transition-all ${
                  aktif
                    ? 'border-perpusnas-blue bg-perpusnas-blue text-white shadow-md dark:border-sky-400/60 dark:bg-sky-950/40 dark:text-slate-100 dark:ring-1 dark:ring-sky-400/25'
                    : 'border-slate-200/70 bg-white text-perpusnas-gray-900 shadow-sm hover:border-perpusnas-blue/40 hover:bg-slate-50/70 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-slate-700 dark:hover:bg-slate-800/70'
                }`}
              >
                <span
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                    aktif
                      ? 'bg-white/15 text-perpusnas-gold dark:bg-sky-400/15 dark:text-sky-300'
                      : 'bg-perpusnas-blue/5 text-perpusnas-blue dark:bg-slate-800 dark:text-sky-300'
                  }`}
                >
                  <Ikon size={20} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-sm font-bold sm:text-base">{item.judul}</h3>
                <p
                  className={`mt-1.5 text-xs leading-relaxed sm:text-sm ${
                    aktif ? 'text-white/80 dark:text-slate-300' : 'text-perpusnas-gray-600 dark:text-slate-400'
                  }`}
                >
                  {item.deskripsi}
                </p>
              </button>
            )
          })}
        </div>

        {/* Panel Detail Dinamis sesuai Kartu yang Dipilih */}
        <div className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-perpusnas-blue/15 bg-slate-50/80 p-5 dark:border-slate-800 dark:bg-slate-900/70 sm:flex-row sm:items-center sm:p-6">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-wider text-perpusnas-blue dark:text-sky-300">
              Tentang Pilar {itemAktif.judul}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-perpusnas-gray-600 dark:text-slate-300 sm:text-base">
              {itemAktif.detail}
            </p>
          </div>
          <Link
            to={itemAktif.tautan}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-perpusnas-blue px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-perpusnas-blue-dark dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
          >
            {itemAktif.labelTautan}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* Wajah di Balik Siaran (Penyiar) */}
      <div className="mt-12">
        <OnAirPersonalities tampilkanFilter />
      </div>

      {/* Accordion FAQ Interaktif (Layout 2 Kolom Modern) */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-4">
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="text-lg font-bold text-perpusnas-blue dark:text-slate-100 sm:text-xl"
          >
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-perpusnas-gray-600 dark:text-slate-400 sm:text-sm">
            Beberapa informasi dasar seputar siaran langsung, arsip siniar, dan layanan Widya Bahana Swara.
          </p>
          <div className="mt-5 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs font-semibold text-perpusnas-gray-900 dark:text-slate-100">
              Masih punya pertanyaan lain?
            </p>
            <p className="mt-1 text-xs leading-relaxed text-perpusnas-gray-600 dark:text-slate-400">
              Tim studio kami siap membantu melalui WhatsApp maupun email resmi.
            </p>
            <Link
              to="/kontak"
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-perpusnas-blue hover:underline dark:text-sky-300"
            >
              Hubungi Studio WBS
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900 lg:col-span-8">
          {daftarFaq.map((faq, indeks) => {
            const terbuka = faqTerbuka === indeks
            const nomor = String(indeks + 1).padStart(2, '0')
            return (
              <div
                key={faq.tanya}
                className={`transition-colors ${
                  terbuka ? 'bg-slate-50/60 dark:bg-slate-800/40' : 'bg-white dark:bg-slate-900'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setFaqTerbuka(terbuka ? null : indeks)}
                  aria-expanded={terbuka}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50 dark:hover:bg-slate-800/60 sm:px-6"
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums transition-colors ${
                        terbuka
                          ? 'bg-perpusnas-blue text-white dark:bg-slate-100 dark:text-slate-950'
                          : 'bg-perpusnas-blue/5 text-perpusnas-blue dark:bg-slate-800 dark:text-sky-300'
                      }`}
                    >
                      {nomor}
                    </span>
                    <span className="text-sm font-bold text-perpusnas-gray-900 dark:text-slate-100 sm:text-base">
                      {faq.tanya}
                    </span>
                  </div>
                  <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`shrink-0 text-perpusnas-blue transition-transform duration-200 dark:text-slate-400 ${
                      terbuka ? 'rotate-180 dark:text-slate-100' : ''
                    }`}
                  />
                </button>
                {terbuka && (
                  <div className="pb-5 pl-[3.75rem] pr-6 pt-0 text-xs leading-relaxed text-perpusnas-gray-600 dark:text-slate-300 sm:pl-[4.125rem] sm:text-sm">
                    {faq.jawab}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* Banner Ajak Menjelajah */}
      <div className="mt-12 flex flex-col justify-between gap-6 rounded-2xl bg-gradient-to-br from-perpusnas-blue to-perpusnas-blue-dark p-6 text-white shadow-md dark:border dark:border-slate-800 dark:from-slate-900 dark:to-sky-950 sm:flex-row sm:items-center sm:p-8">
        <div className="max-w-xl">
          <h2
            style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
            className="text-lg font-bold sm:text-xl"
          >
            Siap Mendengarkan Siaran WBS?
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-white/80">
            Jelajahi berbagai seri siniar pilihan atau cek blok acara radio yang mengudara hari ini.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            to="/program"
            className="inline-flex items-center gap-2 rounded-xl bg-perpusnas-gold px-5 py-2.5 text-sm font-bold text-perpusnas-blue-dark transition hover:brightness-105"
          >
            Jelajahi Program
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link
            to="/jadwal"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/20"
          >
            <Calendar size={16} aria-hidden="true" />
            Lihat Jadwal
          </Link>
        </div>
      </div>
    </HalamanStatisView>
  )
}