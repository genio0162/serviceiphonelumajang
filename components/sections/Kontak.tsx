import { BISNIS, waLink } from '@/lib/bisnis'

/** Alamat, jam buka, dan peta Google Maps toko BSS.id. */
export default function Kontak() {
  return (
    <section id="lokasi" className="py-20 border-t border-white/10" style={{ background: 'transparent' }}>
      <div className="max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-start">
        <div>
          <h2 className="text-3xl font-bold text-white mb-6">Lokasi & Kontak</h2>
          <address className="not-italic text-gray-300 leading-relaxed space-y-4">
            <p>
              <strong className="text-white">{BISNIS.nama}</strong>
              <br />
              {BISNIS.jalan} ({BISNIS.patokan})
              <br />
              {BISNIS.kota}, {BISNIS.provinsi} {BISNIS.kodePos}
            </p>
            <p>{BISNIS.jamTampil}</p>
            <p>
              WhatsApp / Telepon:{' '}
              <a href={waLink('Halo BSS, saya mau tanya servis iPhone.')} target="_blank" rel="noopener noreferrer" className="text-white underline">
                {BISNIS.teleponTampil}
              </a>
            </p>
            <p>
              <a href={BISNIS.maps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-white/30 text-white px-5 py-2.5 rounded-full">
                <i className="fas fa-location-dot" /> Petunjuk arah di Google Maps
              </a>
            </p>
          </address>
        </div>
        <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10">
          <iframe
            src={BISNIS.mapsEmbed}
            title={`Peta lokasi ${BISNIS.nama}`}
            className="w-full h-full"
            style={{ border: 0 }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </section>
  )
}
