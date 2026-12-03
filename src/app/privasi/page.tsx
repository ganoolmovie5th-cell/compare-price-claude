import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Kebijakan Privasi — Compare Price',
  description: 'Kebijakan privasi Compare Price: data yang dikumpulkan, cookie analitik Vercel Analytics, dan tautan ke marketplace pihak ketiga.',
  alternates: { canonical: '/privasi' },
}

export default function Privasi() {
  return (
    <main className="min-h-screen">
      <header className="py-5 px-5 max-w-3xl mx-auto">
        <Link href="/" className="font-display font-bold text-bark">
          Compare <span className="text-best">Price</span>
        </Link>
      </header>
      <article className="max-w-3xl mx-auto px-5 pb-16 space-y-4 text-bark/80 leading-relaxed">
        <h1 className="font-display text-3xl font-bold text-bark">Kebijakan Privasi</h1>
        <p>Halaman ini menjelaskan data apa yang dikumpulkan Compare Price dan bagaimana data itu dipakai. Terakhir diperbarui: 3 Desember 2026.</p>

        <h2 className="font-display text-xl font-bold text-bark pt-2">Data yang kami kumpulkan</h2>
        <p>Kami tidak meminta akun, nama, email, atau data pribadi lain. Kata kunci yang kamu ketik di kolom pencarian diproses di browser kamu untuk menyaring daftar produk. Kata kunci itu tidak dikirim ke server kami dan tidak disimpan.</p>

        <h2 className="font-display text-xl font-bold text-bark pt-2">Analitik dan cookie</h2>
        <p>Kami memakai Vercel Analytics untuk menghitung kunjungan halaman. Layanan ini mencatat data agregat seperti halaman yang dibuka, jenis perangkat, browser, dan perkiraan negara. Vercel Analytics tidak memakai cookie pelacak lintas situs. Kami tidak memasang Google Tag Manager atau Google Analytics di situs ini.</p>

        <h2 className="font-display text-xl font-bold text-bark pt-2">Tautan ke marketplace</h2>
        <p>Tombol &quot;Beli&quot; membuka halaman produk di Tokopedia, Shopee, TikTok Shop, Lazada, atau Blibli. Setelah kamu berpindah, kebijakan privasi dan cookie marketplace tersebut yang berlaku. Harga dapat berubah sewaktu-waktu di platform asal.</p>

        <h2 className="font-display text-xl font-bold text-bark pt-2">Kontak</h2>
        <p>Pertanyaan soal privasi bisa dikirim ke <a className="underline text-best" href="mailto:ganoolmovie5th@gmail.com">ganoolmovie5th@gmail.com</a>.</p>
      </article>
    </main>
  )
}
