import Image from 'next/image'
import Link from 'next/link'
import { layanan } from '@/data/layanan'
import { TIKTOK_PROFIL } from '@/data/tiktok'
import { BISNIS, waLink } from '@/lib/bisnis'

const TIPE = ['16', '15', '14', '13', '12', '11']

export default function Footer() {
  return (
    <footer className="b-footer">
      <div className="b-footer-dalam">
        <div>
          <Image src="/brand/bss-logo.png" alt="BSS" width={110} height={45} />
          <p className="b-footer-tag">
            BSS.id (Business Smartphone Solution), tempat service iPhone dan HP Android di Lumajang. Garansi tertulis di nota.
          </p>
        </div>
        <div>
          <h3>Layanan</h3>
          <ul>
            {layanan.map((l) => (
              <li key={l.slug}><Link href={`/${l.slug}`}>{l.judul.replace(' Lumajang', '')}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Tipe iPhone</h3>
          <ul>
            {TIPE.map((t) => (
              <li key={t}><Link href={`/articles/service-iphone-${t}-lumajang`}>iPhone {t}</Link></li>
            ))}
            <li><Link href="/articles">Semua artikel</Link></li>
          </ul>
        </div>
        <div>
          <h3>Mampir ke toko</h3>
          <p>
            <a href={BISNIS.maps} target="_blank" rel="noopener">
              {BISNIS.jalan}, {BISNIS.kota}, {BISNIS.provinsi} {BISNIS.kodePos}
            </a>
          </p>
          <p>{BISNIS.jamTampil}</p>
          <ul>
            <li><a href={waLink('Halo BSS, saya mau tanya servis iPhone.')} target="_blank" rel="noopener">WhatsApp {BISNIS.teleponTampil}</a></li>
            <li><a href={TIKTOK_PROFIL} target="_blank" rel="noopener">TikTok @mybss.id</a></li>
            <li><a href="https://instagram.com/mybss.id" target="_blank" rel="noopener">Instagram @mybss.id</a></li>
            <li><a href="https://www.servicehplumajang.com/cek">Cek status servis</a></li>
            <li><a href="https://www.servicehplumajang.com">Service HP semua merek</a></li>
            <li><a href="https://www.mybss.cloud/loker/" target="_blank" rel="noopener">Lowongan kerja</a></li>
          </ul>
        </div>
      </div>
      <p className="b-footer-kecil">
        © {new Date().getFullYear()} BSS.id, Business Smartphone Solution, Lumajang. Harga bisa berubah sewaktu-waktu, konfirmasi ke CS sebelum datang.
      </p>
    </footer>
  )
}
