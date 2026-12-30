import { useState } from 'react'
import {
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'

const ALAMAT_STUDIO =
  'Gedung Fasilitas Layanan Perpustakaan Nasional RI, Jl. Medan Merdeka Selatan No. 11, Jakarta Pusat 10110'
const EMAIL_WBS = 'wbsradio@perpusnas.go.id'
const TELEPON_WBS = '(021) 3870070'
const WA_NUMBER = '628111977777'

export default function ContactPage() {
  const [disalin, setDisalin] = useState<'email' | 'telepon' | 'alamat' | null>(null)
  const [nama, setNama] = useState('')
  const [topik, setTopik] = useState('Saran & Masukan Siaran')
  const [pesan, setPesan] = useState('')

  function salinTeks(teks: string, jenis: 'email' | 'telepon' | 'alamat') {
    void navigator.clipboard.writeText(teks)
    setDisalin(jenis)
    setTimeout(() => setDisalin(null), 2000)
  }

  function kirimKeWhatsApp(e: React.FormEvent) {
    e.preventDefault()
    const formatPesan = [
      `Halo Studio WBS Perpusnas!`,
      ``,
      `Nama: ${nama.trim() || '-'}`,
      `Topik: ${topik}`,
      `Pesan: ${pesan.trim()}`,
    ].join('\n')

    const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(formatPesan)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header Dark Navy + Status Siaran */}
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
              Kontak &amp; Studio WBS
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-white/80 sm:text-base">
              Sampaikan saran, kritik, permintaan lagu, atau koordinasi program siaran langsung ke tim Widya Bahana
              Swara.
            </p>
          </div>

          <a
            href={`https://wa.me/${WA_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-perpusnas-gold px-5 py-3 text-sm font-bold text-perpusnas-blue-dark shadow-sm transition hover:brightness-105"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Chat Langsung
          </a>
        </div>
      </div>

      {/* Grid Utama: Peta & Saluran Kontak (Kiri) + Form Pesan Cepat ke WA (Kanan) */}
      <div className="mt-8 grid gap-6 lg:grid-cols-12">
        {/* Kolom Kiri (7/12) */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* Kartu Peta Interaktif + Alamat */}
          <article className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="relative h-64 w-full bg-slate-100 dark:bg-slate-800 sm:h-72">
              <iframe
                title="Peta Lokasi Perpustakaan Nasional RI"
                src="https://maps.google.com/maps?q=Perpustakaan%20Nasional%20RI,%20Jl.%20Medan%20Merdeka%20Selatan%20No.%2011,%20Jakarta%20Pusat&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="h-full w-full border-0 dark:brightness-90 dark:contrast-125 dark:invert-[0.88] dark:hue-rotate-180"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-perpusnas-blue/5 text-perpusnas-blue dark:bg-slate-800 dark:text-sky-300">
                  <MapPin size={20} aria-hidden="true" />
                </span>
                <div>
                  <h2
                    style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
                    className="text-sm font-bold text-perpusnas-gray-900 dark:text-slate-100 sm:text-base"
                  >
                    Alamat Studio WBS
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-perpusnas-gray-600 dark:text-slate-400 sm:text-sm">
                    {ALAMAT_STUDIO}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-end">
                <button
                  type="button"
                  onClick={() => salinTeks(ALAMAT_STUDIO, 'alamat')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-perpusnas-gray-600 transition hover:bg-slate-50 hover:text-perpusnas-blue dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white"
                >
                  {disalin === 'alamat' ? (
                    <>
                      <Check size={14} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span className="text-emerald-600 dark:text-emerald-400">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy size={14} aria-hidden="true" />
                      Salin Alamat
                    </>
                  )}
                </button>
                <a
                  href="https://maps.google.com/?q=Perpustakaan+Nasional+RI,+Jl.+Medan+Merdeka+Selatan+No.+11,+Jakarta+Pusat"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-perpusnas-blue hover:underline dark:text-sky-300"
                >
                  Buka Google Maps
                  <ArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>

          {/* Kartu Saluran Kontak Cepat */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm transition hover:border-perpusnas-blue/30 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
              <a href={`mailto:${EMAIL_WBS}`} className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-perpusnas-blue/5 text-perpusnas-blue dark:bg-slate-800 dark:text-sky-300">
                  <Mail size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-perpusnas-gray-600 dark:text-slate-400">
                    Email Resmi
                  </p>
                  <p className="truncate text-sm font-semibold text-perpusnas-gray-900 dark:text-slate-100">
                    {EMAIL_WBS}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => salinTeks(EMAIL_WBS, 'email')}
                title="Salin email"
                className="shrink-0 rounded-lg p-2 text-perpusnas-gray-600 transition hover:bg-slate-100 hover:text-perpusnas-blue dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-sky-300"
              >
                {disalin === 'email' ? (
                  <Check size={16} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm transition hover:border-perpusnas-blue/30 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700">
              <a href="tel:+62213870070" className="flex min-w-0 items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-perpusnas-blue/5 text-perpusnas-blue dark:bg-slate-800 dark:text-sky-300">
                  <Phone size={18} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-perpusnas-gray-600 dark:text-slate-400">
                    Telepon Studio
                  </p>
                  <p className="truncate text-sm font-semibold text-perpusnas-gray-900 dark:text-slate-100">
                    {TELEPON_WBS}
                  </p>
                </div>
              </a>
              <button
                type="button"
                onClick={() => salinTeks(TELEPON_WBS, 'telepon')}
                title="Salin nomor telepon"
                className="shrink-0 rounded-lg p-2 text-perpusnas-gray-600 transition hover:bg-slate-100 hover:text-perpusnas-blue dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-sky-300"
              >
                {disalin === 'telepon' ? (
                  <Check size={16} className="text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                ) : (
                  <Copy size={16} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Kolom Kanan (5/12): Form Kirim Pesan Langsung ke WhatsApp */}
        <article className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
          <div>
            <h2
              style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
              className="text-lg font-bold text-perpusnas-gray-900 dark:text-slate-100"
            >
              Kirim Pesan Cepat
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-perpusnas-gray-600 dark:text-slate-400 sm:text-sm">
              Isi formulir singkat di bawah ini, lalu pesanmu akan otomatis terbuka di WhatsApp Studio WBS.
            </p>

            <form onSubmit={kirimKeWhatsApp} className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="kontak-nama"
                  className="block text-xs font-semibold text-perpusnas-gray-900 dark:text-slate-200"
                >
                  Nama Lengkap
                </label>
                <input
                  id="kontak-nama"
                  type="text"
                  required
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Nia Anggraini"
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-perpusnas-gray-900 outline-none transition focus:border-perpusnas-blue focus:bg-white focus:ring-2 focus:ring-perpusnas-blue/10 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-950 dark:focus:ring-sky-400/20"
                />
              </div>

              <div>
                <label
                  htmlFor="kontak-topik"
                  className="block text-xs font-semibold text-perpusnas-gray-900 dark:text-slate-200"
                >
                  Topik Pesan
                </label>
                <select
                  id="kontak-topik"
                  value={topik}
                  onChange={(e) => setTopik(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-perpusnas-gray-900 outline-none transition focus:border-perpusnas-blue focus:bg-white focus:ring-2 focus:ring-perpusnas-blue/10 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100 dark:focus:border-sky-400 dark:focus:bg-slate-950 dark:focus:ring-sky-400/20"
                >
                  <option value="Saran & Masukan Siaran">Saran &amp; Masukan Siaran</option>
                  <option value="Koordinasi & Kolaborasi Program">Koordinasi &amp; Kolaborasi Program</option>
                  <option value="Pertanyaan Layanan Perpusnas">Pertanyaan Layanan Perpusnas</option>
                  <option value="Lainnya">Lainnya</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="kontak-pesan"
                  className="block text-xs font-semibold text-perpusnas-gray-900 dark:text-slate-200"
                >
                  Pesan
                </label>
                <textarea
                  id="kontak-pesan"
                  rows={4}
                  required
                  value={pesan}
                  onChange={(e) => setPesan(e.target.value)}
                  placeholder="Tulis pesan, saran, atau pertanyaanmu di sini..."
                  className="mt-1.5 w-full resize-none rounded-xl border border-slate-200 bg-slate-50/50 px-3.5 py-2.5 text-sm text-perpusnas-gray-900 outline-none transition focus:border-perpusnas-blue focus:bg-white focus:ring-2 focus:ring-perpusnas-blue/10 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-950 dark:focus:ring-sky-400/20"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-perpusnas-blue px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-perpusnas-blue-dark dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
              >
                <Send size={16} aria-hidden="true" />
                Lanjutkan ke WhatsApp
              </button>
            </form>
          </div>

          <div className="mt-6 flex items-center gap-2.5 rounded-xl bg-slate-50 px-4 py-3 text-xs text-perpusnas-gray-600 dark:border dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300">
            <Clock size={15} className="shrink-0 text-perpusnas-blue dark:text-sky-300" aria-hidden="true" />
            <span>Siaran radio mengudara 24 jam setiap hari.</span>
          </div>
        </article>
      </div>
    </div>
  )
}