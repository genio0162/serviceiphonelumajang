import Link from 'next/link'
import TombolWa from '@/components/TombolWa'

export default function TidakDitemukan() {
  return (
    <div className="b-halaman">
      <h1 className="b-judul-hal">Halaman ini nggak ketemu</h1>
      <p className="b-lead">Coba mulai dari beranda, atau tanya langsung ke CS.</p>
      <div className="b-cta-baris">
        <Link href="/" className="b-btn b-btn-terang">Ke beranda</Link>
        <TombolWa label="Chat CS" pesan="Halo BSS, saya mau tanya servis iPhone." />
      </div>
    </div>
  )
}
