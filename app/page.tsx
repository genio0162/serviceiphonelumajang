import Image from 'next/image'
import Link from 'next/link'
import KartuArtikel from '@/components/KartuArtikel'
import Lokasi from '@/components/Lokasi'
import TombolWa from '@/components/TombolWa'
import { articles, generateArticlesJsonLd } from '@/data/articles'
import { faqs } from '@/data/faq'
import { TANGGAL_HARGA } from '@/data/harga'
import { layanan } from '@/data/layanan'
import { TIKTOK_PROFIL, VIDEO_TIKTOK } from '@/data/tiktok'
import { ringkas, terbaruDulu } from '@/lib/artikel'
import { BISNIS, SITE } from '@/lib/bisnis'
import { ambilHarga, hargaMulai, rupiah, rupiahPendek } from '@/lib/harga'

export const revalidate = 3600

const POPULER = ['11', '12', '13', '14 Pro', '15', 'XR']

const NILAI = [
  { judul: 'Digital', isi: 'Nota digital, harga tampil di website.' },
  { judul: 'Transparan', isi: 'Biaya dan pilihan part dijelaskan sebelum dikerjakan.' },
  { judul: 'Cepat', isi: 'Ganti baterai mulai 45 menit.' },
  { judul: 'Bisa ditunggu', isi: 'Duduk santai di toko sampai iPhone selesai.' },
  { judul: 'Face to face', isi: 'Dicek dan dikerjakan di depan kamu.' },
]

/** Keluhan yang paling sering, masing-masing menuju halaman yang membahasnya. */
const KELUHAN = [
  { ikon: '📱', judul: 'Layar retak / bergaris', href: '/ganti-lcd-iphone-lumajang', kategori: 'LCD' },
  { ikon: '🔋', judul: 'Baterai boros', href: '/ganti-baterai-iphone-lumajang', kategori: 'Baterai' },
  { ikon: '🔌', judul: 'Nggak bisa dicas', href: '/ganti-port-charger-iphone-lumajang', kategori: 'Port charger' },
  { ikon: '💥', judul: 'Kaca belakang pecah', href: '/ganti-kaca-belakang-iphone-lumajang', kategori: 'Backdoor' },
  { ikon: '📷', judul: 'Kamera blur', href: '/ganti-kamera-iphone-lumajang', kategori: 'Kamera' },
  { ikon: '😵', judul: 'Mati total', href: '/service-iphone-mati-total-lumajang' },
  { ikon: '🙂', judul: 'Face ID error', href: '/articles/iphone-face-id-rusak-lumajang' },
  { ikon: '🔇', judul: 'Speaker / mic mati', href: '/articles/iphone-speaker-rusak-lumajang' },
  { ikon: '💾', judul: 'Storage penuh', href: '/articles/upgrade-storage-iphone-lumajang' },
]

const LANGKAH = [
  { judul: 'Chat CS', isi: 'Sebut tipe iPhone dan keluhannya. CS kirim perkiraan harga.' },
  { judul: 'Datang, cek bareng', isi: 'Teknisi cek di depan kamu. Setuju harga dulu, baru dikerjakan.' },
  { judul: 'Tunggu, beres', isi: 'iPhone dites bareng, lalu dapat nota dan garansi sesuai part.' },
]

const FOTO = [
  { src: '/gallery/1.jpg', alt: 'Tim BSS.id di toko Jl. Kapten Suwandak Lumajang' },
  { src: '/gallery/2.jpg', alt: 'Peralatan diagnosa dan power supply di meja teknisi BSS' },
  { src: '/gallery/3.jpg', alt: 'Teknisi BSS memeriksa iPhone di bawah mikroskop' },
  { src: '/gallery/4.jpg', alt: 'Teknisi BSS memperbaiki mesin iPhone' },
  { src: '/gallery/5.jpg', alt: 'Papan mesin iPhone di bawah mikroskop BSS' },
  { src: '/gallery/6.jpg', alt: 'Meja layanan pelanggan toko BSS Lumajang' },
  { src: '/gallery/7.jpg', alt: 'Pengerjaan papan iPhone di meja teknisi BSS' },
  { src: '/gallery/8.jpg', alt: 'Ruang kerja teknisi iPhone BSS Lumajang' },
]

