/**
 * Satu sumber data bisnis (NAP: nama, alamat, telepon) untuk seluruh situs.
 * Nilai di sini harus identik dengan profil Google Maps BSS.id dan dengan
 * servicehplumajang.com, supaya Google bisa menghubungkan keduanya.
 */
export const SITE = 'https://serviceiphonelumajang.com'

export const BISNIS = {
  nama: 'BSS.id Service HP Lumajang',
  merek: 'BSS.id',
  telepon: '+6282334522055',
  teleponTampil: '0823-3452-2055',
  wa: '6282334522055',
  jalan: 'Jl. Kapten Suwandak No.106 (sebelah Indomaret Suwandak)',
  kota: 'Lumajang',
  provinsi: 'Jawa Timur',
  kodePos: '67316',
  lat: -8.137968,
  lng: 113.224728,
  buka: '09:00',
  tutup: '20:30',
  jamTampil: 'Senin–Sabtu, 09.00–20.30 WIB · Minggu libur',
  rating: '5.0',
  // Ganti dengan link "Bagikan" dari profil Google Maps bila sudah ada.
  maps: 'https://www.google.com/maps/search/?api=1&query=-8.137968,113.224728',
  mapsEmbed: 'https://maps.google.com/maps?q=-8.137968,113.224728&z=17&output=embed',
} as const

export const waLink = (pesan: string) => `https://wa.me/${BISNIS.wa}?text=${encodeURIComponent(pesan)}`

export const localBusinessJsonLd = {
  '@type': 'LocalBusiness',
  '@id': `${SITE}/#business`,
  name: BISNIS.nama,
  alternateName: ['BSS.id', 'BSS Lumajang', 'Business Smartphone Solution'],
  description:
    'BSS.id adalah tempat service HP di Lumajang untuk iPhone dan Android: ganti LCD, baterai, kaca belakang, port charger, kamera, hingga perbaikan mesin.',
  url: SITE,
  image: `${SITE}/gallery/1.jpg`,
  telephone: BISNIS.telepon,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: BISNIS.jalan,
    addressLocality: BISNIS.kota,
    addressRegion: BISNIS.provinsi,
    postalCode: BISNIS.kodePos,
    addressCountry: 'ID',
  },
  geo: { '@type': 'GeoCoordinates', latitude: BISNIS.lat, longitude: BISNIS.lng },
  hasMap: BISNIS.maps,
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: BISNIS.buka,
      closes: BISNIS.tutup,
    },
  ],
  sameAs: ['https://www.servicehplumajang.com', 'https://instagram.com/mybss.id', 'https://tiktok.com/@mybss.id'],
}
