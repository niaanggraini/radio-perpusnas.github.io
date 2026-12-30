import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { AlertCircle, LockKeyhole } from 'lucide-react'
import KolomSandi from '../../components/admin/KolomSandi'
import { useAuth } from '../../context/AuthContext'
import { useNotifikasiGalat } from '../../hooks/useNotifikasiGalat'

export default function AdminLoginPage() {
  const { masuk, penggunaAuth, profil, memuat, galatProfil, keluar } = useAuth()
  const [identifikator, setIdentifikator] = useState('')
  const [kataSandi, setKataSandi] = useState('')
  const [galat, setGalat] = useState('')
  const [memproses, setMemproses] = useState(false)
  useNotifikasiGalat(galat)
  useNotifikasiGalat(galatProfil ?? '')
  const navigate = useNavigate()

  if (!memuat && penggunaAuth && profil?.status_aktif) return <Navigate to="/admin" replace />

  async function kirim(e: FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()
    setGalat('')
    setMemproses(true)
    const pesanGalat = await masuk(identifikator, kataSandi)
    setMemproses(false)
    if (pesanGalat) {
      setGalat(pesanGalat)
      return
    }
    navigate('/admin', { replace: true })
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-perpusnas-gray-50 px-4 py-12 dark:bg-slate-950">
      <div className="w-full max-w-md rounded-2xl border border-perpusnas-blue/10 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-perpusnas-blue-light text-perpusnas-blue dark:bg-slate-800 dark:text-sky-300">
          <LockKeyhole size={22} aria-hidden="true" />
        </span>
        <h1
          style={{ fontFamily: "'Bricolage Grotesque', sans-serif" }}
          className="mt-5 text-2xl font-bold text-perpusnas-blue dark:text-slate-100"
        >
          Masuk Panel Pengelola
        </h1>
        <p className="mt-2 text-sm text-perpusnas-gray-600 dark:text-slate-400">
          Gunakan akun pengelola Radio dan Siniar WBS Perpusnas.
        </p>

        {!memuat && penggunaAuth && !profil?.status_aktif && (
          <div
            role="alert"
            className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
          >
            <p>{galatProfil ?? 'Akun ini belum terdaftar sebagai pengelola. Hubungi Superadmin.'}</p>
            <button
              type="button"
              onClick={() => void keluar()}
              className="mt-2 font-semibold underline"
            >
              Keluar dan coba akun lain
            </button>
          </div>
        )}

        <form onSubmit={(e) => void kirim(e)} className="mt-7 space-y-5">
          <div>
            <label
              htmlFor="admin-identifikator"
              className="block text-sm font-semibold text-perpusnas-gray-900 dark:text-slate-200"
            >
              Nama pengguna atau surel
            </label>
            <input
              id="admin-identifikator"
              type="text"
              required
              value={identifikator}
              onChange={(e) => setIdentifikator(e.target.value)}
              autoComplete="username"
              placeholder="misalnya: pustakawan.wbs"
              className="mt-2 w-full rounded-lg border border-perpusnas-blue/20 bg-white px-3 py-2.5 text-sm text-perpusnas-gray-900 outline-none focus:border-perpusnas-blue focus:ring-2 focus:ring-perpusnas-blue/20 dark:border-slate-700 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-950 dark:focus:ring-sky-400/20"
            />
            <p className="mt-1 text-xs text-perpusnas-gray-600 dark:text-slate-400">
              Nama pengguna dan alamat surel sama-sama diterima.
            </p>
          </div>
          <KolomSandi
            id="admin-sandi"
            nilai={kataSandi}
            onChange={setKataSandi}
            required
            autoComplete="current-password"
          />

          {galat && (
            <p
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
            >
              <AlertCircle size={17} aria-hidden="true" className="mt-0.5 shrink-0" />
              {galat}
            </p>
          )}

          <button
            type="submit"
            disabled={memproses}
            className="w-full rounded-full bg-perpusnas-blue px-6 py-3 text-sm font-bold text-white transition hover:bg-perpusnas-blue-dark disabled:opacity-60 dark:bg-slate-100 dark:text-slate-950 dark:hover:bg-white"
          >
            {memproses ? 'Memeriksa akun...' : 'Masuk'}
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-perpusnas-gray-600 dark:text-slate-400">
          <Link to="/" className="font-semibold text-perpusnas-blue hover:underline dark:text-sky-300">
            Kembali ke situs publik
          </Link>
        </p>
      </div>
    </div>
  )
}