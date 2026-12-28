import Link from 'next/link'
import { LABEL_KATEGORI, tanggalIndo, type RingkasArtikel } from '@/lib/artikel'

export default function KartuArtikel({ a, i = 0, hidden }: { a: RingkasArtikel; i?: number; hidden?: boolean }) {
  return (
    <Link href={`/articles/${a.slug}`} className={`b-kartu-artikel b-warna-${i % 4}`} hidden={hidden} prefetch={false}>
      <span className="b-chip b-chip-gelap">{LABEL_KATEGORI[a.category]}</span>
      <h3>{a.title}</h3>
      <p>{a.excerpt}</p>
      <span className="b-kartu-meta">{a.tanggal ? `${tanggalIndo(a.tanggal)} · ` : ''}Baca →</span>
    </Link>
  )
}
