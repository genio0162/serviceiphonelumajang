/**
 * Satu sumber data bisnis (NAP: nama, alamat, telepon) untuk seluruh situs.
 * Nilai di sini harus identik dengan profil Google Maps BSS.id dan dengan
 * servicehplumajang.com, supaya Google bisa menghubungkan keduanya.
 */
export const SITE = 'https://serviceiphonelumajang.com'

export const BISNIS = {
  nama: 'BSS.id - Service HP & Service iPhone Lumajang',
  merek: 'BSS.id',
  telepon: '+6282334522055',
  teleponTampil: '0823-3452-2055',
  wa: '6282334522055',
  jalan: 'Jl. Kapten Suwandak No.106, Jogotrunan',
  patokan: 'barat Indomaret Suwandak',
  kota: 'Lumajang',
  provinsi: 'Jawa Timur',
  kodePos: '67314',
  lat: -8.137968,
  lng: 113.224728,
  buka: '09:00',
  tutup: '20:30',
  jamTampil: 'Senin–Sabtu, 09.00–20.30 WIB · Minggu libur',
  // Profil Google Maps BSS.id (sama dengan servicehplumajang.com).
  maps: 'https://maps.google.com/maps?cid=12017030596956152939',
  mapsEmbed: 'https://maps.google.com/maps?q=-8.137968,113.224728&z=17&output=embed',
} as const

/** 21 kecamatan di Kabupaten Lumajang; tiap kecamatan punya halaman di /articles. */
export const KECAMATAN_LUMAJANG = [
  'Lumajang', 'Sumbersuko', 'Tekung', 'Sukodono', 'Kedungjajang', 'Klakah', 'Ranuyoso',
  'Randuagung', 'Jatiroto', 'Rowokangkung', 'Yosowilangun', 'Kunir', 'Tempeh', 'Pasirian',
  'Candipuro', 'Pronojiwo', 'Tempursari', 'Padang', 'Gucialit', 'Senduro', 'Pasrujambe',
] as const

export const waLink = (pesan: string) => `https://wa.me/${BISNIS.wa}?text=${encodeURIComponent(pesan)}`

export const localBusinessJsonLd = {
  '@type': 'LocalBusiness',
  '@id': `${SITE}/#business`,
  name: BISNIS.nama,
  alternateName: ['BSS.id', 'BSS.id Lumajang', 'BSS Lumajang', 'Business Smartphone Solution'],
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
  areaServed: [
    { '@type': 'AdministrativeArea', name: 'Kabupaten Lumajang' },
    ...KECAMATAN_LUMAJANG.map((k) => ({ '@type': 'AdministrativeArea', name: `Kecamatan ${k}, Lumajang` })),
  ],
  knowsAbout: [
    'Ganti LCD iPhone', 'Ganti baterai iPhone', 'Ganti flexible port charger iPhone',
    'Ganti backdoor iPhone', 'Perbaikan mesin iPhone mati total',
  ],
  sameAs: [
    'https://www.servicehplumajang.com',
    'https://maps.google.com/maps?cid=12017030596956152939',
    'https://www.tiktok.com/@mybss.id',
    'https://instagram.com/mybss.id',
  ],
}
