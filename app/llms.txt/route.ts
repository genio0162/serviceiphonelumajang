import { articles } from '@/data/articles'
import { layanan } from '@/data/layanan'
import { BISNIS, SITE } from '@/lib/bisnis'

// Ringkasan situs untuk asisten AI (format llms.txt), dibuat dari data yang
// sama dengan halaman, supaya tidak pernah berbeda dari isi situs.
export const dynamic = 'force-static'

export function GET() {
  const baris = (slug: string, judul: string, ket: string) => `- [${judul}](${SITE}${slug}): ${ket}`
  const per = (kat: string) =>
    articles.filter((a) => a.category === kat).map((a) => baris(`/articles/${a.slug}`, a.title, a.excerpt))

  const isi = [
    `# ${BISNIS.nama}`,
    '',
    `> BSS.id adalah tempat servis iPhone dan HP di ${BISNIS.jalan}, ${BISNIS.kota}, ${BISNIS.provinsi}. Fokus: ganti LCD, ganti baterai, ganti flexible port charger, dan ganti backdoor iPhone X sampai seri 17, juga iPhone mati total dan restart sendiri. Buka ${BISNIS.jamTampil}. Telepon/WhatsApp ${BISNIS.teleponTampil}. Google Maps: ${BISNIS.maps}. Situs saudara: https://www.servicehplumajang.com.`,
    '',
    'Harga di situs ini diambil dari pricelist toko dan sudah termasuk pemasangan.',
    `Customer bisa cek sisa garansi dan status servis sendiri di ${SITE}/cek-garansi dengan kode WhatsApp.`,
    '',
    '## Layanan',
    ...layanan.map((l) => baris(`/${l.slug}`, l.judul, l.deskripsi)),
    '',
    '## Harga terbaru',
    ...per('harga'),
    '',
    '## Wilayah yang dilayani (21 kecamatan Lumajang)',
    ...per('wilayah'),
    '',
    '## Panduan per model iPhone',
    ...per('model'),
    '',
    '## Kerusakan',
    ...per('kerusakan'),
    '',
    '## Tips dan trik iPhone',
    ...per('tips'),
  ].join('\n')

  return new Response(isi + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
