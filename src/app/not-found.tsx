import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Halaman Tidak Ditemukan — Compare Price',
  description: 'Halaman yang kamu cari tidak ada atau sudah dipindahkan.',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-5">
      <p className="font-display text-6xl font-bold text-best mb-3">404</p>
      <h1 className="font-display text-2xl font-bold text-bark mb-2">Halaman tidak ditemukan</h1>
      <p className="text-bark/60 mb-6">Alamat yang kamu buka tidak ada atau sudah dipindahkan.</p>
      <Link href="/" className="px-6 py-2.5 bg-best text-white font-semibold text-sm rounded-xl hover:bg-best/90 transition-colors">
        Kembali ke Beranda
      </Link>
    </main>
  )
}
