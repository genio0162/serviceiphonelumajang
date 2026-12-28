import TombolWa from './TombolWa'
import { BISNIS } from '@/lib/bisnis'

/** Alamat, jam buka, dan peta Google Maps toko BSS.id. */
export default function Lokasi() {
  return (
    <section className="b-seksi b-lokasi" id="lokasi">
      <div>
        <h2 className="b-judul-seksi">Lokasi & kontak</h2>
        <address>
          <p>
            <strong>{BISNIS.nama}</strong>
            <br />
            {BISNIS.jalan} ({BISNIS.patokan})
            <br />
            {BISNIS.kota}, {BISNIS.provinsi} {BISNIS.kodePos}
          </p>
          <p>{BISNIS.jamTampil}</p>
          <p>WhatsApp / Telepon: <a href={`tel:${BISNIS.telepon}`}>{BISNIS.teleponTampil}</a></p>
        </address>
        <div className="b-cta-baris">
          <a href={BISNIS.maps} target="_blank" rel="noopener" className="b-btn b-btn-terang">Buka Google Maps</a>
          <TombolWa label="Chat dulu" pesan="Halo BSS, saya mau datang ke toko untuk servis iPhone. Bisa ditunggu?" />
        </div>
      </div>
      <iframe
        src={BISNIS.mapsEmbed}
        title={`Peta lokasi ${BISNIS.nama}`}
        className="b-peta"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      />
    </section>
  )
}
