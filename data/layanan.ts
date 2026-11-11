export type Layanan = {
  slug: string
  judul: string
  h1: string
  deskripsi: string
  /** Kata kunci pencarian ke API harga BSS; kosong bila harga hanya setelah diagnosa. */
  cari?: string
  /** Nilai kolom `kategori` di database harga BSS. */
  kategori?: string
  intro: string[]
  proses: string[]
  foto: { src: string; alt: string }[]
  faq: { q: string; a: string }[]
  /** Artikel panduan terkait di /articles. */
  artikel?: string
}

export const layanan: Layanan[] = [
  {
    slug: 'ganti-lcd-iphone-lumajang',
    judul: 'Ganti LCD iPhone Lumajang',
    h1: 'Ganti LCD iPhone di Lumajang',
    deskripsi:
      'Harga ganti LCD iPhone di BSS.id Lumajang langsung dari database toko: pilihan Standart, Premium, dan OLED dengan garansi tertulis. Jl. Kapten Suwandak No.106.',
    cari: 'lcd iphone',
    kategori: 'LCD',
    intro: [
      'Layar iPhone yang retak, bergaris, berkedip, ghost touch, atau tidak menampilkan gambar bisa diganti di BSS.id Lumajang. Kami menyediakan beberapa kualitas layar supaya Anda bisa memilih sesuai kebutuhan dan anggaran.',
      'Standart memberi biaya paling hemat dengan fungsi layar dan sentuh normal. Premium memberi warna dan presisi yang lebih baik serta garansi lebih panjang. Untuk iPhone yang sejak awal memakai panel OLED, tersedia pilihan OLED agar tampilan tetap tajam.',
    ],
    proses: [
      'Teknisi mengecek apakah kerusakan ada di layar atau di mesin, supaya Anda tidak mengganti part yang tidak rusak.',
      'Anda memilih kualitas layar; harga dan masa garansi ditulis di nota sebelum pengerjaan.',
      'Pemasangan termasuk lem, lalu Face ID, True Tone, dan sentuhan diuji di depan Anda.',
    ],
    foto: [
      { src: '/gallery/6.jpg', alt: 'Meja layanan pelanggan di toko BSS Lumajang' },
      { src: '/gallery/3.jpg', alt: 'Teknisi BSS memeriksa iPhone di bawah mikroskop' },
    ],
    faq: [
      {
        q: 'Berapa lama ganti LCD iPhone di BSS?',
        a: 'Umumnya bisa ditunggu, sekitar 30–60 menit bila stok tersedia. Teknisi akan memberi perkiraan waktu saat pengecekan.',
      },
      {
        q: 'Apakah Face ID dan True Tone tetap berfungsi setelah ganti LCD?',
        a: 'Face ID tidak terpengaruh penggantian layar bila modulnya tidak rusak. True Tone dapat dipindahkan dari layar lama untuk tipe yang mendukung; teknisi akan menjelaskan sebelum pengerjaan.',
      },
      {
        q: 'Apa beda kualitas Standart, Premium, dan OLED?',
        a: 'Ketiganya berbeda di kualitas warna, kecerahan, konsumsi daya, dan lama garansi. Masa garansi tiap pilihan tertera di tabel harga di halaman ini.',
      },
    ],
    artikel: 'ganti-lcd-iphone-lumajang',
  },
  {
    slug: 'ganti-baterai-iphone-lumajang',
    judul: 'Ganti Baterai iPhone Lumajang',
    h1: 'Ganti Baterai iPhone di Lumajang',
    deskripsi:
      'Harga ganti baterai iPhone di BSS.id Lumajang dari database toko, kualitas Standart dan Premium bergaransi. Bisa ditunggu. Jl. Kapten Suwandak No.106.',
    cari: 'baterai iphone',
    kategori: 'Baterai',
    intro: [
      'Baterai iPhone yang kesehatannya di bawah 80%, cepat habis, mati sendiri di persentase tertentu, atau menggembung sebaiknya segera diganti. Baterai yang menggembung bisa menekan layar dan membuatnya retak.',
      'BSS.id menyediakan baterai kualitas Standart dan Premium. Premium memakai sel dengan kapasitas lebih stabil dan garansi jauh lebih panjang.',
    ],
    proses: [
      'Pengecekan kesehatan baterai dan arus pengisian untuk memastikan masalahnya memang di baterai, bukan di IC pengisian.',
      'Anda memilih kualitas baterai; harga dan garansi ditulis di nota.',
      'Pemasangan dengan perekat baru, lalu pengujian pengisian daya sebelum unit diserahkan.',
    ],
    foto: [
      { src: '/gallery/5.jpg', alt: 'Papan mesin iPhone di meja kerja teknisi BSS' },
      { src: '/gallery/4.jpg', alt: 'Teknisi BSS mengerjakan iPhone di meja servis' },
    ],
    faq: [
      {
        q: 'Berapa lama ganti baterai iPhone?',
        a: 'Biasanya 45 menit sampai 1,5 jam dan bisa ditunggu di toko.',
      },
      {
        q: 'Apakah muncul pesan "Important Battery Message" setelah ganti baterai?',
        a: 'Pada iPhone XS ke atas, pesan ini bisa muncul untuk baterai non-Apple. Fungsi baterai tetap normal; teknisi akan menjelaskan sebelum pengerjaan.',
      },
      {
        q: 'Berapa lama garansi baterai?',
        a: 'Masa garansi tergantung kualitas yang dipilih dan tertulis di tabel harga serta di nota.',
      },
    ],
    artikel: 'ganti-baterai-iphone-lumajang',
  },
  {
    slug: 'ganti-kaca-belakang-iphone-lumajang',
    judul: 'Ganti Kaca Belakang iPhone Lumajang',
    h1: 'Ganti Kaca Belakang (Backdoor) iPhone di Lumajang',
    deskripsi:
      'Harga ganti kaca belakang / backdoor iPhone di BSS.id Lumajang langsung dari database toko. Rapi dan bergaransi. Jl. Kapten Suwandak No.106.',
    cari: 'backdoor iphone',
    kategori: 'Backdoor',
    intro: [
      'Kaca belakang iPhone yang pecah bukan hanya soal tampilan. Retakan bisa melukai tangan, membuat debu dan air lebih mudah masuk, dan pada beberapa tipe mengganggu pengisian nirkabel.',
      'BSS.id mengganti kaca belakang iPhone dengan pengerjaan rapi, sehingga bagian dalam ponsel tetap aman dan tampilan kembali seperti baru.',
    ],
    proses: [
      'Pengecekan apakah kerusakan hanya di kaca atau juga mengenai rangka dan kamera belakang.',
      'Konfirmasi harga dan warna kaca sebelum pengerjaan.',
      'Pembersihan sisa kaca lama, pemasangan kaca baru, lalu pengujian kamera, flash, dan pengisian nirkabel.',
    ],
    foto: [
      { src: '/gallery/8.jpg', alt: 'Ruang kerja teknisi iPhone BSS Lumajang' },
      { src: '/gallery/3.jpg', alt: 'Teknisi BSS bekerja dengan mikroskop' },
    ],
    faq: [
      {
        q: 'Berapa lama ganti kaca belakang iPhone?',
        a: 'Tergantung tipe dan tingkat kerusakan, umumnya beberapa jam. Teknisi akan memberi perkiraan waktu saat pengecekan.',
      },
      {
        q: 'Apakah data di iPhone aman?',
        a: 'Penggantian kaca belakang tidak menyentuh penyimpanan data. Meski begitu, kami selalu menyarankan backup sebelum servis apa pun.',
      },
    ],
    artikel: 'ganti-kaca-iphone-lumajang',
  },
  {
    slug: 'ganti-port-charger-iphone-lumajang',
    judul: 'Ganti Port Charger iPhone Lumajang',
    h1: 'Ganti Port Charger iPhone di Lumajang',
    deskripsi:
      'iPhone tidak bisa dicas atau harus pas posisi kabelnya? Cek harga ganti port charger iPhone di BSS.id Lumajang dari database toko.',
    cari: 'port charger iphone',
    kategori: 'Port charger',
    intro: [
      'Port charger yang longgar, kotor, atau rusak membuat iPhone tidak mengisi, hanya mengisi di posisi kabel tertentu, atau tidak terdeteksi komputer. Port charger pada iPhone juga biasanya satu jalur dengan mikrofon bawah.',
      'Tidak semua masalah pengisian ada di port. Teknisi BSS.id akan mengecek arus pengisian lebih dulu, supaya yang diganti memang bagian yang rusak.',
    ],
    proses: [
      'Pembersihan port dan pengukuran arus pengisian.',
      'Bila port terbukti rusak, harga dikonfirmasi sebelum penggantian.',
      'Pengujian pengisian daya, mikrofon, dan koneksi data setelah pemasangan.',
    ],
    foto: [
      { src: '/gallery/7.jpg', alt: 'Teknisi BSS memperbaiki papan iPhone' },
      { src: '/gallery/5.jpg', alt: 'Papan mesin iPhone di bawah mikroskop BSS' },
    ],
    faq: [
      {
        q: 'iPhone tidak mau dicas, apakah pasti port yang rusak?',
        a: 'Belum tentu. Penyebabnya bisa kabel, kepala charger, kotoran di port, flex port, atau IC pengisian di mesin. Pengecekan dilakukan sebelum Anda membayar apa pun.',
      },
    ],
    artikel: 'ganti-konektor-cas-iphone-lumajang',
  },
  {
    slug: 'ganti-kamera-iphone-lumajang',
    judul: 'Ganti Kamera iPhone Lumajang',
    h1: 'Ganti Kamera iPhone di Lumajang',
    deskripsi:
      'Kamera iPhone blur, hitam, atau bergetar? Cek harga ganti kamera iPhone di BSS.id Lumajang langsung dari database toko.',
    cari: 'kamera iphone',
    kategori: 'Kamera',
    intro: [
      'Kamera iPhone yang hasilnya blur, tidak bisa fokus, layarnya hitam, atau lensanya bergetar biasanya membutuhkan penggantian modul kamera. Kaca lensa yang retak juga bisa membuat foto berkabut.',
      'BSS.id memeriksa apakah yang rusak modul kamera, kaca lensa, atau jalur di mesin, lalu menjelaskan pilihannya sebelum pengerjaan.',
    ],
    proses: [
      'Pengujian semua lensa, mode foto, video, dan flash.',
      'Konfirmasi harga modul kamera sebelum penggantian.',
      'Pemasangan dan pengujian ulang semua fungsi kamera.',
    ],
    foto: [
      { src: '/gallery/3.jpg', alt: 'Teknisi BSS memeriksa komponen iPhone' },
      { src: '/gallery/7.jpg', alt: 'Pengerjaan iPhone di meja teknisi BSS' },
    ],
    faq: [
      {
        q: 'Kamera iPhone saya bergetar, bisa diperbaiki?',
        a: 'Getaran biasanya berasal dari stabilizer (OIS) di modul kamera yang rusak, sering setelah iPhone terjatuh atau terpasang di motor. Solusinya penggantian modul kamera.',
      },
    ],
    artikel: 'iphone-kamera-tidak-berfungsi-lumajang',
  },
  {
    slug: 'service-iphone-mati-total-lumajang',
    judul: 'Service iPhone Mati Total Lumajang',
    h1: 'Service iPhone Mati Total di Lumajang',
    deskripsi:
      'iPhone mati total, bootloop, atau kena air? Teknisi BSS.id Lumajang memeriksa sampai tingkat mesin dan menjelaskan biaya sebelum pengerjaan.',
    intro: [
      'iPhone yang tidak menyala sama sekali, restart terus, tertahan di logo Apple, atau mati setelah terkena air membutuhkan pemeriksaan sampai ke papan mesin. Penyebabnya bisa baterai, IC power, jalur yang putus, atau korosi.',
      'Karena penyebabnya berbeda-beda, biaya perbaikan mesin ditentukan setelah diagnosa. Teknisi BSS.id akan menjelaskan temuan dan biayanya, dan pengerjaan baru dimulai setelah Anda setuju.',
    ],
    proses: [
      'Pengukuran arus dengan power supply untuk melihat bagian mana yang bermasalah.',
      'Pemeriksaan papan di bawah mikroskop untuk mencari korosi, komponen terbakar, atau jalur putus.',
      'Penjelasan temuan dan biaya; perbaikan dilakukan setelah Anda menyetujui.',
    ],
    foto: [
      { src: '/gallery/5.jpg', alt: 'Papan mesin iPhone diperiksa di bawah mikroskop BSS' },
      { src: '/gallery/4.jpg', alt: 'Teknisi BSS memperbaiki mesin iPhone' },
    ],
    faq: [
      {
        q: 'Berapa biaya service iPhone mati total?',
        a: 'Biaya tergantung penyebab kerusakan, sehingga baru bisa dipastikan setelah diagnosa. Hubungi CS kami lewat WhatsApp untuk menjadwalkan pengecekan.',
      },
      {
        q: 'Apakah data saya bisa diselamatkan?',
        a: 'Pada banyak kasus mati total, data masih bisa kembali setelah mesin diperbaiki. Pada kerusakan berat di CPU atau penyimpanan, risiko kehilangan data tetap ada dan akan dijelaskan sebelum pengerjaan.',
      },
    ],
    artikel: 'iphone-mati-total-lumajang',
  },
]

export const ambilLayanan = (slug: string) => layanan.find((l) => l.slug === slug)
