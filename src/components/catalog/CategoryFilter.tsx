import { labelKategori } from '../../utils/formatters'

const kategori = [
  'semua_kategori',
  'layanan_perpustakaan',
  'naskah_nusantara',
  'literasi_keluarga',
  'sejarah_kebudayaan',
]

type Props = {
  aktif: string
  onChange: (nilai: string) => void
}

export default function CategoryFilter({ aktif, onChange }: Props) {
  return (
    <div className="overflow-x-auto border-b border-slate-200 dark:border-slate-800">
      <div
        className="flex min-w-max gap-6"
        role="group"
        aria-label="Saring seri berdasarkan topik"
      >
        {kategori.map((kunci) => {
          const dipilih = kunci === aktif
          return (
            <button
              key={kunci}
              type="button"
              onClick={() => onChange(kunci)}
              aria-pressed={dipilih}
              className={`relative shrink-0 pb-3 text-sm font-semibold transition-colors ${
                dipilih
                  ? 'text-perpusnas-blue dark:text-slate-100'
                  : 'text-perpusnas-gray-600 hover:text-perpusnas-blue dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {labelKategori(kunci)}
              {dipilih && (
                <span
                  className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-perpusnas-blue dark:bg-slate-100"
                  aria-hidden="true"
                />
              )}
            </button>
          )
        })}
      </div>
    </div>
  )
}