// Daftar layanan: tiap item menunjuk ke halaman layanan yang sungguhan.
const servicesJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Layanan Service iPhone BSS.id Lumajang',
  numberOfItems: layanan.length,
  itemListElement: layanan.map((l, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: l.judul,
    url: `${SITE}/${l.slug}`,
  })),
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}

export default async function Beranda() {
  const daftar = await Promise.all(
    layanan.filter((l) => l.cari && l.kategori).map(async (l) => [l.kategori!, await ambilHarga(l.cari!, l.kategori!)] as const)
  )
  const harga = Object.fromEntries(daftar)
  const mulai = (kategori: string, tipe?: string) => harga[kategori] && hargaMulai(harga[kategori], tipe)
  const langsung = daftar.every(([, d]) => d.langsung)

  const contoh = [
    ['Ganti LCD', 'LCD'],
    ['Ganti baterai', 'Baterai'],
    ['Port charger', 'Port charger'],
    ['Kaca belakang', 'Backdoor'],
  ].map(([label, k]) => ({ label, harga: mulai(k) }))

  const ticker = POPULER.flatMap((t) =>
    ['LCD', 'Baterai'].flatMap((k) => {
      const h = mulai(k, t)
      return h ? [`${k} iPhone ${t} mulai ${rupiahPendek(h)}`] : []
    })
  )

  return (
    <>
      {[servicesJsonLd, generateArticlesJsonLd(), faqJsonLd].map((ld, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      ))}

      <section className="b-hero" id="hero">
        <div>
          <div className="b-lompat">
            <a href="https://www.servicehplumajang.com/layanan/service-hp-android-lumajang" target="_blank" rel="noopener" className="b-chip b-chip-lime">HP Android juga bisa diservis di sini →</a>
            <span className="b-chip">📍 {BISNIS.patokan}, Lumajang</span>
          </div>
          <h1>
            Service iPhone <span className="b-coret">Lumajang</span>, <span className="b-merah">dikerjakan di depan kamu.</span>
          </h1>
          <p className="b-lead">LCD, baterai, kaca belakang, sampai mati total. Pakai Samsung, Oppo, Vivo, Xiaomi, Realme, atau Infinix? Bisa juga. Harga jelas dari awal dan bisa ditunggu.</p>
          <div className="b-cta-baris">
            <TombolWa label="Chat CS sekarang" pesan="Halo BSS, saya lihat dari website. Mau tanya servis HP, tipenya: " />
            <TombolWa varian="terang" label="Tanya servis Android" pesan="Halo BSS, saya mau tanya servis HP Android. Merek, tipe, dan keluhannya: " />
            <a href="#harga" className="b-btn b-btn-terang">Lihat harga</a>
          </div>
        </div>
        <div className="b-hero-harga">
          <span className="b-stiker">{langsung ? 'harga hari ini' : `harga ${TANGGAL_HARGA.replace(/ \d+$/, '')}`}</span>
          <div className="b-grid-mini">
            {contoh.map((c, i) => (
              <div key={c.label} className={`b-mini b-warna-${i}`}>
                <span>{c.label}</span>
                <strong>{c.harga ? `mulai ${rupiahPendek(c.harga)}` : 'Tanya CS'}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="b-ticker" aria-hidden="true">
        <div className="b-ticker-jalan">
          {[...ticker, ...ticker].map((t, i) => <span key={i}>✦ {t}</span>)}
        </div>
      </div>

      <section className="b-seksi" id="layanan">
        <h2 className="b-judul-seksi">iPhone kamu <span className="b-merah">kenapa?</span></h2>
        <div className="b-grid-keluhan">
          {KELUHAN.map((k) => {
            const h = k.kategori ? mulai(k.kategori) : null
            return (
              <Link key={k.href} href={k.href} className="b-kartu-keluhan">
                <span className="b-ikon" aria-hidden="true">{k.ikon}</span>
                <h3>{k.judul}</h3>
                <span>{h ? `mulai ${rupiahPendek(h)}` : 'Cek solusinya'} →</span>
              </Link>
            )
          })}
        </div>
      </section>

      <section className="b-seksi" id="harga">
        <h2 className="b-judul-seksi">Harga iPhone paling dicari</h2>
        <div className="b-grid-populer">
          {POPULER.map((t) => {
            const lcd = mulai('LCD', t)
            const baterai = mulai('Baterai', t)
            return (
              <article key={t} className="b-kartu-populer">
                <h3>iPhone {t}</h3>
                <dl>
                  {lcd && <><dt>LCD</dt><dd>mulai {rupiah(lcd)}</dd></>}
                  {baterai && <><dt>Baterai</dt><dd>mulai {rupiah(baterai)}</dd></>}
                </dl>
                <TombolWa kecil varian="terang" label="Booking" pesan={`Halo BSS, mau servis iPhone ${t}. Bisa ditunggu hari ini?`} />
              </article>
            )
          })}
        </div>
        <p className="b-lompat b-lompat-harga">
          <strong>Semua tipe:</strong>
          {layanan.filter((l) => l.cari).map((l) => (
            <Link key={l.slug} href={`/${l.slug}`} className="b-chip">{l.judul.replace(' iPhone Lumajang', '')} →</Link>
          ))}
        </p>
      </section>

      <section className="b-seksi">
        <h2 className="b-judul-seksi">Kenapa servis di <span className="b-merah">BSS</span>?</h2>
        <div className="b-grid-nilai">
          {NILAI.map((n, i) => (
            <article key={n.judul} className={`b-kartu-nilai b-warna-${i % 4}`}>
              <h3>{n.judul}</h3>
              <p>{n.isi}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="b-seksi">
        <h2 className="b-judul-seksi">Cuma 3 langkah</h2>
        <ol className="b-langkah">
          {LANGKAH.map((l) => (
            <li key={l.judul}>
              <strong>{l.judul}</strong>
              <span>{l.isi}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="b-seksi" id="gallery">
        <h2 className="b-judul-seksi">Lihat toko dan meja teknisi kami</h2>
        <div className="b-geser" tabIndex={0} role="group" aria-label="Foto toko, geser ke samping">
          {FOTO.map((f) => (
            <Image key={f.src} src={f.src} alt={f.alt} width={300} height={300} className="b-foto" />
          ))}
        </div>
      </section>

      <section className="b-seksi">
        <div className="b-kepala-seksi">
          <h2 className="b-judul-seksi">Nonton servisnya di TikTok</h2>
          <a href={TIKTOK_PROFIL} target="_blank" rel="noopener" className="b-link-panah">Ikuti @mybss.id →</a>
        </div>
        <div className="b-geser" tabIndex={0} role="group" aria-label="Video TikTok, geser ke samping">
          {VIDEO_TIKTOK.map((v) => (
            <figure key={v.id} className="b-tiktok">
              <iframe
                src={`https://www.tiktok.com/embed/v2/${v.id}?lang=id-ID`}
                title={`Video TikTok BSS.id: ${v.judul}`}
                loading="lazy"
                allow="encrypted-media; fullscreen; picture-in-picture"
                allowFullScreen
              />
              <figcaption>
                <a href={`${TIKTOK_PROFIL}/video/${v.id}`} target="_blank" rel="noopener">{v.judul} ↗</a>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="b-seksi" id="articles">
        <div className="b-kepala-seksi">
          <h2 className="b-judul-seksi">Baca dulu sebelum servis</h2>
          <Link href="/articles" className="b-link-panah">Semua {articles.length} artikel →</Link>
        </div>
        <div className="b-grid-artikel">
          {terbaruDulu(articles).slice(0, 3).map((a, i) => <KartuArtikel key={a.slug} a={ringkas(a)} i={i} />)}
        </div>
      </section>

      <section className="b-seksi">
        <h2 className="b-judul-seksi">Sering ditanyakan</h2>
        {faqs.map((f) => (
          <details key={f.question} className="b-faq">
            <summary>{f.question}</summary>
            <p>{f.answer}</p>
          </details>
        ))}
      </section>

      <Lokasi />

      <section className="b-cta-besar">
        <h2>iPhone lagi rewel?</h2>
        <p>Kirim foto dan tipe iPhone ke CS, nanti dibantu perkiraan harganya.</p>
        <TombolWa varian="terang" label={`WhatsApp ${BISNIS.teleponTampil}`} pesan="Halo BSS, iPhone saya bermasalah. Ini tipe dan keluhannya: " />
      </section>
    </>
  )
}
