export interface Article {
  id: number
  slug: string
  title: string
  category: 'layanan' | 'kerusakan' | 'model' | 'teknis' | 'wilayah' | 'harga' | 'tips'
  /** Tanggal terbit, format YYYY-MM-DD. */
  tanggal?: string
  keywords: string[]
  excerpt: string
  content: string
}

export const articles: Article[] = [
  // === KATEGORI: LAYANAN UMUM (1-10) ===
  {
    id: 1,
    slug: 'service-iphone-lumajang',
    title: 'Service iPhone Lumajang - Ganti LCD, Baterai, Port, Backdoor di BSS.id',
    category: 'layanan',
    keywords: ['service iphone lumajang', 'service apple lumajang', 'repair iphone lumajang'],
    excerpt: 'Service iPhone di Lumajang: ganti LCD, baterai, port charger, backdoor, sampai mati total. Buka Senin sampai Sabtu 09.00 sampai 20.30.',
    content: `BSS.id Service iPhone Lumajang adalah pusat perbaikan Apple premium yang melayani seluruh wilayah Lumajang dan sekitarnya, dari kota sampai 21 kecamatan.

Keunggulan layanan kami: teknisi yang memahami skematik iPhone, pilihan kualitas part Standart, Premium, dan OLED atau Original sesuai tipe, serta garansi tertulis di nota. Untuk kerusakan mesin, pengecekan dilakukan dengan mikroskop dan alat microsolder.

Lokasi kami strategis di Jl. Kapten Suwandak No.106, mudah dijangkau dari seluruh penjuru Lumajang. Buka setiap hari Senin-Sabtu pukul 09.00-20.30 WIB. Konsultasi gratis via WhatsApp untuk estimasi biaya sebelum Anda datang ke toko.`
  },
  {
    id: 2,
    slug: 'ganti-lcd-iphone-lumajang',
    title: 'Ganti LCD iPhone Lumajang - Original & OLED Premium',
    category: 'layanan',
    keywords: ['ganti lcd iphone lumajang', 'lcd iphone original lumajang', 'ganti layar iphone'],
    excerpt: 'Layanan ganti LCD iPhone dengan pilihan original copotan, OLED premium, dan Incell standard.',
    content: `Layanan ganti LCD iPhone di Lumajang dengan berbagai pilihan kualitas sesuai budget Anda. Kami menyediakan tiga kualitas: Standart untuk opsi paling hemat, Premium dengan warna dan presisi lebih baik, dan OLED untuk tipe yang sejak awal memakai panel OLED.

Proses penggantian LCD dilakukan dengan hati-hati menggunakan alat khusus untuk menghindari kerusakan komponen lain. Untuk tipe yang mendukung, True Tone bisa dipindahkan dari layar lama; teknisi akan menjelaskannya sebelum pengerjaan.

Waktu pengerjaan ganti LCD hanya 30-60 menit dan bisa ditunggu. Garansi 7 hari untuk Standart, 30 hari untuk Premium dan OLED. Kami juga menerima service LCD bergaris, LCD bercak hitam, dan LCD tidak sentuh (ghost touch).`
  },
  {
    id: 3,
    slug: 'ganti-baterai-iphone-lumajang',
    title: 'Ganti Baterai iPhone Lumajang - Standart dan Premium Bergaransi',
    category: 'layanan',
    keywords: ['ganti baterai iphone lumajang', 'baterai iphone health 100', 'service baterai iphone'],
    excerpt: 'Ganti baterai iPhone kualitas Standart dan Premium bergaransi. Pengerjaan sekitar 45 menit sampai 1,5 jam, bisa ditunggu.',
    content: `Layanan ganti baterai iPhone di Lumajang dengan pilihan Standart dan Premium, dan untuk beberapa tipe tersedia Original. Harga dan masa garansi ditulis di nota sebelum pengerjaan.

Tanda-tanda baterai iPhone perlu diganti: health di bawah 80%, iPhone mati mendadak saat baterai masih ada, baterai cepat habis dalam hitungan jam, iPhone panas saat di-charge, atau baterai mengembung (kembung).

Proses penggantian baterai sekitar 45 menit sampai 1,5 jam dan bisa ditunggu. Baterai dipasang dengan perekat baru. Garansi 7 hari untuk kualitas Standart dan 60 hari untuk Premium, berlaku untuk kerusakan fungsi baterai (tidak termasuk kerusakan fisik akibat kelalaian pengguna).`
  },
  {
    id: 4,
    slug: 'ganti-kaca-iphone-lumajang',
    title: 'Ganti Kaca iPhone Lumajang - Glass Only & Backglass Laser',
    category: 'layanan',
    keywords: ['ganti kaca iphone lumajang', 'ganti kaca depan iphone', 'ganti kaca belakang iphone laser'],
    excerpt: 'Layanan ganti kaca depan (glass only) dan kaca belakang dengan teknologi laser presisi.',
    content: `Layanan ganti kaca iPhone di Lumajang untuk kaca depan dan kaca belakang. Untuk kaca depan, kami menggunakan metode Glass Only yang hanya mengganti lapisan kaca tanpa mengganti LCD, sehingga lebih hemat biaya hingga 60%.

Proses Glass Only menggunakan mesin separator dan laminating OCA vacuum untuk hasil yang presisi. LCD asli Anda tetap dipertahankan sehingga kualitas tampilan tidak berubah.

Untuk kaca belakang, kami menggunakan mesin Laser CNC terkini yang dapat melepas lem epoxy pabrik dengan presisi mikron. Metode ini non-invasive, tidak perlu membongkar seluruh komponen internal, sehingga risiko kerusakan minimal. Setelah penggantian, adhesive seal tahan air dipasang ulang untuk menjaga ketahanan water resistance iPhone Anda.`
  },
  {
    id: 5,
    slug: 'service-apple-lumajang',
    title: 'Service Apple Lumajang - iPhone, iPad, MacBook, Apple Watch',
    category: 'layanan',
    keywords: ['service apple lumajang', 'service ipad lumajang', 'service macbook lumajang'],
    excerpt: 'Pusat service semua produk Apple di Lumajang: iPhone, iPad, MacBook, dan Apple Watch.',
    content: `Service Apple Lumajang melayani perbaikan seluruh ekosistem produk Apple. Tidak hanya iPhone, kami juga menangani iPad, MacBook, dan Apple Watch dengan standar kualitas yang sama tingginya.

Untuk iPad, kami melayani ganti LCD, ganti baterai, repair charging port, dan perbaikan logic board. MacBook services mencakup ganti keyboard, repair trackpad, upgrade SSD, ganti baterai, dan service logic board termasuk chip grafis.

Apple Watch services meliputi ganti LCD, ganti baterai, dan repair force touch sensor. Semua layanan menggunakan sparepart berkualitas dengan garansi service. Konsultasikan kebutuhan Anda dengan teknisi kami untuk diagnosa dan estimasi biaya yang akurat.`
  },
  {
    id: 6,
    slug: 'repair-iphone-lumajang',
    title: 'Repair iPhone Lumajang - Solusi Semua Kerusakan iPhone',
    category: 'layanan',
    keywords: ['repair iphone lumajang', 'perbaikan iphone lumajang', 'bengkel iphone lumajang'],
    excerpt: 'Layanan repair iPhone lengkap untuk semua jenis kerusakan hardware dan software.',
    content: `Repair iPhone Lumajang menyediakan solusi untuk semua jenis kerusakan iPhone Anda. Dari kerusakan ringan seperti ganti LCD dan baterai, hingga kerusakan berat seperti mati total dan water damage.

Layanan repair kami mencakup: perbaikan layar (LCD bergaris, pecah, ghost touch), perbaikan charging (tidak bisa cas, cas lambat), perbaikan audio (speaker mati, mic tidak berfungsi), perbaikan kamera (blur, tidak fokus, flash mati), dan perbaikan biometrik (Face ID, Touch ID).

Untuk kerusakan level mesin, kami memiliki kemampuan microsolder untuk repair logic board, penggantian IC, dan upgrade storage NAND. Diagnosa awal gratis, Anda hanya membayar jika setuju dengan estimasi biaya perbaikan.`
  },
  {
    id: 7,
    slug: 'service-hp-lumajang',
    title: 'Service HP Lumajang - Spesialis iPhone & Smartphone Premium',
    category: 'layanan',
    keywords: ['service hp lumajang', 'service handphone lumajang', 'service smartphone lumajang'],
    excerpt: 'Service HP premium di Lumajang dengan spesialisasi iPhone dan smartphone flagship.',
    content: `Service HP Lumajang dengan fokus utama pada perangkat premium seperti iPhone dan smartphone flagship. Kami memahami bahwa smartphone premium membutuhkan penanganan khusus dengan teknisi yang kompeten dan sparepart berkualitas.

Keunggulan service HP di tempat kami: diagnosa menggunakan alat canggih (thermal camera, oscilloscope, power supply digital), teknisi berpengalaman dengan sertifikasi, sparepart original dan premium tersedia, serta garansi service yang jelas.

Kami tidak hanya fokus pada perbaikan, tapi juga edukasi pelanggan mengenai cara merawat smartphone agar awet. Tips-tips maintenance dan penggunaan aksesoris yang tepat selalu kami sampaikan setelah service selesai.`
  },
  {
    id: 8,
    slug: 'teknisi-iphone-lumajang',
    title: 'Teknisi iPhone Lumajang - Bersertifikat & Berpengalaman',
    category: 'layanan',
    keywords: ['teknisi iphone lumajang', 'tukang service iphone lumajang', 'ahli iphone lumajang'],
    excerpt: 'Teknisi iPhone profesional di Lumajang dengan pengalaman 5+ tahun dan sertifikasi.',
    content: `Teknisi iPhone Lumajang di BSS.id adalah profesional berpengalaman dengan kemampuan repair hingga level microsolder. Dengan pengalaman lebih dari 5 tahun menangani ribuan kasus, kami mampu mendiagnosa dan memperbaiki berbagai kerusakan iPhone.

Kompetensi teknisi kami meliputi: pemahaman mendalam tentang skematik iPhone dari generasi 6 hingga 16, kemampuan microsolder untuk repair IC dan komponen SMD, penguasaan alat diagnosa profesional, serta update pengetahuan berkala mengikuti perkembangan produk Apple terbaru.

Kami percaya transparansi adalah kunci kepercayaan pelanggan. Setiap proses perbaikan dijelaskan dengan detail, estimasi biaya diberikan sebelum pengerjaan, dan pelanggan berhak melihat proses perbaikan secara langsung jika diinginkan.`
  },
  {
    id: 9,
    slug: 'toko-service-iphone-lumajang',
    title: 'Toko Service iPhone Lumajang - Alamat & Jam Operasional',
    category: 'layanan',
    keywords: ['toko service iphone lumajang', 'alamat service iphone lumajang', 'lokasi service iphone'],
    excerpt: 'Informasi lengkap toko service iPhone di Lumajang: alamat, jam buka, dan cara menghubungi.',
    content: `Toko BSS.id Service iPhone Lumajang berlokasi di Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang, Jawa Timur 67314. Lokasi kami strategis dan mudah diakses dari berbagai penjuru kota Lumajang.

Jam operasional: Senin-Sabtu pukul 09.00-20.30 WIB. Minggu tutup, namun konsultasi via WhatsApp tetap dilayani. Untuk kenyamanan Anda, disarankan membuat janji terlebih dahulu terutama untuk service yang membutuhkan waktu lama.

Cara menghubungi kami: WhatsApp di +62 822-1825-6505 (respon tercepat), telepon di nomor yang sama, atau datang langsung ke toko. Kami juga melayani service jarak jauh via pengiriman JNE/J&T untuk pelanggan di luar kota Lumajang.`
  },
  {
    id: 10,
    slug: 'service-iphone-terdekat-lumajang',
    title: 'Service iPhone Terdekat Lumajang - Jangkauan Jember & Probolinggo',
    category: 'layanan',
    keywords: ['service iphone terdekat lumajang', 'service iphone jember', 'service iphone probolinggo'],
    excerpt: 'Service iPhone terdekat untuk wilayah Lumajang, Jember, Probolinggo, dan Jawa Timur.',
    content: `Service iPhone terdekat untuk Anda yang berada di Lumajang dan sekitarnya. Kami melayani pelanggan dari berbagai wilayah termasuk Jember, Probolinggo, Pasuruan, dan seluruh Jawa Timur.

Untuk pelanggan di luar kota Lumajang, kami menyediakan layanan service jarak jauh. Cukup kirim iPhone Anda via JNE atau J&T ke alamat toko kami. Setelah diterima, diagnosa akan dilakukan dan estimasi biaya dikirimkan via WhatsApp. Pengerjaan dimulai setelah Anda menyetujui biaya.

Waktu pengiriman rata-rata: Jember 1 hari, Probolinggo 1-2 hari, luar Jawa Timur 2-5 hari. Pengembalian unit menggunakan ekspedisi yang sama dengan packing aman dan asuransi pengiriman.`
  },

  // === KATEGORI: KERUSAKAN SPESIFIK (11-25) ===
  {
    id: 11,
    slug: 'iphone-mati-total-lumajang',
    title: 'iPhone Mati Total Lumajang - Diagnosa & Perbaikan Expert',
    category: 'kerusakan',
    keywords: ['iphone mati total lumajang', 'iphone tidak mau hidup', 'service iphone mati'],
    excerpt: 'Solusi iPhone mati total di Lumajang. Diagnosa mendalam untuk berbagai penyebab mati total.',
    content: `iPhone mati total bisa disebabkan berbagai faktor mulai dari kerusakan ringan hingga berat. Di BSS.id Lumajang, kami memiliki kemampuan diagnosa mendalam untuk menemukan akar masalah dan memberikan solusi yang tepat.

Penyebab umum iPhone mati total: baterai rusak atau habis total, IC power rusak (tidak ada tegangan), jalur power terputus atau short, kerusakan CPU/NAND, atau water damage yang merusak komponen vital.

Proses diagnosa kami menggunakan power supply digital untuk melihat konsumsi arus, thermal camera untuk mendeteksi komponen short, dan multimeter untuk mengecek jalur power. Setelah penyebab ditemukan, estimasi biaya diberikan sebelum pengerjaan dimulai.`
  },
  {
    id: 12,
    slug: 'iphone-restart-sendiri-lumajang',
    title: 'iPhone Restart Sendiri Lumajang - Penyebab & Solusi',
    category: 'kerusakan',
    keywords: ['iphone restart sendiri', 'iphone reboot terus', 'iphone restart random'],
    excerpt: 'Atasi iPhone restart sendiri di Lumajang. Analisis panic log untuk solusi akurat.',
    content: `iPhone restart sendiri (random reboot) adalah masalah yang mengganggu dan bisa disebabkan berbagai faktor. Kami menggunakan analisis panic log untuk menemukan penyebab pasti.

Penyebab umum restart sendiri: baterai degradasi parah (health rendah), sensor yang rusak atau tidak terdeteksi, masalah pada flex cable, kerusakan pada jalur data I2C/SPI, atau bug software yang memicu kernel panic.

Proses diagnosa meliputi pembacaan panic log dari menu diagnostik iPhone, pengecekan sensor-sensor vital, dan pengukuran tegangan pada jalur power. Solusi bisa berupa penggantian baterai, repair flex, atau perbaikan jalur data pada logic board.`
  },
  {
    id: 13,
    slug: 'iphone-bootloop-lumajang',
    title: 'iPhone Bootloop Lumajang - Stuck Logo Apple Berulang',
    category: 'kerusakan',
    keywords: ['iphone bootloop lumajang', 'iphone stuck logo apple', 'iphone restart terus menerus'],
    excerpt: 'Perbaikan iPhone bootloop di Lumajang. Solusi untuk stuck logo Apple yang restart terus.',
    content: `iPhone bootloop adalah kondisi dimana iPhone stuck di logo Apple dan restart berulang tanpa bisa masuk ke home screen. Masalah ini bisa disebabkan faktor software maupun hardware.

Penyebab bootloop: storage penuh hingga iOS tidak bisa booting, update iOS gagal, jailbreak yang corrupt, kerusakan NAND flash, atau masalah pada komponen hardware seperti baseband atau audio IC.

Solusi tergantung penyebab: untuk masalah software, restore via iTunes/Finder atau DFU mode. Untuk masalah hardware, perlu pengecekan dan perbaikan pada level logic board. Error code dari iTunes (4013, 4014, 9, dll) membantu mengidentifikasi komponen yang bermasalah.`
  },
  {
    id: 14,
    slug: 'iphone-stuck-logo-apple-lumajang',
    title: 'iPhone Stuck Logo Apple Lumajang - Bukan Bootloop Biasa',
    category: 'kerusakan',
    keywords: ['iphone stuck logo apple', 'iphone tidak bisa masuk home', 'iphone hang logo'],
    excerpt: 'iPhone stuck logo Apple tanpa restart? Beda dengan bootloop, ini penyebab dan solusinya.',
    content: `iPhone stuck logo Apple (tanpa restart berulang) berbeda dengan bootloop. Kondisi ini menunjukkan iPhone gagal menyelesaikan proses booting dan berhenti di logo Apple.

Penyebab stuck logo: storage 100% penuh sehingga iOS tidak punya ruang untuk proses booting, corrupted system file, atau hardware issue seperti kerusakan NAND atau jalur data.

Solusi meliputi: force restart (tekan volume up, volume down, lalu tahan power), masuk ke recovery mode untuk restore, atau DFU mode untuk clean install iOS. Jika masalah hardware, perlu pengecekan dan perbaikan NAND atau upgrade storage.`
  },
  {
    id: 15,
    slug: 'iphone-kena-air-lumajang',
    title: 'iPhone Kena Air Lumajang - Water Damage Recovery',
    category: 'kerusakan',
    keywords: ['iphone kena air lumajang', 'iphone masuk air', 'service iphone water damage'],
    excerpt: 'Penanganan iPhone kena air di Lumajang. Jangan didiamkan, segera bawa untuk penanganan!',
    content: `iPhone kena air membutuhkan penanganan cepat untuk meminimalkan kerusakan. Semakin cepat ditangani, semakin besar kemungkinan iPhone bisa diselamatkan tanpa kerusakan permanen.

Langkah pertama saat iPhone kena air: JANGAN di-charge atau dinyalakan, keringkan bagian luar dengan kain, dan segera bawa ke service center. Memasukkan ke beras adalah MITOS dan tidak efektif.

Proses penanganan water damage di BSS.id: pembongkaran unit, pembersihan korosi dengan ultrasonic cleaner dan IPA, pengeringan dengan mesin pengering khusus, pengecekan kerusakan komponen, dan perbaikan/penggantian komponen yang rusak.`
  },
  {
    id: 16,
    slug: 'iphone-panas-lumajang',
    title: 'iPhone Panas Lumajang - Overheating & Solusinya',
    category: 'kerusakan',
    keywords: ['iphone panas lumajang', 'iphone overheat', 'iphone cepat panas'],
    excerpt: 'iPhone cepat panas atau overheat? Kenali penyebab dan dapatkan solusi di Lumajang.',
    content: `iPhone yang cepat panas atau overheat bisa menandakan masalah serius yang perlu segera ditangani. Panas berlebih dapat merusak baterai dan komponen internal lainnya.

Penyebab iPhone panas: baterai degradasi yang bekerja keras, IC power atau charging bermasalah, short circuit pada jalur tertentu, aplikasi yang berjalan di background terlalu berat, atau thermal paste pada prosesor yang kering.

Diagnosa menggunakan thermal camera untuk melihat titik panas (hotspot) pada logic board. Solusi tergantung penyebab: penggantian baterai, repair IC, perbaikan jalur short, atau pembersihan dan penggantian thermal paste.`
  },
  {
    id: 17,
    slug: 'iphone-layar-bergaris-lumajang',
    title: 'iPhone Layar Bergaris Lumajang - Penyebab & Perbaikan',
    category: 'kerusakan',
    keywords: ['iphone layar bergaris', 'lcd iphone bergaris', 'layar iphone ada garis'],
    excerpt: 'Layar iPhone bergaris vertikal atau horizontal? Ketahui penyebab dan opsi perbaikannya.',
    content: `Layar iPhone bergaris bisa berupa garis vertikal, horizontal, atau kombinasi keduanya. Garis-garis ini menandakan kerusakan pada panel LCD/OLED atau jalur data display.

Penyebab layar bergaris: kerusakan panel LCD/OLED akibat benturan atau tekanan, kerusakan pada jalur COF (Chip on Flex), konektor display yang kotor atau rusak, atau masalah pada IC display di logic board.

Solusi: jika kerusakan pada panel, perlu ganti LCD. Jika masalah pada konektor, cukup pembersihan atau repair konektor. Untuk kerusakan jalur COF atau IC display, diperlukan skill microsolder untuk perbaikannya.`
  },
  {
    id: 18,
    slug: 'iphone-green-screen-lumajang',
    title: 'iPhone Green Screen Lumajang - Repair Tanpa Ganti LCD',
    category: 'kerusakan',
    keywords: ['iphone green screen lumajang', 'layar iphone hijau', 'iphone 13 green screen'],
    excerpt: 'iPhone layar hijau (green screen)? Kami bisa repair tanpa ganti LCD untuk model tertentu.',
    content: `Green screen pada iPhone, terutama seri 13 Pro dan Pro Max, adalah masalah yang cukup umum. Layar tiba-tiba berubah menjadi hijau dan tidak menampilkan konten dengan benar.

Penyebab green screen: kerusakan pada jalur data display (terutama jalur DDIC), masalah pada IC display, kegagalan panel OLED, atau bug software pada iOS tertentu.

Di BSS.id Lumajang, kami menawarkan solusi repair green screen tanpa harus ganti LCD untuk kasus tertentu. Dengan teknik jumper jalur display, kami bisa memperbaiki jalur yang putus sehingga layar kembali normal. Ini jauh lebih hemat dibanding ganti LCD OLED yang harganya mahal.`
  },
  {
    id: 19,
    slug: 'iphone-ghost-touch-lumajang',
    title: 'iPhone Ghost Touch Lumajang - Layar Sentuh Sendiri',
    category: 'kerusakan',
    keywords: ['iphone ghost touch', 'layar iphone sentuh sendiri', 'touch screen iphone error'],
    excerpt: 'Layar iPhone merespon sentuhan padahal tidak disentuh? Ini solusi ghost touch di Lumajang.',
    content: `Ghost touch adalah kondisi dimana layar iPhone merespon input sentuhan padahal tidak ada yang menyentuhnya. Layar seperti disentuh hantu, membuka aplikasi sendiri, atau mengetik sendiri.

Penyebab ghost touch: kerusakan pada digitizer (lapisan sentuh), layar tertekan atau terpasang tidak rata, konektor display kotor atau rusak, masalah pada IC touch di logic board, atau screen protector yang tidak kompatibel.

Solusi: bersihkan layar dan konektor, lepas screen protector untuk tes, atau ganti LCD jika digitizer rusak. Untuk masalah IC touch, diperlukan perbaikan pada level microsolder di logic board.`
  },
  {
    id: 20,
    slug: 'iphone-face-id-rusak-lumajang',
    title: 'iPhone Face ID Rusak Lumajang - Repair Tanpa Ganti Modul',
    category: 'kerusakan',
    keywords: ['iphone face id rusak', 'face id tidak berfungsi', 'repair face id lumajang'],
    excerpt: 'Face ID iPhone tidak berfungsi? Kami bisa repair tanpa ganti modul TrueDepth yang mahal.',
    content: `Face ID adalah fitur keamanan canggih yang menggunakan sensor TrueDepth untuk pengenalan wajah. Kerusakan Face ID ditandai dengan pesan Move iPhone Higher/Lower atau Face ID tidak tersedia.

Komponen Face ID meliputi: Dot Projector (memproyeksikan 30.000 titik infrared), Flood Illuminator (pencahayaan infrared), dan IR Camera (menangkap pola titik). Kerusakan pada salah satu komponen menyebabkan Face ID gagal.

Di BSS.id, kami menawarkan repair Face ID tanpa harus ganti modul TrueDepth yang sangat mahal. Dengan teknik microsolder, kami bisa memindahkan chip enkripsi ke flex cable baru atau memperbaiki jalur yang rusak. Keberhasilan tergantung tingkat kerusakan komponen.`
  },
  {
    id: 21,
    slug: 'iphone-tidak-bisa-cas-lumajang',
    title: 'iPhone Tidak Bisa Cas Lumajang - Charging Problem Solution',
    category: 'kerusakan',
    keywords: ['iphone tidak bisa cas', 'iphone tidak bisa di charge', 'service charging iphone'],
    excerpt: 'iPhone tidak bisa di-charge atau cas lambat? Diagnosa dan perbaikan di Lumajang.',
    content: `iPhone tidak bisa cas adalah masalah umum yang bisa disebabkan berbagai faktor mulai dari yang sederhana hingga kompleks.

Penyebab tidak bisa cas: kabel atau adapter rusak, port charging kotor atau tersumbat kotoran, kerusakan pada port charging (lightning/USB-C), IC charger (Tristar/Hydra) rusak, atau masalah pada jalur charging di logic board.

Diagnosa dimulai dari yang sederhana: coba kabel dan adapter lain, bersihkan port charging dengan sikat halus. Jika masih bermasalah, perlu pengecekan lebih lanjut pada port charging dan IC charger. Penggantian port atau repair IC bisa menyelesaikan masalah.`
  },
  {
    id: 22,
    slug: 'iphone-speaker-rusak-lumajang',
    title: 'iPhone Speaker Rusak Lumajang - Tidak Ada Suara',
    category: 'kerusakan',
    keywords: ['iphone speaker rusak', 'iphone tidak ada suara', 'service speaker iphone'],
    excerpt: 'Speaker iPhone mati atau suara kecil? Perbaikan speaker dan audio IC di Lumajang.',
    content: `Masalah speaker iPhone bisa berupa tidak ada suara sama sekali, suara kecil/pecah, atau hanya bekerja di mode tertentu (speaker atau earpiece).

Penyebab speaker rusak: speaker fisik yang rusak (kotor, kena air, atau aus), masalah pada IC audio di logic board, jalur audio terputus, atau bug software yang mempengaruhi output audio.

Solusi tergantung diagnosa: pembersihan speaker jika hanya kotor, penggantian speaker jika rusak fisik, atau perbaikan IC audio jika masalah di logic board. Untuk iPhone 7 ke atas, masalah audio IC (loop disease) cukup umum dan memerlukan perbaikan microsolder.`
  },
  {
    id: 23,
    slug: 'iphone-mic-tidak-berfungsi-lumajang',
    title: 'iPhone Mic Tidak Berfungsi Lumajang - Suara Tidak Terdengar',
    category: 'kerusakan',
    keywords: ['iphone mic rusak', 'mic iphone tidak berfungsi', 'service microphone iphone'],
    excerpt: 'Lawan bicara tidak mendengar suara Anda? Perbaikan mic iPhone di Lumajang.',
    content: `iPhone memiliki beberapa microphone: mic utama di bawah (dekat port charging), mic depan (untuk speakerphone dan Siri), dan mic belakang (untuk video recording). Kerusakan pada mic tertentu mempengaruhi fungsi yang berbeda.

Gejala mic rusak: lawan bicara tidak mendengar saat telepon, Voice Memo tidak merekam suara, video tanpa audio, atau Siri tidak merespon perintah suara.

Penyebab: mic kotor atau tersumbat, kerusakan fisik pada mic, masalah pada flex cable yang menghubungkan mic, atau IC audio di logic board bermasalah. Solusi mulai dari pembersihan, penggantian mic/flex, hingga repair IC audio.`
  },
  {
    id: 24,
    slug: 'iphone-sinyal-hilang-lumajang',
    title: 'iPhone Sinyal Hilang Lumajang - No Service Solution',
    category: 'kerusakan',
    keywords: ['iphone sinyal hilang', 'iphone no service', 'iphone searching terus'],
    excerpt: 'iPhone menampilkan No Service atau Searching terus? Perbaikan baseband di Lumajang.',
    content: `iPhone menampilkan No Service, Searching terus, atau sinyal tidak stabil menandakan masalah pada sistem seluler perangkat.

Penyebab sinyal hilang: kartu SIM rusak atau tidak terpasang dengan benar, antena rusak atau konektor lepas, masalah software (perlu reset network settings), IC baseband atau baseband power management IC rusak, atau IMEI corrupt.

Diagnosa dimulai dari yang sederhana: cek SIM card, reset network settings, update iOS. Jika masih bermasalah, perlu pengecekan hardware pada antena dan logic board. Kerusakan IC baseband memerlukan skill microsolder tingkat lanjut untuk perbaikannya.`
  },
  {
    id: 25,
    slug: 'iphone-kamera-tidak-berfungsi-lumajang',
    title: 'iPhone Kamera Tidak Berfungsi Lumajang - Hitam atau Blur',
    category: 'kerusakan',
    keywords: ['iphone kamera rusak', 'kamera iphone hitam', 'kamera iphone blur'],
    excerpt: 'Kamera iPhone hitam, blur, atau tidak fokus? Service kamera iPhone di Lumajang.',
    content: `Masalah kamera iPhone bervariasi: layar hitam saat buka kamera, hasil foto blur/tidak fokus, flash tidak menyala, atau aplikasi kamera crash.

Penyebab kamera bermasalah: modul kamera rusak (akibat jatuh atau kena air), konektor kamera kotor atau lepas, OIS (Optical Image Stabilization) rusak, IC kamera bermasalah, atau bug software.

Solusi: pembersihan konektor jika kotor, penggantian modul kamera jika rusak fisik, repair konektor atau IC jika masalah di level logic board. Penting untuk menggunakan kamera original atau premium untuk menjaga kualitas foto dan kompatibilitas dengan fitur iOS.`
  },

  // === KATEGORI: PER MODEL IPHONE (26-40) ===
  {
    id: 26,
    slug: 'service-iphone-6-lumajang',
    title: 'Service iPhone 6/6S Lumajang - Model Klasik Tetap Dilayani',
    category: 'model',
    keywords: ['service iphone 6 lumajang', 'service iphone 6s lumajang', 'ganti lcd iphone 6'],
    excerpt: 'Service iPhone 6 dan 6S di Lumajang. Sparepart masih tersedia untuk model klasik ini.',
    content: `iPhone 6 dan 6S meskipun sudah berusia cukup tua, masih banyak digunakan dan kami tetap melayani perbaikannya. Sparepart untuk model ini masih tersedia dengan harga yang cukup terjangkau.

Masalah umum iPhone 6/6S: Touch Disease (IC touch bermasalah menyebabkan layar tidak responsif), baterai yang sudah degradasi parah, tombol home rusak, dan storage penuh karena kapasitas kecil.

Layanan tersedia: ganti LCD, ganti baterai, repair Touch Disease dengan jumper IC, ganti tombol home (dengan catatan Touch ID tidak berfungsi jika bukan tombol original), dan upgrade iOS ke versi terakhir yang didukung.`
  },
  {
    id: 27,
    slug: 'service-iphone-7-lumajang',
    title: 'Service iPhone 7/7 Plus Lumajang - Audio IC & Loop Disease',
    category: 'model',
    keywords: ['service iphone 7 lumajang', 'iphone 7 audio ic', 'iphone 7 loop disease'],
    excerpt: 'Service iPhone 7 dan 7 Plus di Lumajang. Spesialis repair Audio IC dan Loop Disease.',
    content: `iPhone 7 dan 7 Plus terkenal dengan masalah Audio IC atau Loop Disease. Kami spesialis menangani masalah ini dengan tingkat keberhasilan tinggi.

Gejala Loop Disease: iPhone booting lama sekali, Voice Memo greyed out, speaker/mic tidak berfungsi saat telepon, atau No Service setelah beberapa menit. Ini disebabkan kerusakan pada Audio IC (IC U3101 dan U3500) akibat design flaw.

Solusi: repair Audio IC dengan teknik jumper dan reballing. Proses memerlukan skill microsolder tingkat tinggi dan peralatan presisi. Kami juga melayani ganti LCD, baterai, dan home button untuk iPhone 7 series.`
  },
  {
    id: 28,
    slug: 'service-iphone-8-lumajang',
    title: 'Service iPhone 8/8 Plus Lumajang - Wireless Charging & Backglass',
    category: 'model',
    keywords: ['service iphone 8 lumajang', 'ganti kaca belakang iphone 8', 'wireless charging iphone 8'],
    excerpt: 'Service iPhone 8 dan 8 Plus di Lumajang termasuk ganti kaca belakang dengan laser.',
    content: `iPhone 8 dan 8 Plus adalah generasi pertama dengan kaca belakang untuk wireless charging. Sayangnya kaca ini mudah pecah saat jatuh.

Masalah umum iPhone 8 series: kaca belakang pecah, baterai yang sudah aus, masalah pada wireless charging coil, dan Touch ID yang rusak akibat penggantian layar tidak benar.

Layanan kami untuk iPhone 8: ganti kaca belakang dengan mesin laser (tanpa bongkar mesin), ganti LCD original atau premium, ganti baterai Standart atau Premium, repair wireless charging, dan kalibrasi True Tone setelah ganti LCD.`
  },
  {
    id: 29,
    slug: 'service-iphone-x-lumajang',
    title: 'Service iPhone X Lumajang - Face ID & OLED Display',
    category: 'model',
    keywords: ['service iphone x lumajang', 'ganti lcd iphone x', 'face id iphone x rusak'],
    excerpt: 'Service iPhone X di Lumajang. Repair Face ID dan ganti OLED display premium.',
    content: `iPhone X adalah revolusi desain Apple dengan layar OLED edge-to-edge dan Face ID. Perbaikannya memerlukan keahlian khusus karena kompleksitas desain.

Masalah umum iPhone X: layar OLED burn-in (bayangan permanen), ghost touch akibat flexgate, Face ID tidak berfungsi setelah jatuh, dan baterai yang cepat habis karena sudah tua.

Layanan untuk iPhone X: ganti OLED premium dengan kualitas setara original, repair Face ID (jika memungkinkan), ganti baterai dengan kapasitas baru, dan repair ghost touch dengan penggantian flex cable atau jumper.`
  },
  {
    id: 30,
    slug: 'service-iphone-xr-lumajang',
    title: 'Service iPhone XR Lumajang - LCD Liquid Retina',
    category: 'model',
    keywords: ['service iphone xr lumajang', 'ganti lcd iphone xr', 'baterai iphone xr'],
    excerpt: 'Service iPhone XR di Lumajang. Ganti LCD Liquid Retina dan baterai kapasitas besar.',
    content: `iPhone XR menggunakan layar LCD Liquid Retina, berbeda dengan seri X/XS yang OLED. Ini membuat biaya ganti LCD lebih terjangkau namun kualitas tetap baik.

Masalah umum iPhone XR: LCD pecah atau bergaris, baterai yang sudah aus (meski kapasitasnya cukup besar), dan masalah pada Face ID setelah jatuh atau terkena air.

Layanan untuk iPhone XR: ganti LCD original copotan atau premium (bukan Incell untuk hasil terbaik), ganti baterai Standart atau Premium, repair Face ID, dan ganti housing/frame jika bengkok atau rusak.`
  },
  {
    id: 31,
    slug: 'service-iphone-xs-lumajang',
    title: 'Service iPhone XS/XS Max Lumajang - Dual SIM & OLED',
    category: 'model',
    keywords: ['service iphone xs lumajang', 'service iphone xs max', 'ganti lcd xs max'],
    excerpt: 'Service iPhone XS dan XS Max di Lumajang. OLED display dan fitur dual SIM.',
    content: `iPhone XS dan XS Max adalah versi upgraded dari iPhone X dengan prosesor lebih kencang, dual SIM (eSIM + nano SIM), dan water resistance yang lebih baik.

Masalah umum iPhone XS series: charging issue setelah update iOS tertentu, OLED dengan gejala burn-in atau green tint, Face ID bermasalah, dan baterai yang sudah degradasi.

Layanan: ganti OLED premium dengan True Tone copy, ganti baterai Standart atau Premium, repair Face ID, dan repair charging problem (bisa IC atau jalur di logic board).`
  },
  {
    id: 32,
    slug: 'service-iphone-11-lumajang',
    title: 'Service iPhone 11 Lumajang - Dual Camera & Liquid Retina',
    category: 'model',
    keywords: ['service iphone 11 lumajang', 'ganti lcd iphone 11', 'baterai iphone 11'],
    excerpt: 'Service iPhone 11 di Lumajang. LCD Liquid Retina dan sistem kamera ganda.',
    content: `iPhone 11 adalah model populer dengan harga terjangkau, kamera ganda yang mumpuni, dan baterai yang tahan lama. Banyak pengguna di Lumajang yang masih menggunakan model ini.

Masalah umum iPhone 11: LCD pecah karena frame aluminium kurang protektif, masalah pada kamera (blur atau hitam), baterai yang mulai aus setelah 2-3 tahun penggunaan.

Layanan untuk iPhone 11: ganti LCD original atau Incell (lebih ekonomis), ganti kamera depan/belakang, ganti baterai Standart atau Premium, dan repair Face ID. Kami juga melayani ganti housing jika frame bengkok atau rusak parah.`
  },
  {
    id: 33,
    slug: 'service-iphone-11-pro-lumajang',
    title: 'Service iPhone 11 Pro/Pro Max Lumajang - Triple Camera OLED',
    category: 'model',
    keywords: ['service iphone 11 pro lumajang', 'service iphone 11 pro max', 'ganti lcd 11 pro'],
    excerpt: 'Service iPhone 11 Pro dan Pro Max di Lumajang. OLED Super Retina XDR dan triple camera.',
    content: `iPhone 11 Pro dan Pro Max adalah flagship 2019 dengan layar OLED Super Retina XDR dan sistem triple camera pertama di iPhone.

Masalah umum iPhone 11 Pro series: OLED dengan burn-in atau green tint setelah iOS update, masalah pada salah satu atau semua lensa kamera, baterai yang sudah degradasi, dan kaca belakang yang mudah pecah.

Layanan: ganti OLED premium dengan True Tone dan HDR support, ganti modul kamera (tersedia per lensa atau satu set), ganti baterai Standart atau Premium, dan ganti kaca belakang dengan laser.`
  },
  {
    id: 34,
    slug: 'service-iphone-12-lumajang',
    title: 'Service iPhone 12 Lumajang - MagSafe & Ceramic Shield',
    category: 'model',
    keywords: ['service iphone 12 lumajang', 'ganti lcd iphone 12', 'service iphone 12 mini'],
    excerpt: 'Service iPhone 12 series di Lumajang termasuk 12 Mini. OLED dan MagSafe support.',
    content: `iPhone 12 series memperkenalkan desain flat-edge, MagSafe, dan Ceramic Shield untuk proteksi layar lebih baik. Tersedia dalam 4 varian: 12 Mini, 12, 12 Pro, dan 12 Pro Max.

Masalah umum iPhone 12: masalah pada MagSafe charging, Face ID yang tidak berfungsi setelah service tidak benar, OLED dengan gejala flickering, dan baterai 12 Mini yang kecil cepat habis.

Layanan: ganti OLED original copotan atau premium, repair MagSafe coil, repair Face ID, ganti baterai, dan repair logic board untuk berbagai masalah (tidak cas, mati total, dll).`
  },
  {
    id: 35,
    slug: 'service-iphone-12-pro-lumajang',
    title: 'Service iPhone 12 Pro/Pro Max Lumajang - LiDAR Scanner',
    category: 'model',
    keywords: ['service iphone 12 pro lumajang', 'service iphone 12 pro max', 'lidar iphone 12 pro'],
    excerpt: 'Service iPhone 12 Pro dan Pro Max di Lumajang. LiDAR scanner dan ProRAW support.',
    content: `iPhone 12 Pro dan Pro Max adalah flagship dengan LiDAR scanner untuk AR dan portrait mode yang lebih akurat. Model Pro Max memiliki sensor kamera lebih besar.

Masalah umum iPhone 12 Pro series: LiDAR tidak berfungsi (mempengaruhi AR apps), masalah separasi pada logic board sandwich, OLED dengan green tint, dan charging port USB bermasalah.

Layanan: repair LiDAR module, repair logic board sandwich separation, ganti OLED premium, ganti baterai, dan ganti charging port. Untuk masalah sandwich board, diperlukan skill microsolder tingkat lanjut.`
  },
  {
    id: 36,
    slug: 'service-iphone-13-lumajang',
    title: 'Service iPhone 13 Lumajang - Cinematic Mode & Bigger Battery',
    category: 'model',
    keywords: ['service iphone 13 lumajang', 'ganti lcd iphone 13', 'baterai iphone 13'],
    excerpt: 'Service iPhone 13 series di Lumajang. Baterai lebih besar dan Face ID kompak.',
    content: `iPhone 13 series hadir dengan baterai lebih besar, notch lebih kecil, dan Cinematic Mode pada kamera. Design internal berubah signifikan dari generasi sebelumnya.

Masalah umum iPhone 13: Face ID tidak berfungsi setelah ganti LCD di tempat lain (karena chip Face ID dipindah), masalah green screen pada model Pro, dan baterai yang mulai aus.

Layanan: ganti OLED dengan transfer chip Face ID (agar Face ID tetap berfungsi), repair green screen tanpa ganti LCD, ganti baterai Standart atau Premium, dan repair berbagai masalah logic board.`
  },
  {
    id: 37,
    slug: 'service-iphone-13-pro-lumajang',
    title: 'Service iPhone 13 Pro/Pro Max Lumajang - ProMotion 120Hz',
    category: 'model',
    keywords: ['service iphone 13 pro lumajang', 'service iphone 13 pro max', 'green screen 13 pro'],
    excerpt: 'Service iPhone 13 Pro dan Pro Max di Lumajang. ProMotion display dan macro photography.',
    content: `iPhone 13 Pro dan Pro Max memperkenalkan ProMotion display 120Hz dan macro photography. Model ini memiliki masalah green screen yang cukup umum terjadi.

Masalah khas iPhone 13 Pro series: green screen (layar tiba-tiba hijau), Face ID tidak berfungsi setelah service, baterai degradasi, dan masalah pada telephoto lens.

Spesialisasi kami: repair green screen dengan teknik jumper tanpa ganti LCD (hemat biaya signifikan), transfer chip Face ID saat ganti LCD, ganti baterai, dan repair kamera telephoto.`
  },
  {
    id: 38,
    slug: 'service-iphone-14-lumajang',
    title: 'Service iPhone 14 Lumajang - Emergency SOS & Crash Detection',
    category: 'model',
    keywords: ['service iphone 14 lumajang', 'ganti lcd iphone 14', 'service iphone 14 plus'],
    excerpt: 'Service iPhone 14 dan 14 Plus di Lumajang. Desain baru memudahkan perbaikan.',
    content: `iPhone 14 dan 14 Plus memiliki redesign internal yang memudahkan perbaikan, terutama untuk penggantian kaca belakang. Apple akhirnya mendengar feedback tentang repairability.

Masalah iPhone 14: baterai yang health-nya turun lebih cepat dari ekspektasi, masalah pada Emergency SOS satellite (di area tertentu), dan layar yang pecah saat jatuh.

Layanan: ganti OLED original atau premium, ganti baterai Standart atau Premium, ganti kaca belakang (lebih mudah dari generasi sebelumnya), dan repair berbagai masalah logic board.`
  },
  {
    id: 39,
    slug: 'service-iphone-15-lumajang',
    title: 'Service iPhone 15 Lumajang - USB-C & Dynamic Island',
    category: 'model',
    keywords: ['service iphone 15 lumajang', 'service iphone 15 plus', 'ganti lcd iphone 15'],
    excerpt: 'Service iPhone 15 series di Lumajang. Port USB-C dan Dynamic Island untuk semua model.',
    content: `iPhone 15 series adalah transisi besar dengan port USB-C menggantikan Lightning, Dynamic Island untuk semua model, dan kamera 48MP di model standar.

Masalah awal iPhone 15: overheating pada beberapa unit, masalah pada USB-C port (karena pengguna belum terbiasa), dan layar yang sensitif terhadap goresan.

Layanan: ganti OLED original atau premium, ganti USB-C port, ganti baterai, repair logic board, dan ganti kaca depan/belakang. Kami sudah siap dengan sparepart untuk model terbaru ini.`
  },
  {
    id: 40,
    slug: 'service-iphone-16-lumajang',
    title: 'Service iPhone 16 Lumajang - Camera Control & A18 Chip',
    category: 'model',
    keywords: ['service iphone 16 lumajang', 'service iphone 16 pro', 'service iphone 16 pro max'],
    excerpt: 'Service iPhone 16 series di Lumajang. Model terbaru dengan Camera Control button.',
    content: `iPhone 16 series adalah model terbaru dengan Camera Control button, chip A18/A18 Pro, dan berbagai peningkatan kamera. Sebagai model baru, beberapa masalah mulai teridentifikasi.

Masalah awal iPhone 16: frozen screen secara random, responsivitas Camera Control yang kurang konsisten, dan beberapa laporan logic board failure dalam waktu penggunaan kurang dari 60 hari.

Layanan: Kami sudah siap melayani service iPhone 16 series termasuk ganti LCD, baterai, repair Camera Control, dan diagnosa masalah logic board. Sparepart terus kami update seiring ketersediaan di pasar.`
  },

  // === KATEGORI: KOMPONEN & TEKNIS (41-50) ===
  {
    id: 41,
    slug: 'ganti-ic-cas-iphone-lumajang',
    title: 'Ganti IC Cas iPhone Lumajang - Tristar & Hydra Repair',
    category: 'teknis',
    keywords: ['ganti ic cas iphone', 'ic tristar iphone', 'ic hydra iphone', 'iphone tidak cas'],
    excerpt: 'Repair IC charging iPhone (Tristar/Hydra) di Lumajang. Solusi iPhone tidak bisa cas.',
    content: `IC Cas atau IC Charger pada iPhone (Tristar pada model lama, Hydra pada model baru) mengatur komunikasi antara charger dan baterai. Kerusakan IC ini menyebabkan iPhone tidak bisa di-charge.

Gejala IC Cas rusak: tidak ada respon saat dicas, cas sangat lambat, hanya cas di kondisi mati, baterai stuck di persentase tertentu, atau iPhone panas saat dicas.

Penyebab IC Cas rusak: penggunaan charger non-original dengan tegangan tidak stabil, hubungan pendek akibat air atau kotoran di port, atau usia komponen. Repair melibatkan penggantian IC dengan teknik microsolder, memerlukan skill dan peralatan presisi.`
  },
  {
    id: 42,
    slug: 'repair-logic-board-iphone-lumajang',
    title: 'Repair Logic Board iPhone Lumajang - Level 3 Microsolder',
    category: 'teknis',
    keywords: ['repair logic board iphone', 'service mesin iphone', 'microsolder iphone lumajang'],
    excerpt: 'Repair logic board iPhone level microsolder di Lumajang. Solusi mati total dan short.',
    content: `Logic board adalah otak iPhone yang berisi prosesor, memori, dan berbagai IC penting. Kerusakan logic board menyebabkan berbagai masalah serius termasuk mati total.

Jenis kerusakan logic board: short circuit (konsumsi arus berlebih), IC rusak (power, charging, audio, baseband), jalur putus, atau komponen terbakar akibat tegangan berlebih.

Proses repair di BSS.id: diagnosa dengan power supply dan thermal camera untuk identifikasi masalah, analisis skematik untuk trace jalur, dan perbaikan dengan microsolder (penggantian IC, jumper jalur, atau reballing). Tingkat keberhasilan tergantung pada jenis dan tingkat kerusakan.`
  },
  {
    id: 43,
    slug: 'upgrade-storage-iphone-lumajang',
    title: 'Upgrade Storage iPhone Lumajang - 64GB ke 256GB/512GB',
    category: 'teknis',
    keywords: ['upgrade storage iphone', 'tambah memori iphone', 'upgrade nand iphone lumajang'],
    excerpt: 'Upgrade kapasitas storage iPhone dari 64GB ke 256GB atau 512GB di Lumajang.',
    content: `Kehabisan storage di iPhone 64GB? Tidak perlu beli iPhone baru. Kami bisa upgrade kapasitas storage dengan mengganti chip NAND Flash ke kapasitas lebih besar.

Proses upgrade storage: backup data, lepas chip NAND lama dengan mesin preheater, copy data syscfg ke NAND baru, pasang NAND baru dengan teknik reballing, dan restore iOS. Data bisa dipertahankan jika kondisi NAND lama masih bisa dibaca.

Upgrade yang tersedia: 64GB ke 128GB, 256GB, atau 512GB tergantung ketersediaan chip dan dukungan model iPhone. Tidak semua model bisa di-upgrade, konsultasikan dengan teknisi kami untuk cek kompatibilitas.`
  },
  {
    id: 44,
    slug: 'ganti-konektor-cas-iphone-lumajang',
    title: 'Ganti Konektor Cas iPhone Lumajang - Lightning & USB-C',
    category: 'teknis',
    keywords: ['ganti konektor cas iphone', 'ganti port charger iphone', 'lightning port rusak'],
    excerpt: 'Ganti konektor charging iPhone (Lightning/USB-C) di Lumajang. Solusi port longgar.',
    content: `Port charging iPhone (Lightning untuk model lama, USB-C untuk iPhone 15 ke atas) bisa rusak akibat penggunaan intensif, kotoran yang menumpuk, atau penggunaan kabel yang kasar.

Gejala port charging rusak: kabel tidak masuk sempurna, harus diposisikan tertentu baru bisa cas, cas terputus-putus, atau port terasa longgar.

Penggantian port charging relatif mudah karena komponen ini modular (bisa diganti tanpa microsolder pada kebanyakan model). Proses pengerjaan sekitar 30-60 menit. Port baru akan terasa kencang dan cas dengan stabil.`
  },
  {
    id: 45,
    slug: 'repair-baseband-iphone-lumajang',
    title: 'Repair Baseband iPhone Lumajang - No Service & IMEI Solution',
    category: 'teknis',
    keywords: ['repair baseband iphone', 'iphone no service', 'iphone imei hilang'],
    excerpt: 'Repair IC baseband iPhone di Lumajang. Solusi No Service dan IMEI tidak terbaca.',
    content: `IC Baseband mengatur koneksi seluler iPhone. Kerusakan IC ini menyebabkan iPhone menampilkan No Service, Searching terus, atau IMEI tidak terbaca (IMEI: N/A).

Penyebab kerusakan baseband: jatuh dengan benturan keras, water damage, atau kegagalan komponen seiring waktu. Pada model dengan desain sandwich board (iPhone X ke atas), masalah separasi board juga bisa menyebabkan gejala serupa.

Repair baseband adalah salah satu perbaikan tersulit karena kompleksitas IC dan enkripsi yang terlibat. Tidak semua kasus bisa diperbaiki, tapi kami akan melakukan diagnosa menyeluruh untuk menentukan kemungkinan keberhasilan sebelum pengerjaan.`
  },
  {
    id: 46,
    slug: 'ganti-flexibel-iphone-lumajang',
    title: 'Ganti Flexibel iPhone Lumajang - Charging, Volume, Power',
    category: 'teknis',
    keywords: ['ganti flex iphone', 'ganti flexible iphone', 'flex charging iphone'],
    excerpt: 'Ganti flex cable iPhone di Lumajang: charging flex, volume flex, power flex.',
    content: `Flex cable adalah kabel fleksibel yang menghubungkan berbagai komponen iPhone. Ada beberapa jenis: charging flex (port + mic + speaker bawah), volume flex (volume + silent switch), power flex (tombol power + flash), dan lainnya.

Gejala flex rusak tergantung jenisnya: charging flex rusak menyebabkan tidak bisa cas atau mic mati, volume flex rusak menyebabkan tombol volume tidak responsif, power flex rusak menyebabkan tombol power atau flash bermasalah.

Penggantian flex cable relatif straightforward karena komponen modular. Pengerjaan 30-60 menit tergantung model iPhone dan jenis flex yang diganti.`
  },
  {
    id: 47,
    slug: 'repair-touch-id-iphone-lumajang',
    title: 'Repair Touch ID iPhone Lumajang - Home Button Fingerprint',
    category: 'teknis',
    keywords: ['repair touch id iphone', 'touch id tidak berfungsi', 'home button iphone rusak'],
    excerpt: 'Repair Touch ID iPhone di Lumajang. Solusi fingerprint tidak berfungsi.',
    content: `Touch ID adalah fitur fingerprint pada iPhone 5S hingga iPhone 8 series dan iPhone SE. Sensor ini terintegrasi dengan Secure Enclave sehingga tidak bisa diganti dengan komponen sembarangan.

Masalah Touch ID: tidak bisa setup fingerprint, fingerprint tidak terdeteksi, atau tombol home tidak merespon sama sekali. Jika tombol home diganti dengan yang bukan original, Touch ID tidak akan berfungsi (hanya fungsi home button saja).

Solusi: jika kerusakan pada flex cable, repair dengan penggantian flex (Touch ID tetap berfungsi jika sensor tidak rusak). Jika sensor rusak, tidak bisa diperbaiki - hanya bisa diganti dengan tombol home tanpa Touch ID.`
  },
  {
    id: 48,
    slug: 'repair-true-tone-iphone-lumajang',
    title: 'Repair True Tone iPhone Lumajang - Kalibrasi Setelah Ganti LCD',
    category: 'teknis',
    keywords: ['repair true tone iphone', 'true tone hilang', 'kalibrasi true tone'],
    excerpt: 'Repair dan kalibrasi True Tone iPhone di Lumajang setelah penggantian LCD.',
    content: `True Tone adalah fitur yang menyesuaikan warna layar berdasarkan cahaya sekitar untuk tampilan yang lebih natural. Fitur ini sering hilang setelah penggantian LCD jika tidak dilakukan dengan benar.

Penyebab True Tone hilang: LCD diganti tanpa transfer data kalibrasi dari LCD lama, atau sensor ambient light tidak terpasang dengan benar.

Solusi: transfer data True Tone dari LCD lama ke LCD baru menggunakan programmer khusus, atau kalibrasi ulang menggunakan alat dan software khusus. Di BSS.id, teknisi mengecek apakah True Tone bisa dipindahkan untuk tipe kamu dan menjelaskannya sebelum pengerjaan.`
  },
  {
    id: 49,
    slug: 'service-macbook-lumajang',
    title: 'Service MacBook Lumajang - Keyboard, SSD, Logic Board',
    category: 'teknis',
    keywords: ['service macbook lumajang', 'ganti keyboard macbook', 'repair macbook lumajang'],
    excerpt: 'Service MacBook di Lumajang: keyboard butterfly, upgrade SSD, repair logic board.',
    content: `Selain iPhone, kami juga melayani service MacBook untuk berbagai masalah hardware dan software. Pengalaman dengan repair iPhone memberikan fondasi kuat untuk repair MacBook.

Masalah umum MacBook: keyboard butterfly yang sticky atau tidak responsif (MacBook 2016-2019), baterai mengembung, SSD yang penuh atau lambat, dan masalah logic board (tidak mau nyala, graphics glitch).

Layanan MacBook: ganti keyboard (termasuk tipe butterfly yang sulit), upgrade SSD ke kapasitas lebih besar, ganti baterai, repair logic board dengan microsolder, dan instalasi ulang macOS. Konsultasikan masalah MacBook Anda untuk diagnosa dan estimasi biaya.`
  },
  {
    id: 50,
    slug: 'service-ipad-lumajang',
    title: 'Service iPad Lumajang - LCD, Baterai, Charging Port',
    category: 'teknis',
    keywords: ['service ipad lumajang', 'ganti lcd ipad', 'ganti baterai ipad'],
    excerpt: 'Service iPad di Lumajang: ganti LCD, baterai, charging port, dan repair logic board.',
    content: `iPad memiliki konstruksi yang berbeda dari iPhone dengan layar yang direkatkan kuat ke body. Perbaikan iPad memerlukan kehati-hatian ekstra untuk menghindari kerusakan pada komponen lain.

Masalah umum iPad: layar pecah (LCD atau hanya kaca), baterai yang sudah aus dan cepat habis, charging port rusak, dan masalah logic board (mati total, restart sendiri).

Layanan iPad: ganti LCD/digitizer dengan proses pemanasan dan pembongkaran hati-hati, ganti baterai (perlu melepas layar terlebih dahulu), ganti charging port, dan repair logic board. Tersedia untuk berbagai model iPad dari iPad Mini hingga iPad Pro.`
  },
  // === KATEGORI: HARGA, MODEL BARU, DAN WILAYAH (20 Des 2026) ===
  {
    id: 51,
    slug: 'harga-service-iphone-lumajang-desember-2026',
    title: 'Harga Terbaru Service iPhone Lumajang Desember 2026: LCD, Baterai, Port, Backdoor',
    category: 'harga',
    tanggal: '2026-12-20',
    keywords: ['harga service iphone lumajang', 'harga ganti lcd iphone lumajang', 'harga ganti baterai iphone lumajang', 'harga ganti backdoor iphone lumajang', 'harga port charger iphone lumajang'],
    excerpt: 'Daftar harga terbaru BSS.id Lumajang per 20 Desember 2026 untuk ganti LCD, baterai, port charger, dan backdoor iPhone X sampai 16 Pro Max.',
    content: `Lumajang, 20 Desember 2026. BSS.id, tempat servis HP dan iPhone di Jl. Kapten Suwandak No.106 Lumajang, merilis daftar harga terbaru untuk empat servis iPhone yang paling sering dicari: ganti LCD, ganti baterai, ganti flexible port charger, dan ganti backdoor. Semua harga diambil dari pricelist toko dan sudah termasuk pemasangan.

## Harga ganti LCD iPhone

Standart bergaransi 7 hari, Premium dan OLED bergaransi 30 hari.

- **iPhone X:** Standart Rp525.000, Premium Rp675.000, OLED Rp975.000.
- **iPhone XR:** Standart Rp525.000, Premium Rp675.000, OLED Rp1.150.000.
- **iPhone XS:** Standart Rp475.000, Premium Rp625.000, OLED Rp825.000.
- **iPhone XS Max:** Standart Rp725.000, Premium Rp875.000, OLED Rp1.300.000.
- **iPhone 11:** Standart Rp475.000, Premium Rp625.000, OLED Rp925.000.
- **iPhone 11 Pro:** Standart Rp650.000, Premium Rp790.000, OLED Rp1.100.000.
- **iPhone 11 Pro Max:** Standart Rp775.000, Premium Rp950.000, OLED Rp1.425.000.
- **iPhone 12:** Standart Rp685.000, Premium Rp950.000, OLED Rp1.450.000.
- **iPhone 12 mini:** Standart Rp725.000, Premium Rp925.000, OLED Rp1.350.000.
- **iPhone 12 Pro:** Standart Rp715.000, Premium Rp925.000, OLED Rp1.425.000.
- **iPhone 12 Pro Max:** Standart Rp725.000, Premium Rp985.000, OLED Rp1.550.000.
- **iPhone 13:** Standart Rp775.000, Premium Rp1.050.000, OLED Rp1.550.000.
- **iPhone 13 mini:** Standart Rp725.000, Premium Rp925.000, OLED Rp1.175.000.
- **iPhone 13 Pro:** Standart Rp925.000, Premium Rp1.150.000, OLED Rp1.675.000.
- **iPhone 13 Pro Max:** Standart Rp875.000, Premium Rp1.250.000, OLED Rp2.250.000.
- **iPhone 14:** Standart Rp785.000, Premium Rp985.000, OLED Rp1.350.000.
- **iPhone 14 Plus:** Standart Rp875.000, Premium Rp985.000, OLED Rp1.550.000.
- **iPhone 14 Pro:** Standart Rp975.000, Premium Rp1.250.000, OLED Rp2.150.000.
- **iPhone 14 Pro Max:** Standart Rp1.150.000, Premium Rp1.350.000, OLED Rp2.350.000.
- **iPhone 15:** Standart Rp1.150.000, Premium Rp1.425.000, OLED Rp2.450.000.
- **iPhone 15 Pro:** Standart Rp1.150.000, Premium Rp1.450.000, OLED Rp2.550.000.
- **iPhone 15 Pro Max:** Standart Rp1.250.000, Premium Rp1.750.000, OLED Rp2.550.000.
- **iPhone 16:** Standart Rp1.475.000, Premium Rp1.975.000.
- **iPhone 16 Plus:** Standart Rp1.525.000, Premium Rp1.875.000, OLED Rp2.350.000.
- **iPhone 16 Pro Max:** Standart Rp2.750.000, Premium Rp5.250.000, OLED Rp7.250.000.

## Harga ganti baterai iPhone

Standart bergaransi 7 hari. Premium dan Original bergaransi lebih panjang; masa garansinya ditulis di nota. Pengerjaan sekitar 45 menit sampai 1,5 jam.

- **iPhone X:** Standart Rp325.000, Premium Rp385.000.
- **iPhone XR:** Standart Rp385.000, Premium Rp525.000.
- **iPhone XS:** Standart Rp370.000, Premium Rp420.000.
- **iPhone XS Max:** Standart Rp450.000, Premium Rp575.000.
- **iPhone 11:** Standart Rp410.000, Premium Rp575.000, Original Rp850.000.
- **iPhone 11 Pro:** Standart Rp440.000, Premium Rp585.000, Original Rp750.000.
- **iPhone 11 Pro Max:** Standart Rp550.000, Premium Rp675.000.
- **iPhone 12:** Standart Rp395.000, Premium Rp550.000.
- **iPhone 12 mini:** Standart Rp375.000, Premium Rp475.000.
- **iPhone 12 Pro:** Standart Rp395.000, Premium Rp470.000.
- **iPhone 12 Pro Max:** Standart Rp525.000, Premium Rp725.000.
- **iPhone 13:** Standart Rp425.000, Premium Rp550.000.
- **iPhone 13 mini:** Standart Rp425.000, Premium Rp550.000.
- **iPhone 13 Pro:** Standart Rp430.000, Premium Rp575.000.
- **iPhone 13 Pro Max:** Standart Rp625.000, Premium Rp825.000.
- **iPhone 14:** Standart Rp425.000, Premium Rp625.000.
- **iPhone 14 Plus:** Standart Rp400.000, Premium Rp450.000.
- **iPhone 14 Pro:** Standart Rp550.000, Premium Rp725.000.
- **iPhone 14 Pro Max:** Standart Rp650.000, Premium Rp825.000.
- **iPhone 15:** Standart Rp550.000, Premium Rp725.000, Original Rp1.100.000.
- **iPhone 15 Plus:** Standart Rp480.000, Premium Rp530.000.
- **iPhone 15 Pro:** Standart Rp550.000, Premium Rp750.000, Original Rp1.100.000.
- **iPhone 15 Pro Max:** Standart Rp650.000, Premium Rp850.000, Original Rp1.200.000.
- **iPhone 16 Plus:** Standart Rp1.200.000, Premium Rp1.250.000.
- **iPhone 16 Pro:** Standart Rp830.000, Premium Rp880.000.
- **iPhone 16 Pro Max:** Standart Rp1.200.000, Premium Rp1.250.000.

## Harga ganti flexible port charger iPhone

Untuk keluhan cas tidak masuk, harus digoyang, atau putus-sambung. Standart bergaransi 7 hari, Premium dan Original 30 hari.

- **iPhone X:** Standart Rp275.000, Premium Rp425.000.
- **iPhone XR:** Standart Rp285.000, Premium Rp395.000.
- **iPhone 11:** Standart Rp425.000, Original Rp625.000.
- **iPhone 11 Pro:** Standart Rp775.000, Original Rp975.000.
- **iPhone 11 Pro Max:** Standart Rp575.000, Original Rp725.000.
- **iPhone 12 Pro Max:** Standart Rp525.000, Original Rp850.000.
- **iPhone 13 Pro:** Standart Rp675.000, Original Rp850.000.
- **iPhone 13 Pro Max:** Standart Rp825.000, Original Rp1.150.000.

## Harga ganti backdoor (kaca belakang) iPhone

Standart bergaransi lem 7 hari, Premium 30 hari, Original 60 hari.

- **iPhone X:** Standart Rp250.000, Premium Rp385.000, Original Rp650.000.
- **iPhone 11:** Standart Rp285.000, Premium Rp425.000, Original Rp575.000.
- **iPhone 11 Pro:** Standart Rp350.000, Premium Rp475.000, Original Rp625.000.
- **iPhone 11 Pro Max:** Standart Rp375.000, Premium Rp575.000, Original Rp775.000.
- **iPhone 12:** Standart Rp375.000, Premium Rp525.000, Original Rp675.000.
- **iPhone 12 Pro:** Standart Rp375.000, Premium Rp525.000, Original Rp750.000.
- **iPhone 12 Pro Max:** Standart Rp375.000, Premium Rp550.000, Original Rp725.000.
- **iPhone 13:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.
- **iPhone 13 Pro:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.
- **iPhone 13 Pro Max:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.
- **iPhone 14:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.
- **iPhone 14 Pro:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.
- **iPhone 15:** Standart Rp425.000, Premium Rp625.000.

## Tipe yang belum ada di daftar

Untuk tipe lain, termasuk iPhone 16 Pro dan seri 17, harga disampaikan setelah teknisi mengecek dan memastikan stok part. Harga bisa berubah mengikuti harga part, jadi kirim tipe iPhone lewat WhatsApp untuk konfirmasi sebelum datang.

## Tentang BSS.id

BSS.id ada di Jl. Kapten Suwandak No.106, Lumajang, barat Indomaret Suwandak, dan buka Senin sampai Sabtu pukul 09.00 sampai 20.30 WIB. Selain empat servis di atas, BSS.id juga menerima iPhone mati total, restart sendiri, kena air, kamera, dan speaker. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939). Warga luar kota bisa melihat [daftar kecamatan yang dilayani](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 52,
    slug: 'harga-ganti-lcd-iphone-13-lumajang',
    title: 'Harga Ganti LCD iPhone 13 Series Lumajang Terbaru',
    category: 'model',
    tanggal: '2026-12-20',
    keywords: ['ganti lcd iphone 13 series lumajang', 'harga lcd iphone 13 series', 'ganti layar iphone 13 series lumajang'],
    excerpt: 'Harga ganti LCD iPhone 13 Series di BSS.id Lumajang: 13 mulai Rp775.000, 13 mini mulai Rp725.000. Pilihan Standart, Premium, OLED.',
    content: `iPhone 13, 13 mini, 13 Pro, dan 13 Pro Max masih banyak dipakai di Lumajang, dan layar retak termasuk kerusakan yang sering dialami seri ini.

## Harga ganti LCD iPhone 13 Series di BSS.id

Harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang dan lem:

- **iPhone 13:** Standart Rp775.000, Premium Rp1.050.000, OLED Rp1.550.000.
- **iPhone 13 mini:** Standart Rp725.000, Premium Rp925.000, OLED Rp1.175.000.
- **iPhone 13 Pro:** Standart Rp925.000, Premium Rp1.150.000, OLED Rp1.675.000.
- **iPhone 13 Pro Max:** Standart Rp875.000, Premium Rp1.250.000, OLED Rp2.250.000.

Standart bergaransi 7 hari dan cocok untuk yang ingin hemat. Premium memberi warna dan presisi lebih baik dengan garansi 30 hari. OLED memberi tampilan paling dekat dengan bawaan, juga bergaransi 30 hari.

## Tanda LCD perlu diganti

Layar retak, muncul garis, bercak hitam atau hijau, berkedip, sentuhan tidak merespons atau bergerak sendiri. Kalau gambar masih tampil tapi sentuhan bermasalah, teknisi akan mengecek dulu apakah masalahnya di layar atau di mesin.

## Proses dan lama pengerjaan

Ganti LCD umumnya bisa ditunggu bila part tersedia. Setelah pemasangan, sentuhan, Face ID, dan kamera depan diuji di depan kamu. Untuk tipe yang mendukung, teknisi akan menjelaskan soal True Tone sebelum pengerjaan.

Harga semua tipe ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). BSS.id ada di Jl. Kapten Suwandak No.106, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. [Buka di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 53,
    slug: 'harga-ganti-lcd-iphone-14-lumajang',
    title: 'Harga Ganti LCD iPhone 14 Series Lumajang Terbaru',
    category: 'model',
    tanggal: '2026-12-20',
    keywords: ['ganti lcd iphone 14 series lumajang', 'harga lcd iphone 14 series', 'ganti layar iphone 14 series lumajang'],
    excerpt: 'Harga ganti LCD iPhone 14 Series di BSS.id Lumajang: 14 mulai Rp785.000, 14 Plus mulai Rp875.000. Pilihan Standart, Premium, OLED.',
    content: `Seri iPhone 14 memakai layar OLED di semua tipenya, termasuk 14 dan 14 Plus. Di BSS.id kamu bisa memilih kualitas Standart, Premium, atau OLED sesuai anggaran.

## Harga ganti LCD iPhone 14 Series di BSS.id

Harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang dan lem:

- **iPhone 14:** Standart Rp785.000, Premium Rp985.000, OLED Rp1.350.000.
- **iPhone 14 Plus:** Standart Rp875.000, Premium Rp985.000, OLED Rp1.550.000.
- **iPhone 14 Pro:** Standart Rp975.000, Premium Rp1.250.000, OLED Rp2.150.000.
- **iPhone 14 Pro Max:** Standart Rp1.150.000, Premium Rp1.350.000, OLED Rp2.350.000.

Standart bergaransi 7 hari dan cocok untuk yang ingin hemat. Premium memberi warna dan presisi lebih baik dengan garansi 30 hari. OLED memberi tampilan paling dekat dengan bawaan, juga bergaransi 30 hari.

## Tanda LCD perlu diganti

Layar retak, muncul garis, bercak hitam atau hijau, berkedip, sentuhan tidak merespons atau bergerak sendiri. Kalau gambar masih tampil tapi sentuhan bermasalah, teknisi akan mengecek dulu apakah masalahnya di layar atau di mesin.

## Proses dan lama pengerjaan

Ganti LCD umumnya bisa ditunggu bila part tersedia. Setelah pemasangan, sentuhan, Face ID, dan kamera depan diuji di depan kamu. Untuk tipe yang mendukung, teknisi akan menjelaskan soal True Tone sebelum pengerjaan.

Harga semua tipe ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). BSS.id ada di Jl. Kapten Suwandak No.106, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. [Buka di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 54,
    slug: 'harga-ganti-lcd-iphone-15-lumajang',
    title: 'Harga Ganti LCD iPhone 15 Series Lumajang Terbaru',
    category: 'model',
    tanggal: '2026-12-20',
    keywords: ['ganti lcd iphone 15 series lumajang', 'harga lcd iphone 15 series', 'ganti layar iphone 15 series lumajang'],
    excerpt: 'Harga ganti LCD iPhone 15 Series di BSS.id Lumajang: 15 mulai Rp1.150.000, 15 Pro mulai Rp1.150.000. Pilihan Standart, Premium, OLED.',
    content: `iPhone 15 masih tergolong baru, jadi banyak pemiliknya ingin layar pengganti yang tampilannya dekat dengan bawaan. Berikut pilihan dan harganya di BSS.id.

## Harga ganti LCD iPhone 15 Series di BSS.id

Harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang dan lem:

- **iPhone 15:** Standart Rp1.150.000, Premium Rp1.425.000, OLED Rp2.450.000.
- **iPhone 15 Pro:** Standart Rp1.150.000, Premium Rp1.450.000, OLED Rp2.550.000.
- **iPhone 15 Pro Max:** Standart Rp1.250.000, Premium Rp1.750.000, OLED Rp2.550.000.

Standart bergaransi 7 hari dan cocok untuk yang ingin hemat. Premium memberi warna dan presisi lebih baik dengan garansi 30 hari. OLED memberi tampilan paling dekat dengan bawaan, juga bergaransi 30 hari.

## Tanda LCD perlu diganti

Layar retak, muncul garis, bercak hitam atau hijau, berkedip, sentuhan tidak merespons atau bergerak sendiri. Kalau gambar masih tampil tapi sentuhan bermasalah, teknisi akan mengecek dulu apakah masalahnya di layar atau di mesin.

## Proses dan lama pengerjaan

Ganti LCD umumnya bisa ditunggu bila part tersedia. Setelah pemasangan, sentuhan, Face ID, dan kamera depan diuji di depan kamu. Untuk tipe yang mendukung, teknisi akan menjelaskan soal True Tone sebelum pengerjaan.

Harga semua tipe ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). BSS.id ada di Jl. Kapten Suwandak No.106, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. [Buka di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 55,
    slug: 'harga-ganti-lcd-iphone-16-lumajang',
    title: 'Harga Ganti LCD iPhone 16 Series Lumajang Terbaru',
    category: 'model',
    tanggal: '2026-12-20',
    keywords: ['ganti lcd iphone 16 series lumajang', 'harga lcd iphone 16 series', 'ganti layar iphone 16 series lumajang'],
    excerpt: 'Harga ganti LCD iPhone 16 Series di BSS.id Lumajang: 16 mulai Rp1.475.000, 16 Plus mulai Rp1.525.000. Pilihan Standart, Premium, OLED.',
    content: `Untuk iPhone 16, 16 Plus, dan 16 Pro Max, BSS.id sudah punya harga ganti LCD. Untuk iPhone 16 Pro, harga disampaikan setelah teknisi memastikan stok part.

## Harga ganti LCD iPhone 16 Series di BSS.id

Harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang dan lem:

- **iPhone 16:** Standart Rp1.475.000, Premium Rp1.975.000.
- **iPhone 16 Plus:** Standart Rp1.525.000, Premium Rp1.875.000, OLED Rp2.350.000.
- **iPhone 16 Pro Max:** Standart Rp2.750.000, Premium Rp5.250.000, OLED Rp7.250.000.

Standart bergaransi 7 hari dan cocok untuk yang ingin hemat. Premium memberi warna dan presisi lebih baik dengan garansi 30 hari. OLED memberi tampilan paling dekat dengan bawaan, juga bergaransi 30 hari.

## Tanda LCD perlu diganti

Layar retak, muncul garis, bercak hitam atau hijau, berkedip, sentuhan tidak merespons atau bergerak sendiri. Kalau gambar masih tampil tapi sentuhan bermasalah, teknisi akan mengecek dulu apakah masalahnya di layar atau di mesin.

## Proses dan lama pengerjaan

Ganti LCD umumnya bisa ditunggu bila part tersedia. Setelah pemasangan, sentuhan, Face ID, dan kamera depan diuji di depan kamu. Untuk tipe yang mendukung, teknisi akan menjelaskan soal True Tone sebelum pengerjaan.

Harga semua tipe ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). BSS.id ada di Jl. Kapten Suwandak No.106, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. [Buka di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 56,
    slug: 'harga-ganti-baterai-iphone-11-12-lumajang',
    title: 'Harga Ganti Baterai iPhone 11 dan 12 Lumajang Terbaru',
    category: 'model',
    tanggal: '2026-12-20',
    keywords: ['ganti baterai iphone 11 dan 12 lumajang', 'harga baterai iphone 11 dan 12', 'baterai iphone 11 dan 12 drop'],
    excerpt: 'Harga ganti baterai iPhone 11 dan 12 di BSS.id Lumajang, kualitas Standart dan Premium, bisa ditunggu sekitar 45 menit sampai 1,5 jam.',
    content: `iPhone 11 dan 12 sudah berumur beberapa tahun, jadi banyak yang kesehatan baterainya sudah di bawah 80%. Ganti baterai membuat iPhone lama kembali awet dipakai seharian.

## Harga ganti baterai iPhone 11 dan 12 di BSS.id

Harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang:

- **iPhone 11:** Standart Rp410.000, Premium Rp575.000, Original Rp850.000.
- **iPhone 11 Pro:** Standart Rp440.000, Premium Rp585.000, Original Rp750.000.
- **iPhone 11 Pro Max:** Standart Rp550.000, Premium Rp675.000.
- **iPhone 12:** Standart Rp395.000, Premium Rp550.000.
- **iPhone 12 mini:** Standart Rp375.000, Premium Rp475.000.
- **iPhone 12 Pro:** Standart Rp395.000, Premium Rp470.000.
- **iPhone 12 Pro Max:** Standart Rp525.000, Premium Rp725.000.

Standart bergaransi 7 hari. Premium dan Original bergaransi lebih panjang, dan masa garansinya ditulis di nota.

## Kapan baterai perlu diganti?

Cek di Pengaturan, Baterai, Kesehatan Baterai. Kalau kapasitas maksimum di bawah 80%, iPhone mati sendiri padahal persentase masih ada, cepat habis, atau baterai menggembung sampai layar terangkat, sebaiknya segera diganti.

## Lama pengerjaan

Ganti baterai sekitar 45 menit sampai 1,5 jam dan bisa ditunggu di toko. Teknisi juga mengecek arus pengisian supaya masalahnya memang di baterai, bukan di IC pengisian.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 57,
    slug: 'harga-ganti-baterai-iphone-16-lumajang',
    title: 'Harga Ganti Baterai iPhone 16 Lumajang Terbaru',
    category: 'model',
    tanggal: '2026-12-20',
    keywords: ['ganti baterai iphone 16 lumajang', 'harga baterai iphone 16', 'baterai iphone 16 drop'],
    excerpt: 'Harga ganti baterai iPhone 16 di BSS.id Lumajang, kualitas Standart dan Premium, bisa ditunggu sekitar 45 menit sampai 1,5 jam.',
    content: `Baterai iPhone 16 Plus, 16 Pro, dan 16 Pro Max sudah tersedia di BSS.id. Untuk iPhone 16 reguler, harga disampaikan setelah teknisi memastikan stok part.

## Harga ganti baterai iPhone 16 di BSS.id

Harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang:

- **iPhone 16 Plus:** Standart Rp1.200.000, Premium Rp1.250.000.
- **iPhone 16 Pro:** Standart Rp830.000, Premium Rp880.000.
- **iPhone 16 Pro Max:** Standart Rp1.200.000, Premium Rp1.250.000.

Standart bergaransi 7 hari. Premium dan Original bergaransi lebih panjang, dan masa garansinya ditulis di nota.

## Kapan baterai perlu diganti?

Cek di Pengaturan, Baterai, Kesehatan Baterai. Kalau kapasitas maksimum di bawah 80%, iPhone mati sendiri padahal persentase masih ada, cepat habis, atau baterai menggembung sampai layar terangkat, sebaiknya segera diganti.

## Lama pengerjaan

Ganti baterai sekitar 45 menit sampai 1,5 jam dan bisa ditunggu di toko. Teknisi juga mengecek arus pengisian supaya masalahnya memang di baterai, bukan di IC pengisian.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 58,
    slug: 'ganti-backdoor-iphone-lumajang',
    title: 'Ganti Backdoor iPhone Lumajang: Harga Kaca Belakang Terbaru',
    category: 'layanan',
    tanggal: '2026-12-20',
    keywords: ['ganti backdoor iphone lumajang', 'ganti kaca belakang iphone lumajang', 'harga backdoor iphone'],
    excerpt: 'Harga ganti backdoor atau kaca belakang iPhone di BSS.id Lumajang, pilihan Standart, Premium, dan Original.',
    content: `Kaca belakang iPhone yang retak bukan cuma soal tampilan. Retakan bisa melebar, serpihannya melukai tangan, dan celahnya membuka jalan untuk debu dan air. BSS.id menyediakan ganti backdoor dengan tiga pilihan kualitas.

## Harga ganti backdoor iPhone

Harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang:

- **iPhone X:** Standart Rp250.000, Premium Rp385.000, Original Rp650.000.
- **iPhone 11:** Standart Rp285.000, Premium Rp425.000, Original Rp575.000.
- **iPhone 11 Pro:** Standart Rp350.000, Premium Rp475.000, Original Rp625.000.
- **iPhone 11 Pro Max:** Standart Rp375.000, Premium Rp575.000, Original Rp775.000.
- **iPhone 12:** Standart Rp375.000, Premium Rp525.000, Original Rp675.000.
- **iPhone 12 Pro:** Standart Rp375.000, Premium Rp525.000, Original Rp750.000.
- **iPhone 12 Pro Max:** Standart Rp375.000, Premium Rp550.000, Original Rp725.000.
- **iPhone 13:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.
- **iPhone 13 Pro:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.
- **iPhone 13 Pro Max:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.
- **iPhone 14:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.
- **iPhone 14 Pro:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.
- **iPhone 15:** Standart Rp425.000, Premium Rp625.000.

Standart bergaransi lem 7 hari, Premium 30 hari, dan Original 60 hari.

## Lama pengerjaan

Ganti backdoor dikerjakan dengan teliti, sekitar 2 sampai 4 jam tergantung kualitas yang dipilih. iPhone bisa dititip dan diambil di hari yang sama.

Harga servis lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 59,
    slug: 'ganti-flexible-port-charger-iphone-lumajang',
    title: 'Ganti Flexible Port Charger iPhone Lumajang: Cas Harus Digoyang?',
    category: 'layanan',
    tanggal: '2026-12-20',
    keywords: ['ganti flexible port charger iphone lumajang', 'iphone tidak bisa dicas lumajang', 'ganti port cas iphone'],
    excerpt: 'iPhone harus digoyang saat dicas? Harga ganti flexible port charger iPhone di BSS.id Lumajang, Standart dan Original.',
    content: `Kalau kabel harus digoyang supaya iPhone mengisi, cas sering putus-sambung, atau mic bawah ikut bermasalah, kemungkinan flexible port charger perlu diganti. Sebelum ganti, teknisi akan membersihkan lubang cas dulu, karena kotoran sering jadi penyebabnya.

## Harga ganti flexible port charger iPhone

Harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang:

- **iPhone X:** Standart Rp275.000, Premium Rp425.000.
- **iPhone XR:** Standart Rp285.000, Premium Rp395.000.
- **iPhone 11:** Standart Rp425.000, Original Rp625.000.
- **iPhone 11 Pro:** Standart Rp775.000, Original Rp975.000.
- **iPhone 11 Pro Max:** Standart Rp575.000, Original Rp725.000.
- **iPhone 12 Pro Max:** Standart Rp525.000, Original Rp850.000.
- **iPhone 13 Pro:** Standart Rp675.000, Original Rp850.000.
- **iPhone 13 Pro Max:** Standart Rp825.000, Original Rp1.150.000.

Standart bergaransi 7 hari, Premium dan Original 30 hari. Mic bawah ikut dicek setelah pemasangan. Untuk tipe lain, harga disampaikan setelah pengecekan.

## Port atau IC pengisian?

Kalau port sudah diganti tapi iPhone tetap tidak mengisi, masalahnya bisa di IC pengisian di mesin. Teknisi akan menjelaskan hasil cek dan harganya sebelum dikerjakan.

Harga servis lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 60,
    slug: 'service-iphone-17-lumajang',
    title: 'Service iPhone 17 Lumajang: 17, Air, 17 Pro, dan 17 Pro Max',
    category: 'model',
    tanggal: '2026-12-20',
    keywords: ['service iphone 17 lumajang', 'service iphone 17 pro max lumajang', 'service iphone air lumajang'],
    excerpt: 'BSS.id Lumajang menerima servis iPhone 17, iPhone Air, 17 Pro, dan 17 Pro Max. Harga disampaikan setelah pengecekan.',
    content: `Seri iPhone 17, termasuk iPhone Air, 17 Pro, dan 17 Pro Max, juga bisa dibawa ke BSS.id Lumajang. Karena seri ini masih baru, harga part belum masuk daftar harga tetap kami.

## Apa saja yang bisa dikerjakan?

Layar retak atau bergaris, baterai, port charger, kaca belakang, kamera, sampai kendala mesin seperti mati total atau restart sendiri. Teknisi mengecek dulu, lalu menyampaikan penyebab, pilihan part, dan harganya sebelum dikerjakan.

## Masih ada garansi Apple?

Kalau iPhone kamu masih dalam garansi resmi dan kerusakannya tercakup, cek dulu ke layanan resmi Apple. Pembongkaran di luar layanan resmi bisa memengaruhi garansi tersebut. Teknisi kami akan mengingatkan sebelum mulai.

## Cara tanya harga

Kirim tipe dan foto kerusakan lewat WhatsApp. BSS.id ada di Jl. Kapten Suwandak No.106, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. [Buka di Google Maps](https://maps.google.com/maps?cid=12017030596956152939). Harga seri lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026).`
  },
  {
    id: 61,
    slug: 'service-iphone-kecamatan-lumajang',
    title: 'Service iPhone di 21 Kecamatan Lumajang: Jarak dan Harga ke BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone kecamatan lumajang', 'service iphone terdekat lumajang', 'servis iphone kabupaten lumajang'],
    excerpt: 'Daftar 21 kecamatan di Kabupaten Lumajang dengan jarak ke BSS.id dan contoh harga servis iPhone.',
    content: `BSS.id di Jl. Kapten Suwandak No.106, Lumajang melayani servis iPhone untuk warga 21 kecamatan di Kabupaten Lumajang. Pilih kecamatan kamu untuk melihat jarak ke toko dan contoh harga.

## Kota dan sekitarnya

- [Kota Lumajang](/articles/service-iphone-kota-lumajang): di tengah kota.
- [Sumbersuko](/articles/service-iphone-sumbersuko-lumajang): sekitar 3 km garis lurus.
- [Tekung](/articles/service-iphone-tekung-lumajang): sekitar 3 km garis lurus.
- [Sukodono](/articles/service-iphone-sukodono-lumajang): sekitar 4 km garis lurus.

## Utara

- [Kedungjajang](/articles/service-iphone-kedungjajang-lumajang): sekitar 8 km garis lurus.
- [Klakah](/articles/service-iphone-klakah-lumajang): sekitar 16 km garis lurus.
- [Ranuyoso](/articles/service-iphone-ranuyoso-lumajang): sekitar 21 km garis lurus.
- [Randuagung](/articles/service-iphone-randuagung-lumajang): sekitar 12 km garis lurus.

## Timur dan tenggara

- [Jatiroto](/articles/service-iphone-jatiroto-lumajang): sekitar 15 km garis lurus.
- [Rowokangkung](/articles/service-iphone-rowokangkung-lumajang): sekitar 14 km garis lurus.
- [Yosowilangun](/articles/service-iphone-yosowilangun-lumajang): sekitar 13 km garis lurus.
- [Kunir](/articles/service-iphone-kunir-lumajang): sekitar 9 km garis lurus.

## Selatan dan barat daya

- [Tempeh](/articles/service-iphone-tempeh-lumajang): sekitar 10 km garis lurus.
- [Pasirian](/articles/service-iphone-pasirian-lumajang): sekitar 16 km garis lurus.
- [Candipuro](/articles/service-iphone-candipuro-lumajang): sekitar 17 km garis lurus.
- [Pronojiwo](/articles/service-iphone-pronojiwo-lumajang): sekitar 27 km garis lurus.
- [Tempursari](/articles/service-iphone-tempursari-lumajang): sekitar 36 km garis lurus.

## Barat dan barat laut

- [Padang](/articles/service-iphone-padang-lumajang): sekitar 9 km garis lurus.
- [Gucialit](/articles/service-iphone-gucialit-lumajang): sekitar 15 km garis lurus.
- [Senduro](/articles/service-iphone-senduro-lumajang): sekitar 17 km garis lurus.
- [Pasrujambe](/articles/service-iphone-pasrujambe-lumajang): sekitar 16 km garis lurus.

## Sebelum berangkat

Kirim tipe iPhone dan keluhan lewat WhatsApp supaya part bisa disiapkan. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939). Harga lengkap ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026).`
  },
  {
    id: 62,
    slug: 'service-iphone-kota-lumajang',
    title: 'Service iPhone Kota Lumajang: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone kota lumajang', 'ganti lcd iphone kota lumajang', 'ganti baterai iphone kota lumajang', 'servis iphone terdekat kota lumajang'],
    excerpt: 'Servis iPhone untuk warga Kota Lumajang di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Toko ada di tengah kota, jadi iPhone bisa ditunggu di toko atau dititip pagi lalu diambil sore. BSS.id melayani servis iPhone untuk warga Kota Lumajang: ganti LCD, baterai, flexible port charger, backdoor, sampai iPhone mati total.

## Rute dari Kota Lumajang ke toko

BSS.id ada di Kecamatan Lumajang sendiri, di Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Harga servis iPhone dari Kota Lumajang

Harga di bawah dari pricelist toko per 20 Desember 2026, sudah termasuk biaya pasang:

- **Ganti LCD iPhone 14:** Standart Rp785.000, Premium Rp985.000, OLED Rp1.350.000.
- **Ganti baterai iPhone 12 Pro:** Standart Rp395.000, Premium Rp470.000.
- **Ganti flexible port charger iPhone XR:** Standart Rp285.000, Premium Rp395.000.
- **Ganti backdoor iPhone 13:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Berapa lama pengerjaannya?

Ganti baterai umumnya 45 menit sampai 1,5 jam. Ganti LCD dan port charger juga bisa ditunggu kalau part tersedia. Ganti backdoor butuh beberapa jam, jadi iPhone bisa dititip dan diambil kemudian.

## Selain ganti part

Bukan cuma ganti part. iPhone yang mati total, restart sendiri, atau kena air juga bisa dicek, dan harga disampaikan sebelum dikerjakan.

Kecamatan tetangga: [Sumbersuko](/articles/service-iphone-sumbersuko-lumajang) dan [Tekung](/articles/service-iphone-tekung-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 63,
    slug: 'service-iphone-sumbersuko-lumajang',
    title: 'Service iPhone Sumbersuko: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone sumbersuko', 'ganti lcd iphone sumbersuko', 'ganti baterai iphone sumbersuko', 'servis iphone terdekat sumbersuko'],
    excerpt: 'Servis iPhone untuk warga Sumbersuko di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Sumbersuko bersebelahan dengan kota, jadi servis iPhone bisa sekalian saat ada urusan di Lumajang. Layar retak, baterai boros, cas harus digoyang, atau kaca belakang pecah, semuanya bisa dikerjakan di BSS.id untuk warga Sumbersuko.

## Jarak Sumbersuko ke BSS.id

Dari pusat Kecamatan Sumbersuko, BSS.id ada di arah timur laut, sekitar 3 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Daftar harga untuk warga Sumbersuko

Contoh harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang:

- **Ganti LCD iPhone 12 Pro:** Standart Rp715.000, Premium Rp925.000, OLED Rp1.425.000.
- **Ganti baterai iPhone 11:** Standart Rp410.000, Premium Rp575.000.
- **Ganti flexible port charger iPhone 11:** Standart Rp425.000, Original Rp625.000.
- **Ganti backdoor iPhone 12:** Standart Rp375.000, Premium Rp525.000, Original Rp675.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu di toko?

Baterai selesai sekitar 45 menit sampai 1,5 jam, jadi bisa ditunggu di toko. LCD dan port charger juga bisa ditunggu bila part ready. Backdoor memakan beberapa jam, lebih enak dititip.

## Kendala iPhone lainnya

Kendala lain seperti speaker pelan, kamera buram, Face ID mati, atau iPhone bootloop juga diterima. Teknisi menjelaskan penyebab dan biayanya dulu.

Kecamatan tetangga: [Kota Lumajang](/articles/service-iphone-kota-lumajang) dan [Tekung](/articles/service-iphone-tekung-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 64,
    slug: 'service-iphone-tekung-lumajang',
    title: 'Service iPhone Tekung: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone tekung', 'ganti lcd iphone tekung', 'ganti baterai iphone tekung', 'servis iphone terdekat tekung'],
    excerpt: 'Servis iPhone untuk warga Tekung di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Tekung dekat dengan toko, cocok untuk ganti baterai yang bisa ditunggu. Untuk warga Tekung, servis iPhone bisa di BSS.id, dari ganti LCD dan baterai sampai perbaikan mesin yang mati total.

## Berapa jauh dari Tekung ke BSS.id?

Dari pusat Kecamatan Tekung, BSS.id ada di arah barat laut, sekitar 3 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Berapa harga servis iPhone untuk warga Tekung?

Ini beberapa tipe yang sering ditanyakan, dengan harga pricelist BSS per 20 Desember 2026 termasuk pasang:

- **Ganti LCD iPhone 15:** Standart Rp1.150.000, Premium Rp1.425.000, OLED Rp2.450.000.
- **Ganti baterai iPhone 13:** Standart Rp425.000, Premium Rp550.000.
- **Ganti flexible port charger iPhone 13 Pro:** Standart Rp675.000, Original Rp850.000.
- **Ganti backdoor iPhone 14:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu?

Kalau part tersedia, LCD dan port charger bisa ditunggu. Baterai sekitar 45 menit sampai 1,5 jam. Untuk backdoor, siapkan waktu beberapa jam atau titip saja.

## Kerusakan lain juga diterima

iPhone mati total, restart sendiri, bootloop, kena air, speaker, kamera, dan Face ID juga kami terima. Teknisi mengecek dulu, lalu menyampaikan penyebab dan harganya sebelum dikerjakan.

Kecamatan tetangga: [Kota Lumajang](/articles/service-iphone-kota-lumajang) dan [Sumbersuko](/articles/service-iphone-sumbersuko-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 65,
    slug: 'service-iphone-sukodono-lumajang',
    title: 'Service iPhone Sukodono: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone sukodono', 'ganti lcd iphone sukodono', 'ganti baterai iphone sukodono', 'servis iphone terdekat sukodono'],
    excerpt: 'Servis iPhone untuk warga Sukodono di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Sukodono ada di utara kota. Kalau iPhone tiba-tiba mati, bisa langsung dibawa untuk dicek hari itu. BSS.id melayani servis iPhone untuk warga Sukodono: ganti LCD, baterai, flexible port charger, backdoor, sampai iPhone mati total.

## Rute dari Sukodono ke toko

Dari pusat Kecamatan Sukodono, BSS.id ada di arah selatan, sekitar 4 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Harga servis iPhone dari Sukodono

Harga di bawah dari pricelist toko per 20 Desember 2026, sudah termasuk biaya pasang:

- **Ganti LCD iPhone 11:** Standart Rp475.000, Premium Rp625.000, OLED Rp925.000.
- **Ganti baterai iPhone 14:** Standart Rp425.000, Premium Rp625.000.
- **Ganti flexible port charger iPhone 11 Pro Max:** Standart Rp575.000, Original Rp725.000.
- **Ganti backdoor iPhone 11:** Standart Rp285.000, Premium Rp425.000, Original Rp575.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Berapa lama pengerjaannya?

Ganti baterai umumnya 45 menit sampai 1,5 jam. Ganti LCD dan port charger juga bisa ditunggu kalau part tersedia. Ganti backdoor butuh beberapa jam, jadi iPhone bisa dititip dan diambil kemudian.

## Selain ganti part

Bukan cuma ganti part. iPhone yang mati total, restart sendiri, atau kena air juga bisa dicek, dan harga disampaikan sebelum dikerjakan.

Kecamatan tetangga: [Kota Lumajang](/articles/service-iphone-kota-lumajang) dan [Kedungjajang](/articles/service-iphone-kedungjajang-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 66,
    slug: 'service-iphone-kedungjajang-lumajang',
    title: 'Service iPhone Kedungjajang: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone kedungjajang', 'ganti lcd iphone kedungjajang', 'ganti baterai iphone kedungjajang', 'servis iphone terdekat kedungjajang'],
    excerpt: 'Servis iPhone untuk warga Kedungjajang di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Dari Kedungjajang, perjalanan ke kota tidak jauh. Chat dulu kalau ingin memastikan stok LCD tipe kamu. Layar retak, baterai boros, cas harus digoyang, atau kaca belakang pecah, semuanya bisa dikerjakan di BSS.id untuk warga Kedungjajang.

## Jarak Kedungjajang ke BSS.id

Dari pusat Kecamatan Kedungjajang, BSS.id ada di arah selatan, sekitar 8 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Daftar harga untuk warga Kedungjajang

Contoh harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang:

- **Ganti LCD iPhone 13:** Standart Rp775.000, Premium Rp1.050.000, OLED Rp1.550.000.
- **Ganti baterai iPhone 15:** Standart Rp550.000, Premium Rp725.000.
- **Ganti flexible port charger iPhone 12 Pro Max:** Standart Rp525.000, Original Rp850.000.
- **Ganti backdoor iPhone 13 Pro:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu di toko?

Baterai selesai sekitar 45 menit sampai 1,5 jam, jadi bisa ditunggu di toko. LCD dan port charger juga bisa ditunggu bila part ready. Backdoor memakan beberapa jam, lebih enak dititip.

## Kendala iPhone lainnya

Kendala lain seperti speaker pelan, kamera buram, Face ID mati, atau iPhone bootloop juga diterima. Teknisi menjelaskan penyebab dan biayanya dulu.

Kecamatan tetangga: [Sukodono](/articles/service-iphone-sukodono-lumajang) dan [Randuagung](/articles/service-iphone-randuagung-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 67,
    slug: 'service-iphone-klakah-lumajang',
    title: 'Service iPhone Klakah: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone klakah', 'ganti lcd iphone klakah', 'ganti baterai iphone klakah', 'servis iphone terdekat klakah'],
    excerpt: 'Servis iPhone untuk warga Klakah di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Warga Klakah dan sekitar Ranu Klakah bisa kirim foto kerusakan lewat WhatsApp dulu, supaya part bisa disiapkan sebelum kamu tiba. Untuk warga Klakah, servis iPhone bisa di BSS.id, dari ganti LCD dan baterai sampai perbaikan mesin yang mati total.

## Berapa jauh dari Klakah ke BSS.id?

Dari pusat Kecamatan Klakah, BSS.id ada di arah selatan, sekitar 16 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Berapa harga servis iPhone untuk warga Klakah?

Ini beberapa tipe yang sering ditanyakan, dengan harga pricelist BSS per 20 Desember 2026 termasuk pasang:

- **Ganti LCD iPhone XR:** Standart Rp525.000, Premium Rp675.000, OLED Rp1.150.000.
- **Ganti baterai iPhone 11 Pro:** Standart Rp440.000, Premium Rp585.000.
- **Ganti flexible port charger iPhone XR:** Standart Rp285.000, Premium Rp395.000.
- **Ganti backdoor iPhone 12 Pro:** Standart Rp375.000, Premium Rp525.000, Original Rp750.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu?

Kalau part tersedia, LCD dan port charger bisa ditunggu. Baterai sekitar 45 menit sampai 1,5 jam. Untuk backdoor, siapkan waktu beberapa jam atau titip saja.

## Kerusakan lain juga diterima

iPhone mati total, restart sendiri, bootloop, kena air, speaker, kamera, dan Face ID juga kami terima. Teknisi mengecek dulu, lalu menyampaikan penyebab dan harganya sebelum dikerjakan.

Kecamatan tetangga: [Ranuyoso](/articles/service-iphone-ranuyoso-lumajang) dan [Kedungjajang](/articles/service-iphone-kedungjajang-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 68,
    slug: 'service-iphone-ranuyoso-lumajang',
    title: 'Service iPhone Ranuyoso: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone ranuyoso', 'ganti lcd iphone ranuyoso', 'ganti baterai iphone ranuyoso', 'servis iphone terdekat ranuyoso'],
    excerpt: 'Servis iPhone untuk warga Ranuyoso di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Ranuyoso ada di ujung utara Lumajang. Sampaikan semua keluhan sekaligus supaya cukup sekali jalan. BSS.id melayani servis iPhone untuk warga Ranuyoso: ganti LCD, baterai, flexible port charger, backdoor, sampai iPhone mati total.

## Rute dari Ranuyoso ke toko

Dari pusat Kecamatan Ranuyoso, BSS.id ada di arah selatan, sekitar 21 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Harga servis iPhone dari Ranuyoso

Harga di bawah dari pricelist toko per 20 Desember 2026, sudah termasuk biaya pasang:

- **Ganti LCD iPhone 14 Pro:** Standart Rp975.000, Premium Rp1.250.000, OLED Rp2.150.000.
- **Ganti baterai iPhone 13 Pro:** Standart Rp430.000, Premium Rp575.000.
- **Ganti flexible port charger iPhone 13 Pro Max:** Standart Rp825.000, Original Rp1.150.000.
- **Ganti backdoor iPhone 14 Pro:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Berapa lama pengerjaannya?

Ganti baterai umumnya 45 menit sampai 1,5 jam. Ganti LCD dan port charger juga bisa ditunggu kalau part tersedia. Ganti backdoor butuh beberapa jam, jadi iPhone bisa dititip dan diambil kemudian.

## Selain ganti part

Bukan cuma ganti part. iPhone yang mati total, restart sendiri, atau kena air juga bisa dicek, dan harga disampaikan sebelum dikerjakan.

Kecamatan tetangga: [Klakah](/articles/service-iphone-klakah-lumajang) dan [Kedungjajang](/articles/service-iphone-kedungjajang-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 69,
    slug: 'service-iphone-randuagung-lumajang',
    title: 'Service iPhone Randuagung: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone randuagung', 'ganti lcd iphone randuagung', 'ganti baterai iphone randuagung', 'servis iphone terdekat randuagung'],
    excerpt: 'Servis iPhone untuk warga Randuagung di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Dari Randuagung, ganti baterai dan port bisa ditunggu, jadi cukup sekali datang. Layar retak, baterai boros, cas harus digoyang, atau kaca belakang pecah, semuanya bisa dikerjakan di BSS.id untuk warga Randuagung.

## Jarak Randuagung ke BSS.id

Dari pusat Kecamatan Randuagung, BSS.id ada di arah barat daya, sekitar 12 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Daftar harga untuk warga Randuagung

Contoh harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang:

- **Ganti LCD iPhone 12:** Standart Rp685.000, Premium Rp950.000, OLED Rp1.450.000.
- **Ganti baterai iPhone 14 Pro:** Standart Rp550.000, Premium Rp725.000.
- **Ganti flexible port charger iPhone 11:** Standart Rp425.000, Original Rp625.000.
- **Ganti backdoor iPhone 11 Pro:** Standart Rp350.000, Premium Rp475.000, Original Rp625.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu di toko?

Baterai selesai sekitar 45 menit sampai 1,5 jam, jadi bisa ditunggu di toko. LCD dan port charger juga bisa ditunggu bila part ready. Backdoor memakan beberapa jam, lebih enak dititip.

## Kendala iPhone lainnya

Kendala lain seperti speaker pelan, kamera buram, Face ID mati, atau iPhone bootloop juga diterima. Teknisi menjelaskan penyebab dan biayanya dulu.

Kecamatan tetangga: [Kedungjajang](/articles/service-iphone-kedungjajang-lumajang) dan [Jatiroto](/articles/service-iphone-jatiroto-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 70,
    slug: 'service-iphone-jatiroto-lumajang',
    title: 'Service iPhone Jatiroto: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone jatiroto', 'ganti lcd iphone jatiroto', 'ganti baterai iphone jatiroto', 'servis iphone terdekat jatiroto'],
    excerpt: 'Servis iPhone untuk warga Jatiroto di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Jatiroto, kawasan pabrik gula di timur Lumajang, berbatasan dengan Jember. Warga Jatiroto tidak perlu jauh ke Jember untuk servis iPhone. Untuk warga Jatiroto, servis iPhone bisa di BSS.id, dari ganti LCD dan baterai sampai perbaikan mesin yang mati total.

## Berapa jauh dari Jatiroto ke BSS.id?

Dari pusat Kecamatan Jatiroto, BSS.id ada di arah barat, sekitar 15 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Berapa harga servis iPhone untuk warga Jatiroto?

Ini beberapa tipe yang sering ditanyakan, dengan harga pricelist BSS per 20 Desember 2026 termasuk pasang:

- **Ganti LCD iPhone 15 Pro:** Standart Rp1.150.000, Premium Rp1.450.000, OLED Rp2.550.000.
- **Ganti baterai iPhone 12:** Standart Rp395.000, Premium Rp550.000.
- **Ganti flexible port charger iPhone 13 Pro:** Standart Rp675.000, Original Rp850.000.
- **Ganti backdoor iPhone 13 Pro Max:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu?

Kalau part tersedia, LCD dan port charger bisa ditunggu. Baterai sekitar 45 menit sampai 1,5 jam. Untuk backdoor, siapkan waktu beberapa jam atau titip saja.

## Kerusakan lain juga diterima

iPhone mati total, restart sendiri, bootloop, kena air, speaker, kamera, dan Face ID juga kami terima. Teknisi mengecek dulu, lalu menyampaikan penyebab dan harganya sebelum dikerjakan.

Kecamatan tetangga: [Randuagung](/articles/service-iphone-randuagung-lumajang) dan [Rowokangkung](/articles/service-iphone-rowokangkung-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 71,
    slug: 'service-iphone-rowokangkung-lumajang',
    title: 'Service iPhone Rowokangkung: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone rowokangkung', 'ganti lcd iphone rowokangkung', 'ganti baterai iphone rowokangkung', 'servis iphone terdekat rowokangkung'],
    excerpt: 'Servis iPhone untuk warga Rowokangkung di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Rowokangkung ada di timur, di antara Jatiroto dan Yosowilangun. Chat CS dulu untuk cek harga dan stok tipe kamu. BSS.id melayani servis iPhone untuk warga Rowokangkung: ganti LCD, baterai, flexible port charger, backdoor, sampai iPhone mati total.

## Rute dari Rowokangkung ke toko

Dari pusat Kecamatan Rowokangkung, BSS.id ada di arah barat laut, sekitar 14 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Harga servis iPhone dari Rowokangkung

Harga di bawah dari pricelist toko per 20 Desember 2026, sudah termasuk biaya pasang:

- **Ganti LCD iPhone 13 Pro Max:** Standart Rp875.000, Premium Rp1.250.000, OLED Rp2.250.000.
- **Ganti baterai iPhone XR:** Standart Rp385.000, Premium Rp525.000.
- **Ganti flexible port charger iPhone XR:** Standart Rp285.000, Premium Rp395.000.
- **Ganti backdoor iPhone 12 Pro Max:** Standart Rp375.000, Premium Rp550.000, Original Rp725.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Berapa lama pengerjaannya?

Ganti baterai umumnya 45 menit sampai 1,5 jam. Ganti LCD dan port charger juga bisa ditunggu kalau part tersedia. Ganti backdoor butuh beberapa jam, jadi iPhone bisa dititip dan diambil kemudian.

## Selain ganti part

Bukan cuma ganti part. iPhone yang mati total, restart sendiri, atau kena air juga bisa dicek, dan harga disampaikan sebelum dikerjakan.

Kecamatan tetangga: [Yosowilangun](/articles/service-iphone-yosowilangun-lumajang) dan [Jatiroto](/articles/service-iphone-jatiroto-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 72,
    slug: 'service-iphone-yosowilangun-lumajang',
    title: 'Service iPhone Yosowilangun: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone yosowilangun', 'ganti lcd iphone yosowilangun', 'ganti baterai iphone yosowilangun', 'servis iphone terdekat yosowilangun'],
    excerpt: 'Servis iPhone untuk warga Yosowilangun di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Yosowilangun ada di tenggara, dekat pesisir. Kalau iPhone mulai susah dicas, port bisa dicek sekalian saat servis. Layar retak, baterai boros, cas harus digoyang, atau kaca belakang pecah, semuanya bisa dikerjakan di BSS.id untuk warga Yosowilangun.

## Jarak Yosowilangun ke BSS.id

Dari pusat Kecamatan Yosowilangun, BSS.id ada di arah barat laut, sekitar 13 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Daftar harga untuk warga Yosowilangun

Contoh harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang:

- **Ganti LCD iPhone 11 Pro:** Standart Rp650.000, Premium Rp790.000, OLED Rp1.100.000.
- **Ganti baterai iPhone 15 Pro:** Standart Rp550.000, Premium Rp750.000.
- **Ganti flexible port charger iPhone 11 Pro:** Standart Rp775.000, Original Rp975.000.
- **Ganti backdoor iPhone 11 Pro Max:** Standart Rp375.000, Premium Rp575.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu di toko?

Baterai selesai sekitar 45 menit sampai 1,5 jam, jadi bisa ditunggu di toko. LCD dan port charger juga bisa ditunggu bila part ready. Backdoor memakan beberapa jam, lebih enak dititip.

## Kendala iPhone lainnya

Kendala lain seperti speaker pelan, kamera buram, Face ID mati, atau iPhone bootloop juga diterima. Teknisi menjelaskan penyebab dan biayanya dulu.

Kecamatan tetangga: [Rowokangkung](/articles/service-iphone-rowokangkung-lumajang) dan [Kunir](/articles/service-iphone-kunir-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 73,
    slug: 'service-iphone-kunir-lumajang',
    title: 'Service iPhone Kunir: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone kunir', 'ganti lcd iphone kunir', 'ganti baterai iphone kunir', 'servis iphone terdekat kunir'],
    excerpt: 'Servis iPhone untuk warga Kunir di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Dari Kunir ke toko tidak sampai 10 km garis lurus. Ganti baterai bisa ditunggu sekitar 45 menit sampai 1,5 jam. Untuk warga Kunir, servis iPhone bisa di BSS.id, dari ganti LCD dan baterai sampai perbaikan mesin yang mati total.

## Berapa jauh dari Kunir ke BSS.id?

Dari pusat Kecamatan Kunir, BSS.id ada di arah utara, sekitar 9 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Berapa harga servis iPhone untuk warga Kunir?

Ini beberapa tipe yang sering ditanyakan, dengan harga pricelist BSS per 20 Desember 2026 termasuk pasang:

- **Ganti LCD iPhone 14 Pro Max:** Standart Rp1.150.000, Premium Rp1.350.000, OLED Rp2.350.000.
- **Ganti baterai iPhone 13 Pro Max:** Standart Rp625.000, Premium Rp825.000.
- **Ganti flexible port charger iPhone 12 Pro Max:** Standart Rp525.000, Original Rp850.000.
- **Ganti backdoor iPhone 14:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu?

Kalau part tersedia, LCD dan port charger bisa ditunggu. Baterai sekitar 45 menit sampai 1,5 jam. Untuk backdoor, siapkan waktu beberapa jam atau titip saja.

## Kerusakan lain juga diterima

iPhone mati total, restart sendiri, bootloop, kena air, speaker, kamera, dan Face ID juga kami terima. Teknisi mengecek dulu, lalu menyampaikan penyebab dan harganya sebelum dikerjakan.

Kecamatan tetangga: [Tempeh](/articles/service-iphone-tempeh-lumajang) dan [Yosowilangun](/articles/service-iphone-yosowilangun-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 74,
    slug: 'service-iphone-tempeh-lumajang',
    title: 'Service iPhone Tempeh: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone tempeh', 'ganti lcd iphone tempeh', 'ganti baterai iphone tempeh', 'servis iphone terdekat tempeh'],
    excerpt: 'Servis iPhone untuk warga Tempeh di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Tempeh ada di jalur selatan menuju Pasirian. Kirim tipe iPhone dan keluhan dulu, supaya semua bisa beres sekali datang. BSS.id melayani servis iPhone untuk warga Tempeh: ganti LCD, baterai, flexible port charger, backdoor, sampai iPhone mati total.

## Rute dari Tempeh ke toko

Dari pusat Kecamatan Tempeh, BSS.id ada di arah timur laut, sekitar 10 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Harga servis iPhone dari Tempeh

Harga di bawah dari pricelist toko per 20 Desember 2026, sudah termasuk biaya pasang:

- **Ganti LCD iPhone 13:** Standart Rp775.000, Premium Rp1.050.000, OLED Rp1.550.000.
- **Ganti baterai iPhone 14 Pro Max:** Standart Rp650.000, Premium Rp825.000.
- **Ganti flexible port charger iPhone 13 Pro:** Standart Rp675.000, Original Rp850.000.
- **Ganti backdoor iPhone 13:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Berapa lama pengerjaannya?

Ganti baterai umumnya 45 menit sampai 1,5 jam. Ganti LCD dan port charger juga bisa ditunggu kalau part tersedia. Ganti backdoor butuh beberapa jam, jadi iPhone bisa dititip dan diambil kemudian.

## Selain ganti part

Bukan cuma ganti part. iPhone yang mati total, restart sendiri, atau kena air juga bisa dicek, dan harga disampaikan sebelum dikerjakan.

Kecamatan tetangga: [Kunir](/articles/service-iphone-kunir-lumajang) dan [Sumbersuko](/articles/service-iphone-sumbersuko-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 75,
    slug: 'service-iphone-pasirian-lumajang',
    title: 'Service iPhone Pasirian: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone pasirian', 'ganti lcd iphone pasirian', 'ganti baterai iphone pasirian', 'servis iphone terdekat pasirian'],
    excerpt: 'Servis iPhone untuk warga Pasirian di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Pelanggan dari Pasirian sebaiknya tanya stok LCD tipe Pro dulu sebelum berangkat. Layar retak, baterai boros, cas harus digoyang, atau kaca belakang pecah, semuanya bisa dikerjakan di BSS.id untuk warga Pasirian.

## Jarak Pasirian ke BSS.id

Dari pusat Kecamatan Pasirian, BSS.id ada di arah timur laut, sekitar 16 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Daftar harga untuk warga Pasirian

Contoh harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang:

- **Ganti LCD iPhone 12 Pro Max:** Standart Rp725.000, Premium Rp985.000, OLED Rp1.550.000.
- **Ganti baterai iPhone 15 Pro Max:** Standart Rp650.000, Premium Rp850.000.
- **Ganti flexible port charger iPhone 11 Pro Max:** Standart Rp575.000, Original Rp725.000.
- **Ganti backdoor iPhone 13 Pro:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu di toko?

Baterai selesai sekitar 45 menit sampai 1,5 jam, jadi bisa ditunggu di toko. LCD dan port charger juga bisa ditunggu bila part ready. Backdoor memakan beberapa jam, lebih enak dititip.

## Kendala iPhone lainnya

Kendala lain seperti speaker pelan, kamera buram, Face ID mati, atau iPhone bootloop juga diterima. Teknisi menjelaskan penyebab dan biayanya dulu.

Kecamatan tetangga: [Candipuro](/articles/service-iphone-candipuro-lumajang) dan [Tempeh](/articles/service-iphone-tempeh-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 76,
    slug: 'service-iphone-candipuro-lumajang',
    title: 'Service iPhone Candipuro: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone candipuro', 'ganti lcd iphone candipuro', 'ganti baterai iphone candipuro', 'servis iphone terdekat candipuro'],
    excerpt: 'Servis iPhone untuk warga Candipuro di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Lingkungan berdebu bisa membuat lubang cas kotor. Kalau kabel harus digoyang supaya mengisi, port bisa dicek sekalian. Untuk warga Candipuro, servis iPhone bisa di BSS.id, dari ganti LCD dan baterai sampai perbaikan mesin yang mati total.

## Berapa jauh dari Candipuro ke BSS.id?

Dari pusat Kecamatan Candipuro, BSS.id ada di arah timur, sekitar 17 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Berapa harga servis iPhone untuk warga Candipuro?

Ini beberapa tipe yang sering ditanyakan, dengan harga pricelist BSS per 20 Desember 2026 termasuk pasang:

- **Ganti LCD iPhone 15 Pro Max:** Standart Rp1.250.000, Premium Rp1.750.000, OLED Rp2.550.000.
- **Ganti baterai iPhone 11 Pro Max:** Standart Rp550.000, Premium Rp675.000.
- **Ganti flexible port charger iPhone 11:** Standart Rp425.000, Original Rp625.000.
- **Ganti backdoor iPhone 12:** Standart Rp375.000, Premium Rp525.000, Original Rp675.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu?

Kalau part tersedia, LCD dan port charger bisa ditunggu. Baterai sekitar 45 menit sampai 1,5 jam. Untuk backdoor, siapkan waktu beberapa jam atau titip saja.

## Kerusakan lain juga diterima

iPhone mati total, restart sendiri, bootloop, kena air, speaker, kamera, dan Face ID juga kami terima. Teknisi mengecek dulu, lalu menyampaikan penyebab dan harganya sebelum dikerjakan.

Kecamatan tetangga: [Pasrujambe](/articles/service-iphone-pasrujambe-lumajang) dan [Pasirian](/articles/service-iphone-pasirian-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 77,
    slug: 'service-iphone-pronojiwo-lumajang',
    title: 'Service iPhone Pronojiwo: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone pronojiwo', 'ganti lcd iphone pronojiwo', 'ganti baterai iphone pronojiwo', 'servis iphone terdekat pronojiwo'],
    excerpt: 'Servis iPhone untuk warga Pronojiwo di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Pronojiwo, kawasan air terjun Tumpak Sewu, cukup jauh dari kota. Chat dulu supaya part sudah siap saat kamu sampai. BSS.id melayani servis iPhone untuk warga Pronojiwo: ganti LCD, baterai, flexible port charger, backdoor, sampai iPhone mati total.

## Rute dari Pronojiwo ke toko

Dari pusat Kecamatan Pronojiwo, BSS.id ada di arah timur, sekitar 27 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Harga servis iPhone dari Pronojiwo

Harga di bawah dari pricelist toko per 20 Desember 2026, sudah termasuk biaya pasang:

- **Ganti LCD iPhone 11 Pro Max:** Standart Rp775.000, Premium Rp950.000, OLED Rp1.425.000.
- **Ganti baterai iPhone 13:** Standart Rp425.000, Premium Rp550.000.
- **Ganti flexible port charger iPhone 13 Pro Max:** Standart Rp825.000, Original Rp1.150.000.
- **Ganti backdoor iPhone 11:** Standart Rp285.000, Premium Rp425.000, Original Rp575.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Berapa lama pengerjaannya?

Ganti baterai umumnya 45 menit sampai 1,5 jam. Ganti LCD dan port charger juga bisa ditunggu kalau part tersedia. Ganti backdoor butuh beberapa jam, jadi iPhone bisa dititip dan diambil kemudian.

## Selain ganti part

Bukan cuma ganti part. iPhone yang mati total, restart sendiri, atau kena air juga bisa dicek, dan harga disampaikan sebelum dikerjakan.

Kecamatan tetangga: [Candipuro](/articles/service-iphone-candipuro-lumajang) dan [Tempursari](/articles/service-iphone-tempursari-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 78,
    slug: 'service-iphone-tempursari-lumajang',
    title: 'Service iPhone Tempursari: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone tempursari', 'ganti lcd iphone tempursari', 'ganti baterai iphone tempursari', 'servis iphone terdekat tempursari'],
    excerpt: 'Servis iPhone untuk warga Tempursari di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Tempursari adalah kecamatan terjauh dari toko. CS bisa memberi perkiraan harga lewat WhatsApp sebelum kamu berangkat. Layar retak, baterai boros, cas harus digoyang, atau kaca belakang pecah, semuanya bisa dikerjakan di BSS.id untuk warga Tempursari.

## Jarak Tempursari ke BSS.id

Dari pusat Kecamatan Tempursari, BSS.id ada di arah timur laut, sekitar 36 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Daftar harga untuk warga Tempursari

Contoh harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang:

- **Ganti LCD iPhone 14:** Standart Rp785.000, Premium Rp985.000, OLED Rp1.350.000.
- **Ganti baterai iPhone 12 Pro Max:** Standart Rp525.000, Premium Rp725.000.
- **Ganti flexible port charger iPhone XR:** Standart Rp285.000, Premium Rp395.000.
- **Ganti backdoor iPhone 14 Pro:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu di toko?

Baterai selesai sekitar 45 menit sampai 1,5 jam, jadi bisa ditunggu di toko. LCD dan port charger juga bisa ditunggu bila part ready. Backdoor memakan beberapa jam, lebih enak dititip.

## Kendala iPhone lainnya

Kendala lain seperti speaker pelan, kamera buram, Face ID mati, atau iPhone bootloop juga diterima. Teknisi menjelaskan penyebab dan biayanya dulu.

Kecamatan tetangga: [Pronojiwo](/articles/service-iphone-pronojiwo-lumajang) dan [Candipuro](/articles/service-iphone-candipuro-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 79,
    slug: 'service-iphone-padang-lumajang',
    title: 'Service iPhone Padang: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone padang', 'ganti lcd iphone padang', 'ganti baterai iphone padang', 'servis iphone terdekat padang'],
    excerpt: 'Servis iPhone untuk warga Padang di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Dari Padang, datang langsung atau chat dulu, keduanya bisa. Untuk warga Padang, servis iPhone bisa di BSS.id, dari ganti LCD dan baterai sampai perbaikan mesin yang mati total.

## Berapa jauh dari Padang ke BSS.id?

Dari pusat Kecamatan Padang, BSS.id ada di arah tenggara, sekitar 9 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Berapa harga servis iPhone untuk warga Padang?

Ini beberapa tipe yang sering ditanyakan, dengan harga pricelist BSS per 20 Desember 2026 termasuk pasang:

- **Ganti LCD iPhone 13 Pro:** Standart Rp925.000, Premium Rp1.150.000, OLED Rp1.675.000.
- **Ganti baterai iPhone 14:** Standart Rp425.000, Premium Rp625.000.
- **Ganti flexible port charger iPhone 11 Pro:** Standart Rp775.000, Original Rp975.000.
- **Ganti backdoor iPhone 12 Pro:** Standart Rp375.000, Premium Rp525.000, Original Rp750.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu?

Kalau part tersedia, LCD dan port charger bisa ditunggu. Baterai sekitar 45 menit sampai 1,5 jam. Untuk backdoor, siapkan waktu beberapa jam atau titip saja.

## Kerusakan lain juga diterima

iPhone mati total, restart sendiri, bootloop, kena air, speaker, kamera, dan Face ID juga kami terima. Teknisi mengecek dulu, lalu menyampaikan penyebab dan harganya sebelum dikerjakan.

Kecamatan tetangga: [Gucialit](/articles/service-iphone-gucialit-lumajang) dan [Sukodono](/articles/service-iphone-sukodono-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 80,
    slug: 'service-iphone-gucialit-lumajang',
    title: 'Service iPhone Gucialit: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone gucialit', 'ganti lcd iphone gucialit', 'ganti baterai iphone gucialit', 'servis iphone terdekat gucialit'],
    excerpt: 'Servis iPhone untuk warga Gucialit di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Gucialit, daerah kebun teh Kertowono, berhawa dingin. Baterai yang sudah aus cepat drop di udara dingin, jadi cek kesehatan baterai sekalian. BSS.id melayani servis iPhone untuk warga Gucialit: ganti LCD, baterai, flexible port charger, backdoor, sampai iPhone mati total.

## Rute dari Gucialit ke toko

Dari pusat Kecamatan Gucialit, BSS.id ada di arah tenggara, sekitar 15 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Harga servis iPhone dari Gucialit

Harga di bawah dari pricelist toko per 20 Desember 2026, sudah termasuk biaya pasang:

- **Ganti LCD iPhone 12:** Standart Rp685.000, Premium Rp950.000, OLED Rp1.450.000.
- **Ganti baterai iPhone 11:** Standart Rp410.000, Premium Rp575.000.
- **Ganti flexible port charger iPhone 12 Pro Max:** Standart Rp525.000, Original Rp850.000.
- **Ganti backdoor iPhone 13 Pro Max:** Standart Rp375.000, Premium Rp550.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Berapa lama pengerjaannya?

Ganti baterai umumnya 45 menit sampai 1,5 jam. Ganti LCD dan port charger juga bisa ditunggu kalau part tersedia. Ganti backdoor butuh beberapa jam, jadi iPhone bisa dititip dan diambil kemudian.

## Selain ganti part

Bukan cuma ganti part. iPhone yang mati total, restart sendiri, atau kena air juga bisa dicek, dan harga disampaikan sebelum dikerjakan.

Kecamatan tetangga: [Padang](/articles/service-iphone-padang-lumajang) dan [Senduro](/articles/service-iphone-senduro-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 81,
    slug: 'service-iphone-senduro-lumajang',
    title: 'Service iPhone Senduro: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone senduro', 'ganti lcd iphone senduro', 'ganti baterai iphone senduro', 'servis iphone terdekat senduro'],
    excerpt: 'Servis iPhone untuk warga Senduro di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Senduro, tempat Pura Mandara Giri Semeru Agung, berhawa sejuk. Kalau iPhone sering mati saat udara dingin, kemungkinan baterainya sudah aus. Layar retak, baterai boros, cas harus digoyang, atau kaca belakang pecah, semuanya bisa dikerjakan di BSS.id untuk warga Senduro.

## Jarak Senduro ke BSS.id

Dari pusat Kecamatan Senduro, BSS.id ada di arah timur, sekitar 17 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Daftar harga untuk warga Senduro

Contoh harga dari pricelist BSS per 20 Desember 2026, sudah termasuk pasang:

- **Ganti LCD iPhone 15:** Standart Rp1.150.000, Premium Rp1.425.000, OLED Rp2.450.000.
- **Ganti baterai iPhone 13 Pro:** Standart Rp430.000, Premium Rp575.000.
- **Ganti flexible port charger iPhone 13 Pro:** Standart Rp675.000, Original Rp850.000.
- **Ganti backdoor iPhone 11 Pro Max:** Standart Rp375.000, Premium Rp575.000, Original Rp775.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu di toko?

Baterai selesai sekitar 45 menit sampai 1,5 jam, jadi bisa ditunggu di toko. LCD dan port charger juga bisa ditunggu bila part ready. Backdoor memakan beberapa jam, lebih enak dititip.

## Kendala iPhone lainnya

Kendala lain seperti speaker pelan, kamera buram, Face ID mati, atau iPhone bootloop juga diterima. Teknisi menjelaskan penyebab dan biayanya dulu.

Kecamatan tetangga: [Pasrujambe](/articles/service-iphone-pasrujambe-lumajang) dan [Gucialit](/articles/service-iphone-gucialit-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 82,
    slug: 'service-iphone-pasrujambe-lumajang',
    title: 'Service iPhone Pasrujambe: Harga, Jarak, dan Jam Buka BSS.id',
    category: 'wilayah',
    tanggal: '2026-12-20',
    keywords: ['service iphone pasrujambe', 'ganti lcd iphone pasrujambe', 'ganti baterai iphone pasrujambe', 'servis iphone terdekat pasrujambe'],
    excerpt: 'Servis iPhone untuk warga Pasrujambe di BSS.id Lumajang: harga ganti LCD, baterai, port charger, dan backdoor, jarak ke toko, dan jam buka.',
    content: `Pasrujambe ada di lereng barat. Kirim foto dan tipe iPhone dulu supaya perjalanan ke kota tidak sia-sia. Untuk warga Pasrujambe, servis iPhone bisa di BSS.id, dari ganti LCD dan baterai sampai perbaikan mesin yang mati total.

## Berapa jauh dari Pasrujambe ke BSS.id?

Dari pusat Kecamatan Pasrujambe, BSS.id ada di arah timur, sekitar 16 km garis lurus. Lewat jalan raya biasanya sedikit lebih jauh. Alamatnya Jl. Kapten Suwandak No.106, barat Indomaret Suwandak. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939) untuk rute dari lokasi kamu. Buka Senin sampai Sabtu, 09.00 sampai 20.30 WIB.

## Berapa harga servis iPhone untuk warga Pasrujambe?

Ini beberapa tipe yang sering ditanyakan, dengan harga pricelist BSS per 20 Desember 2026 termasuk pasang:

- **Ganti LCD iPhone XR:** Standart Rp525.000, Premium Rp675.000, OLED Rp1.150.000.
- **Ganti baterai iPhone 15:** Standart Rp550.000, Premium Rp725.000.
- **Ganti flexible port charger iPhone 11 Pro:** Standart Rp775.000, Original Rp975.000.
- **Ganti backdoor iPhone 12 Pro Max:** Standart Rp375.000, Premium Rp550.000, Original Rp725.000.

Harga tipe lain ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). Masa garansi ditulis di nota sesuai kualitas part yang kamu pilih.

## Bisa ditunggu?

Kalau part tersedia, LCD dan port charger bisa ditunggu. Baterai sekitar 45 menit sampai 1,5 jam. Untuk backdoor, siapkan waktu beberapa jam atau titip saja.

## Kerusakan lain juga diterima

iPhone mati total, restart sendiri, bootloop, kena air, speaker, kamera, dan Face ID juga kami terima. Teknisi mengecek dulu, lalu menyampaikan penyebab dan harganya sebelum dikerjakan.

Kecamatan tetangga: [Senduro](/articles/service-iphone-senduro-lumajang) dan [Candipuro](/articles/service-iphone-candipuro-lumajang). Daftar semua kecamatan ada di [service iPhone se-Kabupaten Lumajang](/articles/service-iphone-kecamatan-lumajang).`
  },
  {
    id: 83,
    slug: 'harga-ganti-lcd-iphone-11-pro-max-12-pro-max-lumajang',
    title: 'Harga Ganti LCD iPhone 11 Pro Max dan 12 Pro Max di Lumajang (Desember 2026)',
    category: 'model',
    tanggal: '2026-12-24',
    keywords: ['ganti lcd iphone lumajang', 'harga lcd iphone 11 pro max', 'harga lcd iphone 12 pro max', 'service iphone lumajang', 'service iphone terdekat', 'servis iphone lumajang'],
    excerpt: 'Daftar harga ganti LCD iPhone 11 Pro Max dan 12 Pro Max di BSS.id Lumajang per Desember 2026: Standart, Premium, dan OLED, lengkap dengan garansinya.',
    content: `Layar besar iPhone 11 Pro Max dan 12 Pro Max enak untuk nonton dan foto, tapi juga lebih rawan pecah kalau jatuh. Di artikel ini kami rangkum harga ganti LCD untuk dua model itu di BSS.id Lumajang, supaya kamu bisa menyiapkan budget sebelum datang.

## Harga ganti LCD iPhone 11 Pro Max

Sesuai pricelist BSS per 24 Desember 2026, sudah termasuk pemasangan:

- **Standart:** Rp775.000, garansi 7 hari.
- **Premium:** Rp950.000, garansi 30 hari, gratis tempered glass dan prioritas pengerjaan.
- **OLED:** Rp1.425.000, garansi 30 hari, gratis tempered glass.

## Harga ganti LCD iPhone 12 Pro Max

Sesuai pricelist BSS per 24 Desember 2026, sudah termasuk pemasangan:

- **Standart:** Rp725.000, garansi 7 hari.
- **Premium:** Rp985.000, garansi 30 hari, gratis tempered glass dan prioritas pengerjaan.
- **OLED:** Rp1.550.000, garansi 30 hari, gratis tempered glass.

## Mana yang cocok untuk kamu?

- **Standart** cocok kalau kamu ingin layar dan sentuhan kembali normal dengan biaya paling hemat. Warnanya standart dan garansinya 7 hari.
- **Premium** memberi warna dan presisi di atas standart. Kalau bermasalah dalam masa garansi 30 hari, diganti baru tanpa biaya.
- **OLED** paling dekat dengan tampilan bawaan iPhone, dari sisi presisi dan warna. Cocok untuk kamu yang sering edit foto, nonton, atau ingin layar seperti semula.

## Tanda layar Pro Max kamu perlu diganti

Kaca retak dan sentuhan mulai tidak normal, muncul garis hijau, garis putih, atau bercak di layar, layar blank padahal iPhone masih menyala, atau sentuhan bergerak sendiri dan sebagian area mati. Sebelum diganti, teknisi akan mengecek dulu kondisi iPhone kamu dan menjelaskan pilihan LCD yang tersedia.

## Servis iPhone di BSS.id Lumajang

BSS.id melayani service iPhone Lumajang setiap hari kerja, dari ganti LCD, baterai, sampai port charger. Harga semua tipe ada di [daftar harga service iPhone terbaru](/articles/harga-service-iphone-lumajang-desember-2026). BSS.id ada di Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang, barat Indomaret Suwandak, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. Tanya stok LCD lewat WhatsApp 0823-3452-2055 sebelum datang. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 84,
    slug: 'ganti-baterai-iphone-16-pro-lumajang',
    title: 'Baterai iPhone 16 Pro dan 16 Pro Max Cepat Habis? Harga Ganti Baterai di Lumajang',
    category: 'model',
    tanggal: '2026-12-25',
    keywords: ['ganti baterai iphone 16 pro lumajang', 'baterai iphone 16 pro max', 'baterai iphone cepat habis', 'service iphone lumajang', 'service iphone terdekat', 'servis hp lumajang'],
    excerpt: 'Baterai iPhone 16 Pro atau 16 Pro Max boros dan cepat drop? Cek tanda baterai perlu diganti dan harganya di BSS.id, service iPhone Lumajang.',
    content: `Pemilik iPhone 16 Pro dan 16 Pro Max biasanya pakai HP-nya untuk kerja seharian: video, kamera, navigasi, dan hotspot. Pemakaian berat seperti itu membuat baterai lebih cepat menurun. Kalau iPhone kamu mulai sering minta dicas sebelum sore, ini saatnya cek kondisi baterainya.

## Tanda baterai iPhone 16 Pro mulai lemah

- Persentase turun cepat, apalagi saat buka kamera atau game.
- iPhone mati sendiri padahal baterai masih tersisa.
- Muncul pesan servis baterai di menu Kesehatan Baterai.
- HP terasa lebih panas dari biasanya saat dicas.

## Cara cek kesehatan baterai

Buka **Pengaturan > Baterai > Kesehatan & Pengisian Daya**. Di sana terlihat kapasitas maksimum baterai. Angka ini membantu teknisi menilai apakah baterai memang perlu diganti atau cukup dengan mengubah kebiasaan pemakaian.

## Harga ganti baterai iPhone 16 Pro dan 16 Pro Max di BSS.id

Harga dari pricelist BSS per 25 Desember 2026, sudah termasuk pemasangan:

- **iPhone 16 Pro:** Standart Rp830.000 (garansi 7 hari), Premium Rp880.000 (garansi 60 hari).
- **iPhone 16 Pro Max:** Standart Rp1.200.000 (garansi 7 hari), Premium Rp1.250.000 (garansi 60 hari).

Pengerjaan sekitar 45 menit sampai 1,5 jam, jadi bisa ditunggu di toko. Selisih Standart dan Premium tidak jauh, tapi garansi Premium 60 hari. Harga untuk iPhone 16 Plus ada di [harga ganti baterai iPhone 16 Lumajang](/articles/harga-ganti-baterai-iphone-16-lumajang).

## Tips supaya baterai baru awet

- Hindari mengecas sambil main game berat atau di tempat panas.
- Pakai charger dan kabel yang layak.
- Jangan biarkan baterai sering habis sampai 0%.

## Service iPhone Lumajang di BSS.id

BSS.id menangani service iPhone di Lumajang, dari ganti baterai, ganti LCD iPhone, sampai port charger. BSS.id ada di Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang, barat Indomaret Suwandak, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. Chat dulu lewat WhatsApp 0823-3452-2055 supaya baterainya kami siapkan. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 85,
    slug: 'ganti-housing-iphone-lumajang',
    title: 'Ganti Housing iPhone di Lumajang, Harga Casing iPhone 11, 11 Pro, 13, dan 14 yang Penyok atau Retak',
    category: 'layanan',
    tanggal: '2026-12-26',
    keywords: ['ganti housing iphone lumajang', 'casing iphone penyok', 'ganti casing iphone 14', 'housing iphone 11', 'service iphone lumajang', 'service iphone terdekat'],
    excerpt: 'Casing iPhone penyok atau kaca belakang retak? Harga ganti housing iPhone 11, 11 Pro, 13, dan 14 di BSS.id Lumajang mulai Rp550.000, sudah termasuk tombol.',
    content: `iPhone yang sering jatuh biasanya meninggalkan bekas di bodinya: pojok frame penyok, sisi aluminium tergores, kaca belakang retak, atau tombol volume jadi keras. Fungsinya mungkin masih normal, tapi tampilannya bikin kurang percaya diri, apalagi kalau iPhone mau dijual lagi. Solusinya adalah ganti housing, yaitu mengganti seluruh rangka belakang iPhone.

## Apa itu housing iPhone?

Housing adalah rangka bodi iPhone, berupa frame samping dan kaca belakang yang jadi satu. Di BSS.id, housing pengganti sudah termasuk backglass dan tombol-tombolnya. Komponen dalam seperti mesin, kamera, dan baterai dipindahkan dari housing lama ke housing baru.

## Kapan perlu ganti housing, kapan cukup ganti kaca belakang?

**Cukup ganti kaca belakang** kalau frame samping masih mulus dan yang retak hanya kacanya. Info harganya ada di [ganti backdoor iPhone Lumajang](/articles/ganti-backdoor-iphone-lumajang).

**Lebih baik ganti housing** kalau frame penyok atau bengkok di pojok, sisi aluminium lecet parah, kaca belakang retak bersamaan dengan frame yang penyok, atau tombol volume atau power terasa longgar karena benturan. Teknisi BSS.id akan cek kondisi iPhone kamu dan menyarankan mana yang lebih masuk akal sebelum dikerjakan.

## Harga ganti housing iPhone di BSS.id Lumajang

Harga dari pricelist BSS per 26 Desember 2026, sudah termasuk pemasangan, backglass bawaan, dan tombol-tombolnya:

- **iPhone 11:** Standart Rp550.000 (garansi 7 hari), Premium Rp675.000 (garansi 30 hari), Original Rp850.000 (garansi 60 hari).
- **iPhone 11 Pro:** Standart Rp725.000 (garansi 7 hari), Premium Rp875.000 (garansi 30 hari), Original Rp975.000 (garansi 60 hari).
- **iPhone 13:** Standart Rp550.000 (garansi 30 hari), Original Rp775.000 (garansi 60 hari).
- **iPhone 14:** Standart Rp550.000 (garansi 30 hari), Premium Rp775.000 (garansi 60 hari), Original Rp1.100.000 (garansi 60 hari).

Untuk tipe Standart, pengerjaannya sekitar 3 sampai 4 jam, jadi iPhone bisa dititip dan diambil di hari yang sama.

## Beda Standart, Premium, dan Original

- **Standart:** bahan kaca standart tapi tetap berkualitas, pilihan paling hemat.
- **Premium:** bahan kaca premium, hasil lebih presisi dan rapi.
- **Original:** housing original cabutan, presisi dan rapi, dengan prioritas pengerjaan.

## Tips sebelum ganti housing

1. Backup data dulu ke iCloud.
2. Catat warna housing yang kamu inginkan, lalu tanyakan stoknya lewat WhatsApp.
3. Kalau layar juga retak, sampaikan sekalian supaya teknisi bisa cek keduanya dalam satu kunjungan.

## Service iPhone terdekat di Lumajang

BSS.id menangani iPhone dari ganti LCD, baterai, port charger, kaca belakang, sampai housing. BSS.id ada di Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang, barat Indomaret Suwandak, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. Kirim foto bodi iPhone kamu yang penyok ke WhatsApp 0823-3452-2055, tim BSS.id bantu tentukan perlu ganti housing atau cukup kaca belakang. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 86,
    slug: 'ganti-backdoor-iphone-14-14-pro-lumajang',
    title: 'Kaca Belakang iPhone 14 dan 14 Pro Retak? Harga Ganti Backdoor di Lumajang dan Lama Pengerjaannya',
    category: 'model',
    tanggal: '2026-12-27',
    keywords: ['ganti backdoor iphone 14 lumajang', 'kaca belakang iphone 14 pro retak', 'service iphone lumajang', 'service iphone terdekat', 'ganti kaca belakang iphone'],
    excerpt: 'Kaca belakang iPhone 14 atau 14 Pro retak? Harga ganti backdoor di BSS.id Lumajang mulai Rp375.000, estimasi 3 sampai 4 jam.',
    content: `Kaca belakang iPhone 14 dan 14 Pro gampang retak kalau HP jatuh telentang, apalagi tanpa casing. Retakannya mungkin kelihatan sepele, tapi pecahan kaca bisa melukai tangan, merusak casing, dan bikin debu atau air lebih gampang masuk. Di BSS.id Lumajang, kaca belakang iPhone 14 dan 14 Pro bisa diganti tanpa harus ganti seluruh body.

## Kapan cukup ganti backdoor saja?

Backdoor adalah kaca belakang iPhone. Ganti backdoor saja sudah cukup kalau yang retak hanya kaca belakang, frame atau bingkai samping tidak penyok, dan kamera, tombol, serta fungsi lain masih normal.

Kalau frame ikut penyok atau bengkok, teknisi akan menyarankan [ganti housing iPhone](/articles/ganti-housing-iphone-lumajang). Semua dicek dulu di depan kamu, biaya dijelaskan sebelum dikerjakan.

## Harga ganti backdoor iPhone 14 dan 14 Pro di BSS.id

Harga dari pricelist BSS per 27 Desember 2026, sama untuk iPhone 14 dan iPhone 14 Pro:

- **Standart:** Rp375.000, garansi lem 7 hari, estimasi 3 sampai 4 jam.
- **Premium:** Rp550.000, garansi lem 30 hari, bahan Premium dan prioritas pengerjaan, estimasi 3 sampai 4 jam.

Untuk pilihan Original, chat dulu lewat WhatsApp supaya dijelaskan detail garansinya. Harga backdoor tipe lain ada di [ganti backdoor iPhone Lumajang](/articles/ganti-backdoor-iphone-lumajang).

## Kenapa pengerjaannya beberapa jam?

Kaca belakang iPhone menempel kuat dengan lem di body. Kaca lama harus dilepas bersih dulu, sisa lem dibersihkan, lalu kaca baru dipasang dan direkatkan rapi. Proses ini butuh ketelitian, jadi estimasinya sekitar 3 sampai 4 jam. Kamu bisa titip HP sambil beraktivitas di sekitar kota Lumajang.

## Tips supaya kaca belakang tidak retak lagi

- Pakai casing yang bagian pinggirnya sedikit lebih tinggi dari kaca.
- Hindari menaruh iPhone di saku belakang celana.
- Jangan taruh HP telentang di permukaan kasar atau berpasir.

## Service iPhone terdekat di Lumajang

BSS.id melayani service iPhone untuk warga Lumajang dan sekitarnya, dari ganti LCD iPhone, baterai, port charger, sampai kaca belakang. Cek kerusakan gratis. BSS.id ada di Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang, barat Indomaret Suwandak, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. Kirim foto retakan kaca belakang iPhone kamu lewat WhatsApp 0823-3452-2055 biar langsung dikasih gambaran biaya. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 87,
    slug: 'iphone-mati-total-kena-air-hujan-lumajang',
    title: 'iPhone Mati Total Kena Air Hujan di Lumajang? Pertolongan Pertama dan Cara Menyelamatkan Foto',
    category: 'kerusakan',
    tanggal: '2026-12-27',
    keywords: ['iphone mati total kena air lumajang', 'iphone kena air hujan', 'iphone masuk air lumajang', 'servis iphone mati total lumajang', 'service iphone lumajang', 'service iphone terdekat'],
    excerpt: 'iPhone mati total setelah kehujanan di motor? Ini pertolongan pertama yang benar dan cara BSS.id Lumajang membersihkan air agar iPhone dan foto bisa diselamatkan.',
    content: `Musim hujan di Lumajang sering berakhir seperti ini: pulang nonton konser naik motor, hujan deras di jalan, iPhone di saku jaket ikut basah. Sampai rumah iPhone mati total, tidak mau nyala, padahal foto-foto konser tadi belum sempat di-backup. Kalau kamu sedang mengalami ini, tenang dulu. Banyak iPhone yang mati karena kena air masih bisa diselamatkan, asal penanganannya benar dan tidak ditunda.

## Kenapa iPhone mati setelah kena air hujan?

iPhone memang tahan cipratan, tapi bukan kebal air. Air hujan bisa masuk lewat port cas, lubang speaker, atau celah layar yang lemnya sudah tidak rapat, misalnya karena iPhone pernah jatuh atau pernah dibongkar. Begitu air menyentuh mesin yang sedang menyala, bisa terjadi korsleting dan iPhone langsung mati untuk melindungi dirinya. Sisa air yang tertinggal lama-lama membuat karat di mesin.

## Lakukan ini segera

- Jangan coba nyalakan berulang kali, dan jangan dicas dulu.
- Lepas casing dan tempered glass, lalu keringkan bagian luar dengan kain kering.
- Taruh iPhone dengan posisi port cas menghadap ke bawah.
- Bawa ke teknisi secepatnya, idealnya di hari yang sama.

## Yang sebaiknya jangan dilakukan

- Memasukkan iPhone ke dalam beras. Cara ini tidak mengeringkan bagian dalam mesin.
- Mengeringkan dengan hair dryer panas, karena panas bisa merusak layar dan baterai.
- Menunggu berhari-hari supaya kering sendiri. Selama menunggu, karat terus menjalar.

## Proses penanganan di BSS.id Lumajang

Teknisi membongkar iPhone untuk melihat seberapa jauh air masuk. Karat di mesin dibersihkan dengan ultrasonic cleaner dan IPA, lalu dikeringkan dan dicek komponen per komponen. Biaya tergantung kerusakannya, jadi teknisi mengecek dulu dan menjelaskan biayanya sebelum dikerjakan. Penanganan lebih lengkap ada di [iPhone kena air Lumajang](/articles/iphone-kena-air-lumajang) dan [iPhone mati total Lumajang](/articles/iphone-mati-total-lumajang).

## Apakah foto di iPhone bisa selamat?

Kalau mesin iPhone bisa hidup lagi setelah dibersihkan, foto dan data biasanya masih ada. Peluangnya paling besar kalau iPhone cepat dibawa dan tidak dipaksa menyala dalam keadaan basah. Hasil setiap iPhone bisa berbeda, jadi teknisi akan menjelaskan kondisinya setelah dicek. Begitu iPhone menyala, langsung backup ke iCloud atau komputer.

## Tips aman naik motor saat musim hujan

- Simpan iPhone di plastik klip atau pouch anti air, bukan di saku jaket.
- Aktifkan backup iCloud otomatis supaya foto tetap aman walau HP rusak.
- Kalau terlanjur kehujanan, matikan iPhone dulu sebelum sampai rumah.

## Service iPhone terdekat di Lumajang

BSS.id ada di Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang, barat Indomaret Suwandak, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. Kirim pesan dulu lewat WhatsApp 0823-3452-2055, ceritakan kapan iPhone kena air dan apa yang sudah dilakukan. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`
  },
  {
    id: 88,
    slug: 'face-id-iphone-12-tidak-berfungsi-lumajang',
    title: 'Face ID iPhone 12 Hilang, Harus Ketik Kode Terus? Penyebab dan Servis Face ID di Lumajang',
    category: 'kerusakan',
    tanggal: '2026-12-28',
    keywords: ['face id iphone 12 tidak berfungsi', 'face id iphone hilang', 'face id tidak tersedia', 'servis face id iphone lumajang', 'service iphone 12 lumajang', 'service iphone lumajang', 'service iphone terdekat'],
    excerpt: 'Face ID iPhone 12 tiba-tiba hilang dan tiap buka HP atau bayar QRIS harus ketik kode? Ini penyebab umumnya dan cara BSS.id Lumajang mengeceknya.',
    content: `"Mas, Face ID-ku hilang. Tiap buka HP sama bayar QRIS harus ketik kode terus." Keluhan seperti ini sering kami dengar di meja servis BSS.id Lumajang. Kelihatannya sepele, tapi kalau setiap buka kunci, login aplikasi bank, dan bayar QRIS harus mengetik kode, lama-lama sangat merepotkan. Kabar baiknya, Face ID yang hilang tidak selalu berarti iPhone harus ganti mesin.

## Tanda Face ID iPhone 12 bermasalah

- iPhone selalu minta kode sandi, padahal wajah sudah di depan layar.
- Muncul tulisan "Face ID Tidak Tersedia" atau "Coba atur Face ID nanti".
- Menu Face ID di Pengaturan tidak bisa dipakai untuk mendaftarkan wajah baru.
- Aplikasi bank dan e-wallet tidak lagi menawarkan login atau bayar pakai wajah.

## Coba ini dulu di rumah

- Bersihkan area poni di atas layar dari debu dan minyak.
- Lepas tempered glass atau casing yang menutupi sensor di bagian atas.
- Restart iPhone dan pastikan iOS sudah versi terbaru.
- Buka Pengaturan, lalu Face ID & Kode Sandi, dan coba Atur Ulang Face ID.

Kalau setelah langkah di atas Face ID tetap tidak bisa diatur, besar kemungkinan masalahnya ada di dalam, jadi perlu dicek teknisi.

## Penyebab yang sering kami temukan

Face ID bekerja memakai beberapa sensor kecil di bagian atas layar yang terhubung ke mesin lewat kabel fleksibel dan konektor. Pada kasus di video hari ini, penyebabnya konektor Face ID yang longgar, sehingga modulnya perlu diperbaiki. Penyebab lain yang umum adalah benturan yang membuat sensor bergeser, sisa air yang masuk ke area atas, atau bongkar pasang layar di tempat yang kurang paham.

Sensor Face ID di iPhone 12 berpasangan dengan mesinnya. Karena itu modul Face ID tidak bisa asal ditukar dengan modul dari iPhone lain, dan perbaikannya perlu teknisi yang paham. Penjelasan lebih umum soal komponen Face ID ada di [iPhone Face ID rusak Lumajang](/articles/iphone-face-id-rusak-lumajang).

## Proses servis Face ID di BSS.id Lumajang

Teknisi mengecek iPhone di depan kamu untuk mencari bagian mana yang bermasalah. Penyebab dan biayanya dijelaskan dulu sebelum dikerjakan. Untuk kasus seperti konektor longgar, pengerjaannya bisa ditunggu. Kalau ternyata ada bagian yang perlu dipesan, teknisi akan menyampaikannya dulu. Biaya servis Face ID tergantung hasil cek, jadi silakan tanya lewat WhatsApp sebelum datang. Keluhan lain iPhone 12 juga bisa dicek sekalian, lihat [service iPhone 12 Lumajang](/articles/service-iphone-12-lumajang).

## Jangan dibongkar sendiri

Sensor Face ID termasuk bagian paling sensitif di iPhone. Membuka layar tanpa alat dan cara yang benar bisa membuat kabel fleksibelnya robek, dan Face ID malah tidak bisa diperbaiki lagi. Kalau kamu baru ganti layar di tempat lain lalu Face ID hilang, sebutkan hal itu ke teknisi supaya pengecekannya lebih cepat.

## Service iPhone terdekat di Lumajang

BSS.id ada di Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang, barat Indomaret Suwandak, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. Kami melayani Lumajang kota, Randuagung, Kedungjajang, Sukodono, Jatiroto, dan kecamatan sekitarnya. Kirim pesan dulu lewat WhatsApp 0823-3452-2055, sebutkan tipe iPhone dan kapan Face ID mulai hilang. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`

  },
  {
    id: 89,
    slug: 'garis-hijau-layar-iphone-14-pro-max-lumajang',
    title: 'Muncul Garis Hijau di Layar iPhone 14 Pro atau 14 Pro Max? Penyebab dan Biaya Ganti LCD di Lumajang',
    category: 'kerusakan',
    tanggal: '2026-12-28',
    keywords: ['garis hijau layar iphone', 'layar iphone 14 pro max bergaris', 'ganti lcd iphone lumajang', 'ganti lcd iphone 14 pro', 'service iphone lumajang', 'service iphone terdekat'],
    excerpt: 'Layar iPhone 14 Pro atau 14 Pro Max muncul garis hijau atau berkedip? Kenali penyebabnya dan cek biaya ganti LCD iPhone di BSS.id, service iPhone Lumajang.',
    content: `Satu garis hijau tipis yang tiba-tiba muncul di layar iPhone bisa bikin panik, apalagi kalau iPhone-nya iPhone 14 Pro atau 14 Pro Max yang masih terasa baru. Kadang garisnya muncul setelah iPhone jatuh, kadang tanpa sebab yang jelas, dan lama-lama bisa bertambah. Artikel ini menjelaskan apa yang biasanya terjadi, apa yang bisa kamu cek sendiri, dan berapa biaya ganti LCD iPhone 14 Pro dan 14 Pro Max di BSS.id Lumajang.

## Kenapa muncul garis hijau?

Layar iPhone 14 Pro dan 14 Pro Max memakai panel OLED. Garis berwarna yang menetap di posisi yang sama biasanya menandakan ada bagian panel yang bermasalah, misalnya karena benturan, tekanan di saku, atau kerusakan pada jalur di dalam panel. Penyebab pastinya baru bisa diketahui setelah iPhone dicek, karena gejala serupa kadang juga muncul dari konektor layar yang kurang rapat setelah iPhone pernah dibongkar. Kalau layarnya hijau penuh, bukan sekadar garis, baca [iPhone green screen Lumajang](/articles/iphone-green-screen-lumajang).

## Cek sendiri dulu

- Ambil screenshot saat garis terlihat. Kalau garis tidak ikut muncul di hasil screenshot, masalahnya ada di layar fisik, bukan di sistem.
- Restart iPhone. Kalau garis hilang setelah restart, perhatikan apakah muncul lagi dalam beberapa hari.
- Pastikan iOS sudah versi terbaru di Pengaturan, Umum, Pembaruan Perangkat Lunak.
- Perhatikan apakah garis bertambah, berkedip, atau sentuhan di area itu mulai tidak responsif.

Kalau garis tetap ada di posisi yang sama setelah langkah di atas, kemungkinan besar perlu ganti LCD. Gejala garis di tipe iPhone lain dibahas di [iPhone layar bergaris Lumajang](/articles/iphone-layar-bergaris-lumajang).

## Jangan tunggu terlalu lama

Garis di panel OLED sering bertambah seiring waktu. Selama layar masih menyala dan bisa disentuh, kamu masih bisa backup foto dan data dengan aman. Kalau layar sudah gelap total, proses backup jadi jauh lebih repot.

## Biaya ganti LCD iPhone 14 Pro dan 14 Pro Max di BSS.id

Harga dari pricelist BSS per 28 Desember 2026, sudah termasuk pemasangan dan lem.

- iPhone 14 Pro: Standart Rp 975.000 (garansi 7 hari), Premium Rp 1.250.000 (garansi 30 hari, gratis tempered glass dan prioritas pengerjaan), OLED Rp 2.150.000 (garansi 30 hari, presisi dan warna mendekati bawaan, gratis tempered glass).
- iPhone 14 Pro Max: Standart Rp 1.150.000 (garansi 7 hari), Premium Rp 1.350.000 (garansi 30 hari, gratis tempered glass dan prioritas pengerjaan), OLED Rp 2.350.000 (garansi 30 hari, presisi dan warna mendekati bawaan, gratis tempered glass).

## Mana yang sebaiknya dipilih?

Kalau kamu sering mengedit foto, menonton, atau ingin layar terasa paling mirip bawaan, pilih OLED. Premium cocok untuk pemakaian harian dengan warna di atas standart dan garansi 30 hari, dan kalau bermasalah dalam masa garansi, layarnya diganti baru tanpa biaya. Standart adalah pilihan paling hemat agar iPhone bisa dipakai normal lagi.

## Proses di BSS.id

iPhone dicek langsung di depan kamu untuk memastikan masalahnya memang di layar. Teknisi menjelaskan pilihan LCD beserta biayanya sebelum dikerjakan, lalu setelah dipasang, sentuhan, kecerahan, True Tone, dan Face ID dites bersama kamu. Cek kerusakan gratis.

## Service iPhone terdekat di Lumajang

BSS.id ada di Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang, barat Indomaret Suwandak, buka Senin sampai Sabtu 09.00 sampai 20.30 WIB. Kami melayani Lumajang kota, Klakah, Randuagung, Jatiroto, Pasirian, dan sekitarnya. Kirim foto atau video layar yang bergaris lewat WhatsApp 0823-3452-2055, supaya teknisi bisa bantu menilai sebelum kamu datang. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`

  },
  {
    id: 90,
    slug: 'fitur-tersembunyi-iphone-tips-trik',
    title: '25 Fitur Tersembunyi iPhone yang Jarang Orang Tahu, Wajib Coba Hari Ini',
    category: 'tips',
    tanggal: '2026-12-28',
    keywords: ['fitur tersembunyi iphone', 'tips dan trik iphone', 'trik iphone', 'cara pakai iphone', 'fitur rahasia iphone', 'tips iphone gen z'],
    excerpt: 'Ketuk punggung iPhone buat screenshot, spasi jadi trackpad, foto jadi stiker. Ini 25 fitur tersembunyi iPhone, lengkap dengan cara dan iOS yang dibutuhkan.',
    content: `Udah pakai iPhone bertahun-tahun, tapi yang kepakai cuma kamera, WhatsApp, sama TikTok? Sayang banget. Banyak fitur seru yang ngumpet di menu Pengaturan dan nggak pernah dikasih tahu waktu beli. Semua trik di bawah sudah dicocokkan ke panduan resmi Apple. Nama menunya ikut iPhone berbahasa Indonesia, jadi tinggal ikuti.

[[gambar:/artikel/fitur-tersembunyi-iphone.png|Gambar kartun empat trik iPhone: ketuk punggung untuk screenshot, tahan spasi untuk menggeser kursor, foto jadi stiker, dan iPhone jadi jam meja]]

Cek dulu versi iOS kamu di **Pengaturan > Umum > Mengenai**, karena beberapa trik butuh iOS yang lebih baru.

## Trik jari yang bikin temanmu melongo

- **Ketuk punggung iPhone:** ketuk dua atau tiga kali di belakang bodi, langsung screenshot, senter, atau buka app. Atur di **Pengaturan > Aksesibilitas > Sentuh > Ketuk Bagian Belakang**. Butuh iPhone 8 ke atas dengan iOS 14 ke atas.
- **Spasi jadi trackpad:** tahan tombol spasi, lalu geser. Kursor pindah persis ke huruf yang mau dibetulkan.
- **Salin pakai tiga jari:** cubit tiga jari untuk menyalin, renggangkan tiga jari untuk menempel.
- **Batal salah ketik:** geser tiga jari ke kiri untuk mengurungkan, ke kanan untuk mengulang.
- **Pilih teks secepat kilat:** ketuk dua kali untuk satu kata, ketuk tiga kali untuk satu paragraf.
- **Ngetik satu tangan:** tahan tombol emoji di papan ketik, lalu pilih papan ketik rata kiri atau kanan. Jempol nggak perlu melar lagi.
- **Papan ketik bergetar halus:** nyalakan **Haptik** di **Pengaturan > Bunyi & Haptik > Umpan Balik Papan Ketik**. Ngetik terasa kayak mencet tombol beneran.
- **Ketik singkatan, keluar kalimat panjang:** misalnya ketik "almt", keluar alamat rumah lengkap. Buat di **Pengaturan > Umum > Papan Ketik > Penggantian Teks**.

## Trik buat chat dan medsos

- **Foto jadi stiker:** buka foto, tahan objeknya sampai menyala, lepas, lalu pilih **Tambah Stiker**. Bisa dikasih efek juga. Butuh iPhone XR atau XS ke atas dengan iOS 17 ke atas.
- **Jadwalkan pesan:** di app Pesan, ketuk tombol tambah, pilih **Kirim Nanti**. Bisa sampai 14 hari ke depan, pas buat ucapan ulang tahun jam 00.00. Khusus iMessage, iOS 18 ke atas.
- **Salin sebagian isi chat:** di app Pesan, tahan gelembungnya, lalu pilih opsi untuk memilih teks. Bisa ambil nomor resinya saja, nggak harus satu pesan. Butuh iOS 26 ke atas.
- **Screenshot satu halaman penuh:** screenshot di Safari, ketuk gambar kecilnya, lalu pilih **Halaman penuh**. Nggak perlu lagi kirim 12 screenshot.
- **Rekam layar plus suara kamu:** buka Pusat Kontrol, tahan tombol rekam layar, nyalakan mikrofon, lalu mulai. Cocok buat bikin tutorial.

## Trik yang kepakai tiap hari

- **Cari judul lagu tanpa pasang app:** tambahkan kontrol **Kenali Musik** di Pusat Kontrol. Ada lagu enak di kafe, tinggal ketuk.
- **Lagu sendiri jadi nada dering:** simpan file MP3 atau M4A di bawah 30 detik di app **File**, tahan filenya, ketuk bagikan, lalu pilih opsi jadikan nada dering. Nggak perlu komputer lagi. Butuh iOS 26 ke atas.
- **Bagi Wi-Fi tanpa sebut kata sandi:** buka app **Kata Sandi**, pilih **Wi-Fi**, pilih jaringannya, lalu **Tampilkan Kode QR Jaringan**. Teman tinggal scan. Butuh iOS 18 ke atas.
- **iPhone jadi jam meja:** cas iPhone, letakkan menyamping dalam keadaan terkunci. Itu namanya **Siaga**, bisa menampilkan jam, foto, atau kalender. Butuh iOS 17 ke atas.
- **Suara hujan buat tidur atau belajar:** nyalakan **Bunyi Latar Belakang** dari Pusat Kontrol. Gratis dan tanpa iklan.
- **Atur lama tunda alarm:** nggak harus 9 menit lagi. Mulai iOS 26, lama tundanya bisa kamu pilih sendiri saat mengedit alarm.
- **Diingatkan telepon balik:** di app Telepon, geser panggilan tak terjawab ke kiri, ketuk ikon jam, lalu pilih waktunya. Butuh iOS 26 ke atas.
- **Senter bisa diatur terangnya:** nyalakan senter, lalu seret gambar senter di layar ke atas atau ke bawah.
- **Peta tanpa internet:** di app **Peta**, ketuk fotomu, pilih **Peta Offline**, lalu unduh daerahnya sebelum naik gunung. Belum tersedia di semua wilayah, jadi cek dulu.
- **Hapus foto dobel sekali ketuk:** buka **Foto > Koleksi > Utilitas > Duplikat**, lalu **Gabungkan**. Memori langsung lega. Butuh iOS 16 ke atas.
- **Hitung kurs dan satuan:** buka Kalkulator, ganti mode, pilih **Konversi**. Pas buat yang suka belanja dari luar negeri. Butuh iOS 18 ke atas.
- **Anti mabuk main HP di mobil:** nyalakan **Petunjuk Gerakan Kendaraan** di **Pengaturan > Aksesibilitas > Gerakan**. Muncul titik kecil di pinggir layar yang bergerak mengikuti mobil, dan ini dibuat Apple untuk mengurangi mual. Butuh iOS 18 ke atas.

## Kok punyaku nggak ada menunya?

Biasanya karena dua hal: iOS belum diperbarui, atau tipe iPhone-nya memang belum mendukung. iPhone XR, XS, dan XS Max berhenti di iOS 18, sedangkan iPhone 11 ke atas masih kebagian iOS 27. Coba cek **Pengaturan > Umum > Pembaruan Perangkat Lunak**.

Kalau Ketuk Bagian Belakang atau geser tiga jari sering nggak kebaca, coba lepas casing tebalnya dulu. Kalau layarnya memang suka mati rasa atau jalan sendiri, baca [iPhone ghost touch dan penyebabnya](/articles/iphone-ghost-touch-lumajang).

## Contoh harga ganti LCD iPhone di BSS

Trik jari nggak bakal enak kalau layarnya retak. Ini contoh harga beberapa tipe, sudah termasuk pemasangan.

[[harga:LCD:14,13,12,11,XR]]

Tipe iPhone kamu nggak ada di daftar? [Tanya harganya lewat WhatsApp](https://wa.me/6282334522055?text=Halo%20BSS%2C%20tipe%20iPhone%20saya%20tidak%20ada%20di%20daftar%20harga%20LCD.%20Tipe%20saya%3A%20), sebut tipe dan keluhannya.

## Lanjut baca

- [Trik kamera iPhone biar konten makin niat](/articles/trik-kamera-iphone-buat-konten-tiktok-instagram)
- [Cara bikin baterai iPhone irit seharian](/articles/cara-menghemat-baterai-iphone-seharian)
- [Setelan privasi iPhone biar nggak dikepoin](/articles/setelan-privasi-iphone-anti-kepo)`
  },
  {
    id: 91,
    slug: 'cara-menghemat-baterai-iphone-seharian',
    title: 'Baterai iPhone Cepat Habis? 15 Cara Bikin Irit Seharian yang Beneran Ngaruh',
    category: 'tips',
    tanggal: '2026-12-28',
    keywords: ['cara menghemat baterai iphone', 'baterai iphone cepat habis', 'baterai iphone boros', 'mode daya rendah iphone', 'tips baterai iphone', 'ganti baterai iphone lumajang'],
    excerpt: 'Baterai iPhone boros padahal baru siang? Ini 15 cara hemat baterai yang benar-benar ngaruh menurut Apple, dari kecerahan layar sampai sinyal lemah.',
    content: `Baru jam dua siang, baterai tinggal 20%. Relate? Sebelum nyalahin iPhone-nya, coba 15 langkah ini dulu. Yang ditulis di sini cuma yang memang ada dasarnya dari Apple atau hasil penelitian, bukan mitos yang muter-muter di grup.

[[gambar:/artikel/baterai-iphone-irit.png|Gambar kartun empat cara hemat baterai iPhone: redupkan layar, pakai Wi-Fi, Mode Daya Rendah, dan kurangi notifikasi]]

## Layar dulu, karena paling gampang

- **Turunkan kecerahan, bukan kontras.** Banyak yang ngira mengatur kontras bikin irit. Menu **Tingkatkan Kontras** itu gunanya supaya tulisan lebih mudah dibaca. Yang disebut Apple memperpanjang baterai adalah meredupkan layar. Buka Pusat Kontrol, geser tombol matahari ke bawah.
- **Nyalakan Kecerahan Otomatis.** Letaknya agak ngumpet: **Pengaturan > Aksesibilitas > Tampilan & Ukuran Teks**, paling bawah. Apple bilang mematikannya bisa bikin daya lebih boros.
- **Percepat layar mati.** Atur **Kunci-Auto** ke 30 detik atau 1 menit di **Pengaturan > Tampilan & Kecerahan**.
- **Mode Gelap, tapi lihat tipe iPhone-mu.** Mode Gelap cuma irit di layar OLED, yaitu iPhone X, XS, 11 Pro, dan seri 12 ke atas selain SE. Di iPhone XR, 11, dan SE layarnya LCD, jadi hampir nggak ada bedanya.

Seberapa irit Mode Gelap? Penelitian Purdue University di beberapa HP Android berlayar OLED menemukan hematnya cuma sekitar 3 sampai 9 persen saat kecerahan 30 sampai 50 persen. Saat kecerahan mentok 100 persen, hematnya bisa 39 sampai 47 persen. Jadi paling kerasa waktu kamu di luar ruangan.

## Sinyal dan internet

- **Pakai Wi-Fi kalau ada.** Menurut Apple, Wi-Fi lebih hemat daya daripada data seluler.
- **Mode Pesawat di tempat susah sinyal.** iPhone yang terus nyari sinyal itu boros. Lagi naik gunung atau di daerah blank spot, nyalakan saja kalau nggak butuh telepon.
- **5G Otomatis.** Untuk iPhone 12 ke atas, buka **Pengaturan > Seluler > Pilihan Data Seluler > Suara & Data**, lalu pilih 5G Otomatis.

## App yang diam-diam makan daya

- **Cari pelakunya.** Buka **Pengaturan > Baterai**, gulir ke bawah, dan lihat app mana yang paling banyak pakai baterai.
- **Ikuti saran dari iPhone.** Di halaman yang sama kadang muncul saran, misalnya kecerahan terlalu tinggi atau layar terlalu lama menyala. Ketuk dan ikuti.
- **Batasi app di latar belakang.** Di **Pengaturan > Umum**, buka penyegaran app di latar belakang (Background App Refresh), lalu matikan untuk app yang nggak penting.
- **Kurangi notifikasi.** Tiap notifikasi masuk, layar menyala. Matikan notif dari game dan toko online yang nggak kamu baca juga.

## Tombol penyelamat

- **Mode Daya Rendah.** Nyalakan dari Pusat Kontrol, nggak perlu nunggu 20%. Layar jadi lebih redup, layar mati lebih cepat, dan aktivitas latar belakang dikurangi. Mode ini mati sendiri setelah baterai terisi 80%.
- **Daya Adaptif (Adaptive Power).** Ada di **Pengaturan > Baterai > Mode Daya** untuk iPhone 15 Pro, seri 16, dan yang lebih baru dengan iOS 26 ke atas. iPhone belajar kebiasaanmu minimal 7 hari, lalu menyesuaikan sendiri di hari yang berat.
- **Suruh Siri.** Tangan lagi penuh? Minta Siri menyalakan Mode Daya Rendah.
- **Intip sisa waktu cas.** Mulai iOS 26, buka **Pengaturan > Baterai** saat dicas untuk melihat perkiraan berapa lama lagi penuh. Jadi tahu cukup nggak dicas sambil mandi.

## Habis update iOS kok malah boros?

Wajar. Setelah update, iPhone masih mengerjakan banyak hal di belakang layar. Apple menyarankan tunggu beberapa hari, baru dicek lagi.

## Kapan berarti baterainya yang minta diganti

Buka **Pengaturan > Baterai**, lalu **Kesehatan Baterai** (iPhone 15 ke atas) atau **Kesehatan & Pengisian Daya Baterai** (iPhone 14 ke bawah). Kalau muncul tulisan servis, HP mati sendiri padahal baterai masih ada, atau sudah irit tapi tetap ngedrop, setelan apa pun nggak akan banyak menolong. Baca juga [mitos dan fakta merawat baterai iPhone](/articles/mitos-fakta-merawat-baterai-iphone).

Kalau layar atau bodi belakang mulai terangkat, itu bisa jadi baterai kembung. Jangan ditekan, jangan dicas, langsung bawa ke teknisi.

## Contoh harga ganti baterai iPhone di BSS

Sudah termasuk pemasangan, dan pengerjaannya sekitar 45 menit sampai 1,5 jam.

[[harga:Baterai:14,13,12,11,XR]]

Tipe iPhone kamu nggak ada di daftar? [Tanya harga baterainya lewat WhatsApp](https://wa.me/6282334522055?text=Halo%20BSS%2C%20tipe%20iPhone%20saya%20tidak%20ada%20di%20daftar%20harga%20baterai.%20Tipe%20saya%3A%20). Penjelasan pilihan baterainya ada di [ganti baterai iPhone Lumajang](/articles/ganti-baterai-iphone-lumajang).`
  },
  {
    id: 92,
    slug: 'mitos-fakta-merawat-baterai-iphone',
    title: '9 Mitos Baterai iPhone yang Masih Dipercaya, Plus Cara Merawatnya Biar Awet',
    category: 'tips',
    tanggal: '2026-12-28',
    keywords: ['mitos baterai iphone', 'cara merawat baterai iphone', 'battery health iphone turun', 'cas iphone semalaman', 'batas pengisian daya iphone', 'ganti baterai iphone lumajang'],
    excerpt: 'Cas semalaman bikin rusak? Tutup semua app bikin irit? Ini 9 mitos baterai iPhone, jawaban dari Apple, dan cara menjaga battery health.',
    content: `"Jangan dicas semalaman, nanti meledak." "Tutup semua app biar irit." Pasti pernah dengar. Masalahnya, sebagian nasihat itu salah, dan ada yang malah bikin baterai lebih boros. Yuk dibedah satu-satu.

[[gambar:/artikel/mitos-baterai-iphone.png|Gambar kartun mitos dan fakta baterai iPhone: tutup app, cas semalaman, bahaya panas, dan batas pengisian 80%]]

## Mitos 1: Menutup semua app bikin baterai irit

**Salah.** App yang nggak kamu buka umumnya dibekukan oleh iPhone. Waktu ada pengguna yang bertanya apakah perlu menutup app demi baterai, Craig Federighi, petinggi software Apple, menjawab singkat: "no and no." Tutup app kalau macet saja.

## Mitos 2: Cas semalaman merusak baterai

**Tidak sesederhana itu.** Apple bilang mengecas semalaman boleh, karena iPhone berhenti mengisi saat penuh. Yang jadi musuh adalah panas. Jadi jangan dicas di bawah bantal, dan lepas casing kalau HP terasa panas.

## Mitos 3: Baterai harus habis sampai 0% dulu

**Salah.** Baterai iPhone memakai lithium-ion. Mengecas sedikit-sedikit sepanjang hari nggak merusak. Satu siklus dihitung dari total pemakaian 100%, bukan dari berapa kali kamu colok.

## Mitos 4: Mode Gelap pasti irit di semua iPhone

**Tergantung layarnya.** Hematnya terasa di layar OLED, terutama saat layar terang. Di iPhone XR, 11, dan SE yang layarnya LCD, hampir nggak ada bedanya.

## Mitos 5: Mengubah kontras bikin baterai awet

**Salah sasaran.** Tingkatkan Kontras dibuat supaya tulisan lebih mudah dibaca. Yang ngaruh ke baterai adalah **kecerahan** layar.

## Mitos 6: Wi-Fi dan Bluetooth harus dimatikan terus

**Nggak perlu.** Menurut Apple, keduanya hanya memakai sedikit sekali daya saat menganggur. Malah internetan lewat Wi-Fi lebih hemat daripada lewat data seluler.

## Mitos 7: HP panas dimasukkan kulkas biar cepat dingin

**Jangan.** Perubahan suhu mendadak bisa menimbulkan embun, dan air adalah musuh mesin. Cukup lepas casing, cabut charger, dan taruh di tempat teduh. Kalau sering panas tanpa sebab, baca [penyebab iPhone panas](/articles/iphone-panas-lumajang).

## Mitos 8: Battery health turun berarti baterainya jelek

**Turun itu normal.** Semua baterai menua. Menurut Apple, baterai iPhone 14 ke bawah dirancang menyisakan 80% kapasitas setelah 500 siklus penuh, dan iPhone 15 setelah 1.000 siklus, dalam kondisi ideal.

## Mitos 9: Semua charger sama saja

**Beda.** Charger kabel 7,5 watt ke bawah bikin pengisian lambat, dan iPhone menandainya sebagai **Pengisi Daya Lambat** di **Pengaturan > Baterai**. Pakai charger dan kabel yang layak, dan jangan mengecas kalau port-nya basah.

## Cara merawat yang memang ngaruh

- **Jauhkan dari panas.** Apple menyebut suhu paling pas 16 sampai 22 derajat, dan menyarankan jangan memakai atau mengecas di atas 35 derajat. Jadi jangan ditinggal di dasbor mobil atau jok motor yang kena matahari.
- **Pasang batas 80%.** Untuk iPhone 15 ke atas, buka **Pengaturan > Baterai > Pengisian Daya**, lalu pilih batas 80 sampai 95 persen. Cocok buat kamu yang sering di dekat colokan.
- **Biarkan pengisian optimal menyala.** Fitur bawaan ini menahan pengisian di 80% dan melanjutkannya menjelang jam kamu biasa mencabut.
- **Mau disimpan lama?** Isi sekitar 50%, matikan, lalu simpan di tempat sejuk. Isi lagi tiap 6 bulan.

Mau yang praktis buat dipakai hari ini? Lanjut ke [15 cara bikin baterai iPhone irit seharian](/articles/cara-menghemat-baterai-iphone-seharian).

## Kalau sudah waktunya ganti

Tandanya: muncul tulisan servis di menu kesehatan baterai, HP mati sendiri, atau kapasitasnya sudah di bawah 80% dan kamu kewalahan nyari colokan. Ini contoh harganya di BSS, sudah termasuk pemasangan.

[[harga:Baterai:13 Pro,13,12 Pro,11,XR]]

Tipe lain? [Tanya lewat WhatsApp](https://wa.me/6282334522055?text=Halo%20BSS%2C%20mau%20tanya%20harga%20ganti%20baterai%20iPhone.%20Tipe%20saya%3A%20), sebut tipe iPhone dan angka battery health-nya.`
  },
  {
    id: 93,
    slug: 'trik-kamera-iphone-buat-konten-tiktok-instagram',
    title: '20 Trik Kamera iPhone Biar Konten TikTok dan Instagram Kamu Makin Niat',
    category: 'tips',
    tanggal: '2026-12-28',
    keywords: ['trik kamera iphone', 'tips foto iphone', 'cara edit video iphone', 'kamera iphone buat tiktok', 'tips konten iphone', 'kamera iphone blur'],
    excerpt: 'Foto miring, video goyang, wajah gelap? Ini 20 trik kamera iPhone buat konten TikTok dan Instagram, tanpa beli alat dan tanpa app tambahan.',
    content: `Konten bagus nggak harus pakai iPhone terbaru. Seringnya cuma karena setelannya belum disentuh. Ini 20 trik kamera bawaan iPhone, dari yang paling gampang.

[[gambar:/artikel/trik-kamera-iphone.png|Gambar kartun empat trik kamera iPhone: grid, kunci fokus, foto malam, dan tahan tombol untuk merekam]]

## Setel sekali, enak selamanya

- **Nyalakan Grid dan Level.** Buka **Pengaturan > Kamera**, nyalakan **Grid** dan **Level**. Garisnya membantu posisi objek, dan foto nggak miring lagi.
- **Selfie nggak kebalik.** Di menu yang sama, nyalakan **Cerminkan Kamera Depan**. Hasilnya sama dengan yang kamu lihat di layar.
- **Tekan volume buat beruntun.** Nyalakan **Gunakan Volume Naik untuk Foto Beruntun**. Tahan tombolnya waktu teman lompat, lalu pilih yang paling pas.
- **Warna nggak loncat-loncat.** Di **Pengaturan > Kamera > Rekam Video**, nyalakan **Kunci Imbang Putih** supaya warna video tetap sama saat cahaya berubah.
- **Lap lensanya.** Sepele, tapi foto berkabut sering cuma karena sidik jari.

## Trik saat motret

- **Kunci fokus dan cahaya.** Tahan jari di objek sampai muncul **Kunci AE/AF**, lalu geser naik atau turun buat mengatur terang. Ampuh buat foto dengan cahaya dari belakang.
- **Timer 3, 5, atau 10 detik.** Taruh HP, lari ke posisi, nggak perlu minta tolong orang.
- **Malam jangan pakai flash.** Mulai iPhone 11, Mode Malam menyala sendiri di tempat gelap. Kuncinya satu: tangan diam sampai selesai.
- **Foto super dekat.** Dekatkan sampai sekitar 2 cm, kamera pindah ke mode makro sendiri. Ini hanya ada di model yang mendukung, misalnya iPhone 13 Pro, 14 Pro, 15 Pro, dan 16.
- **Air terjun halus kayak sutra.** Potret pakai Live Photo, buka fotonya, ketuk **Live**, lalu pilih **Pencahayaan Lama**. Coba di Tumpak Sewu, hasilnya beda.

## Trik saat bikin video

- **Tahan tombol rana.** Dari mode Foto, tahan tombolnya, langsung merekam. Geser ke gambar gembok supaya jarimu bebas.
- **Foto sambil merekam.** Waktu video jalan, ketuk tombol putih di layar. Dapat video dan fotonya sekaligus.
- **Ganti kualitas tanpa buka Pengaturan.** Di mode Video, ketuk angka resolusi dan fps di atas layar.
- **Jeda di tengah rekaman.** Di iOS terbaru ada tombol **Jeda**, jadi beberapa adegan langsung nyambung dalam satu video.
- **Jalan sambil rekam tetap halus.** Pakai **Mode Aksi** di iPhone 14 ke atas.
- **Latar blur ala film.** Pakai mode **Sinematik** di iPhone 13 ke atas. Titik fokusnya masih bisa diganti setelah direkam.
- **Slo-mo di bagian tertentu saja.** Rekam di mode **Slo-mo**, buka videonya, ketuk **Edit**, lalu geser garis untuk memilih bagian yang lambat.
- **Awan bergerak cepat.** Pakai mode **Selang Waktu** dan sandarkan HP supaya nggak goyang. Matahari terbit di Lumajang cocok banget.
- **AirPods jadi remote kamera.** Tekan batang AirPods untuk memotret atau mulai merekam. Butuh AirPods 4 atau AirPods Pro 2 ke atas dengan iOS 26 ke atas.
- **Ambil foto dari video.** Di iOS 27, putar video, jeda di momen terbaik, ketuk tombol titik tiga, lalu **Simpan Bingkai Video sebagai Foto**. Kualitasnya lebih baik daripada screenshot.

## Bonus: rekam layar buat tutorial

Buka Pusat Kontrol, tahan tombol rekam layar, dan nyalakan mikrofon kalau mau sambil ngomong. Trik lain ada di [25 fitur tersembunyi iPhone](/articles/fitur-tersembunyi-iphone-tips-trik).

## Sudah dicoba semua tapi masih blur?

Coba bandingkan: lepas casing dan pelindung lensa, bersihkan lensa, lalu foto lagi. Kalau tetap blur, bergetar, atau layarnya hitam, kemungkinan modul kameranya yang bermasalah. Penjelasannya ada di [iPhone kamera tidak berfungsi](/articles/iphone-kamera-tidak-berfungsi-lumajang).

## Contoh harga ganti kamera belakang iPhone di BSS

[[harga:Kamera:15,13 Pro,13,11 Pro,XR]]

Tipe kamu nggak ada di daftar? [Tanya harganya lewat WhatsApp](https://wa.me/6282334522055?text=Halo%20BSS%2C%20kamera%20iPhone%20saya%20bermasalah.%20Tipe%20saya%3A%20). Kirim sekalian contoh foto yang blur, biar CS lebih gampang bantu.`
  },
  {
    id: 94,
    slug: 'setelan-privasi-iphone-anti-kepo',
    title: 'Anti Kepo! 14 Setelan Privasi iPhone yang Wajib Kamu Nyalakan',
    category: 'tips',
    tanggal: '2026-12-28',
    keywords: ['setelan privasi iphone', 'cara mengunci aplikasi iphone', 'menyembunyikan aplikasi iphone', 'menyembunyikan foto iphone', 'iphone hilang dicuri', 'tips keamanan iphone'],
    excerpt: 'Teman pinjam HP, galeri ikut dibuka? Kunci app, sembunyikan foto, dan siapkan iPhone sebelum hilang dengan 14 setelan privasi ini.',
    content: `Pernah minjemin HP buat lihat satu foto, eh galerinya digeser terus? Atau khawatir isi HP kebuka kalau sampai hilang? Tenang, iPhone sudah punya tamengnya. Tinggal dinyalakan.

[[gambar:/artikel/privasi-iphone.png|Gambar kartun empat setelan privasi iPhone: kunci app, sembunyikan foto, matikan Lokasi Tepat, dan Perlindungan Perangkat Dicuri]]

## Biar aman waktu HP dipinjam

- **Kunci app pakai wajah.** Tahan ikon app di Layar Utama, lalu pilih opsi wajibkan Face ID. Butuh iOS 18 ke atas.
- **Sembunyikan app sekalian.** Dari menu yang sama ada pilihan sembunyikan. App pindah ke folder **Tersembunyi** di Perpustakaan App dan nggak muncul di pencarian. App bawaan iPhone nggak bisa disembunyikan, hanya app dari App Store.
- **Sembunyikan foto.** Buka foto, ketuk tombol Lainnya, pilih **Sembunyikan**. Albumnya terkunci Face ID. Mau lebih rapi lagi, matikan **Tampilkan Album Tersembunyi** di **Pengaturan > App > Foto**.
- **Kunci catatan rahasia.** Di app **Catatan**, buka catatannya, ketuk tombol tindakan, lalu pilih **Kunci**. Judulnya masih kelihatan di daftar, jadi jangan tulis rahasianya di judul.
- **Kunci HP di satu app.** Namanya **Akses Terpandu**, ada di **Pengaturan > Aksesibilitas**. Buka app-nya, nyalakan, dan orang yang pinjam nggak bisa pindah ke app lain. Pas juga buat adik yang suka pencet sembarangan. Ingat, selama fitur ini aktif, panggilan darurat nggak tersedia.
- **Notifikasi jangan pamer isi chat.** Di **Pengaturan > Notifikasi > Tampilkan Pratinjau**, pilih supaya isinya muncul hanya saat iPhone terbuka.

## Biar app nggak kepo

- **Lokasi secukupnya.** Di **Pengaturan > Privasi & Keamanan > Layanan Lokasi**, cek satu per satu. Matikan **Lokasi Tepat** untuk app yang cukup tahu kotamu saja.
- **Tolak pelacakan.** Di **Pengaturan > Privasi & Keamanan > Pelacakan**, atur app mana yang boleh melacak aktivitasmu.
- **Saring pesan orang asing.** Di app **Pesan**, ketuk tombol filter, pilih **Kelola Pemfilteran**, lalu nyalakan **Saring Pengirim yang Tidak Dikenal**. Butuh iOS 26 ke atas.
- **Hapus jejak tempat yang kamu datangi.** Di app **Peta**, buka **Tempat > Pernah Dikunjungi**, gulir ke bawah, lalu **Hapus Riwayat**. Fitur ini belum ada di semua wilayah.

## Siap-siap sebelum HP hilang

- **Nyalakan Perlindungan Perangkat Dicuri.** Ada di **Pengaturan > Face ID & Kode Sandi**, butuh iOS 17.3 ke atas. Kalau iPhone berada jauh dari tempat biasa, hal penting seperti membuka kata sandi tersimpan wajib pakai Face ID, nggak bisa cuma kode. Mengganti kata sandi Akun Apple pun harus menunggu satu jam.
- **Pastikan Lacak iPhone aktif.** Cek di **Pengaturan > nama kamu > Lacak**. Harus dinyalakan sebelum hilang, bukan sesudah.
- **Jangan pakai kode 123456.** Pakai kode yang nggak gampang ditebak, dan tutupi waktu mengetik di tempat umum.
- **Rajin update iOS.** Update menutup celah keamanan. Sekarang ini bahkan WhatsApp meminta pengguna iOS lama untuk memperbarui, ceritanya ada di [kenapa iPhone tidak bisa pakai WhatsApp](/articles/iphone-tidak-bisa-whatsapp-harus-update-ios).

## Bonus: terlanjur salah kirim

Di iMessage, tahan gelembung pesannya, lalu pilih **Urung Kirim**. Batasnya 2 menit. Kalau cuma typo, pilih **Edit**, batasnya 15 menit. Hati-hati, penerima tetap bisa lihat versi sebelum diedit.

## Kalau Face ID-nya nggak mau jalan

Banyak setelan di atas mengandalkan Face ID. Kalau iPhone terus minta kode, atau muncul tulisan Face ID tidak tersedia, cek [penyebab Face ID iPhone rusak](/articles/iphone-face-id-rusak-lumajang). Biayanya tergantung hasil pengecekan, jadi [tanya dulu lewat WhatsApp](https://wa.me/6282334522055?text=Halo%20BSS%2C%20Face%20ID%20iPhone%20saya%20bermasalah.%20Tipe%20saya%3A%20) dan sebut tipe iPhone kamu.`
  },
  {
    id: 95,
    slug: 'trik-iphone-buat-sekolah-dan-kuliah',
    title: '17 Trik iPhone Buat Anak Sekolah dan Kuliah, Tugas Beres Lebih Cepat',
    category: 'tips',
    tanggal: '2026-12-28',
    keywords: ['trik iphone buat pelajar', 'tips iphone mahasiswa', 'scan dokumen iphone', 'catatan matematika iphone', 'salin teks dari foto iphone', 'tips belajar iphone'],
    excerpt: 'Scan tugas jadi PDF, salin teks dari papan tulis, hitung rumus langsung di catatan. Ini 17 trik iPhone buat pelajar dan mahasiswa.',
    content: `iPhone bukan cuma buat scroll. Banyak alat bawaannya yang bisa menghemat waktu nugas, tanpa langganan dan tanpa pasang app aneh-aneh.

[[gambar:/artikel/iphone-buat-sekolah.png|Gambar kartun empat trik iPhone untuk pelajar: scan tugas jadi PDF, salin teks papan tulis, catatan matematika, dan suara hujan]]

## Urusan catatan dan tugas

- **Scan tugas jadi PDF.** Buka app **Catatan**, ketuk tombol lampiran, pilih **Pindai Dokumen**. Arahkan ke kertas, iPhone memotret dan merapikan tepinya sendiri. Bisa banyak halaman dalam satu file.
- **Ketik buku tanpa ngetik.** Di Catatan, ketuk lampiran, pilih **Pindai Teks**, arahkan ke paragrafnya, lalu **Sisipkan**. Teksnya langsung masuk.
- **Salin teks dari papan tulis.** Arahkan Kamera ke tulisan, ketuk tombol **Deteksi Teks**, lalu **Salin**. Butuh iPhone XR atau XS ke atas. Tulisan cetak biasanya lebih akurat daripada tulisan tangan.
- **Terjemahkan langsung.** Dari menu yang sama, pilih **Terjemahkan**. Ketersediaannya tergantung bahasa.
- **Rumus yang menghitung sendiri.** Buka **Kalkulator**, ganti mode ke **Catatan Matematika**, tulis soalnya, akhiri dengan tanda sama dengan. Hasilnya muncul. Bisa pakai variabel juga. Butuh iOS 18 ke atas. Pakai buat ngecek jawaban ya, bukan pas ujian.
- **Coretan jadi rapi.** Saat mencoret screenshot atau foto, gambar lingkaran, panah, atau segitiga, lalu tahan sebentar di ujungnya. Bentuknya dirapikan sendiri.
- **Konversi satuan.** Masih di Kalkulator, pilih **Konversi** untuk panjang, berat, kecepatan, sampai mata uang.

## Baca materi lebih enak

- **Hapus gangguan di website.** Di Safari, buka menu halaman, pilih **Sembunyikan Item yang Mengganggu**, lalu ketuk bagian yang bikin risih. Butuh iOS 18 ke atas.
- **Artikel dibacain.** Dari menu yang sama, pilih **Dengarkan Halaman**. Enak buat di jalan. Hanya untuk halaman yang mendukung.
- **Simpan satu halaman penuh.** Screenshot di Safari, ketuk gambar kecilnya, pilih **Halaman penuh**.
- **Kirim link yang langsung ke kalimatnya.** Di Safari, blok kalimat penting, lalu pilih opsi salin tautan dengan sorotan (Copy Link with Highlight). Teman kelompokmu langsung mendarat di bagian itu.

## Ngetik lebih cepat

- **Singkatan pribadi.** Ketik "nim", keluar NIM kamu lengkap. Buat di **Pengaturan > Umum > Papan Ketik > Penggantian Teks**.
- **Kursor presisi.** Tahan spasi, lalu geser. Betulin satu huruf di tengah paragraf jadi gampang.

## Biar fokus

- **Kunci diri di satu app.** Nyalakan **Akses Terpandu** di **Pengaturan > Aksesibilitas**, lalu atur batas waktunya. Selama 25 menit cuma bisa buka catatan. Selama aktif, panggilan darurat nggak tersedia, jadi matikan setelah selesai.
- **Deadline pakai alarm.** Di app **Pengingat**, buat tugas dengan jam, lalu nyalakan opsi mendesak (Urgent). Bunyinya seperti alarm, bukan notifikasi yang gampang kelewat. Butuh iOS 26.2 ke atas.
- **Suara hujan buat belajar.** Tambahkan **Bunyi Latar Belakang** ke Pusat Kontrol.
- **iPhone jadi jam meja.** Cas dan letakkan menyamping, mode **Siaga** menampilkan jam besar. Bonusnya, HP jadi nggak dipegang. Butuh iOS 17 ke atas.

## Memori penuh pas mau kumpul tugas?

- Hapus foto dobel di **Foto > Koleksi > Utilitas > Duplikat**.
- Lihat app paling rakus di **Pengaturan > Umum > Penyimpanan iPhone**.
- Nyalakan **Keluarkan App Tak Terpakai** di **Pengaturan > App > App Store**. App yang jarang dibuka dilepas, datanya tetap ada.

Kalau kapasitasnya memang sudah kekecilan, baca [upgrade storage iPhone](/articles/upgrade-storage-iphone-lumajang).

## HP rewel di tengah semester

Data tugas lebih penting dari HP-nya. Nyalakan cadangan iCloud, terutama kalau layar mulai bergaris atau HP suka mati sendiri. Mau perkiraan biaya dulu? Lihat [daftar harga service iPhone](/articles/harga-service-iphone-lumajang-desember-2026), atau [chat CS BSS lewat WhatsApp](https://wa.me/6282334522055?text=Halo%20BSS%2C%20mau%20tanya%20servis%20iPhone.%20Tipe%20dan%20keluhan%20saya%3A%20) kalau tipe kamu nggak ada di sana.`
  },
  {
    id: 96,
    slug: 'iphone-tidak-bisa-whatsapp-harus-update-ios',
    title: 'Kenapa iPhone Tidak Bisa Pakai WhatsApp? Cek Versi iOS Kamu Dulu',
    category: 'tips',
    tanggal: '2026-12-28',
    keywords: ['iphone tidak bisa whatsapp', 'whatsapp tidak support iphone', 'whatsapp minta update ios', 'ios 18 whatsapp', 'whatsapp iphone lama', 'iphone 6 whatsapp'],
    excerpt: 'WhatsApp tiba-tiba minta update, keluar sendiri, atau tidak bisa dibuka di iPhone? Ini batas iOS per Desember 2026 dan cara mengatasinya tanpa kehilangan chat.',
    content: `WhatsApp di iPhone tiba-tiba keluar sendiri, muncul peringatan harus update, atau nggak bisa dibuka sama sekali? Pertanyaan ini lagi sering masuk ke BSS. Kabar baiknya, sebagian besar kasus beres dengan update iOS, dan chat kamu nggak harus hilang.

[[gambar:/artikel/iphone-tidak-bisa-whatsapp.png|Gambar kartun urutan mengatasi iPhone tidak bisa WhatsApp: cek versi iOS, cadangkan chat, lalu update iOS]]

Info di halaman ini per 28 Desember 2026.

## Ada dua penyebab yang beda

**1. iOS-nya terlalu lama.** Sejak 30 November 2026, WhatsApp dan WhatsApp Business hanya jalan di iOS 15.5 ke atas. Di bawah itu, app-nya berhenti berfungsi.

**2. iOS-nya punya celah keamanan.** Ini yang bikin bingung, karena iOS 18 pun bisa kena. Awal Desember 2026 WhatsApp mulai menampilkan peringatan "iOS update required" di iPhone yang iOS-nya punya celah berbahaya. Akun yang terdeteksi bermasalah langsung dikeluarkan, dan baru bisa masuk lagi setelah iOS diperbarui. WhatsApp bilang dalam beberapa minggu ke depan semua iPhone dengan iOS yang rentan wajib update supaya tetap bisa memakai WhatsApp. Jangan ditunda.

Jadi masalahnya bukan iOS 18 secara keseluruhan, tapi iOS 18 yang belum diperbarui.

## Versi iOS yang diminta update

Menurut daftar WABetaInfo, situs yang rutin memantau WhatsApp, versi yang rentan adalah:

- iOS 15 sampai 15.8.6
- iOS 16 sampai 16.7.14
- iOS 17 sampai 17.4.4
- iOS 18.4 sampai 18.7.6

Paling aman, pasang versi terbaru yang tersedia untuk tipe kamu.

## iPhone kamu mentoknya di iOS berapa?

- **iPhone 11 ke atas, SE 2020, dan SE 2022:** bisa sampai iOS 27.3.1.
- **iPhone XR, XS, dan XS Max:** iOS 18.7.13.
- **iPhone 8, 8 Plus, dan X:** iOS 16.7.16.
- **iPhone 6s, 6s Plus, 7, 7 Plus, dan SE pertama:** iOS 15.8.8.
- **iPhone 5s, 6, dan 6 Plus:** iOS 12.5.8. Ini di bawah batas WhatsApp, jadi sudah nggak bisa dipakai buat WhatsApp.

## Cara update tanpa kehilangan chat

1. Cek versi iOS di **Pengaturan > Umum > Mengenai**.
2. Cadangkan chat dulu. Di WhatsApp buka **Pengaturan > Chat > Cadangan Chat**, lalu cadangkan sekarang. Kalau gagal atau sudah terlanjur keluar, cadangkan seluruh iPhone lewat iCloud atau komputer.
3. Sambungkan ke Wi-Fi dan charger.
4. Buka **Pengaturan > Umum > Pembaruan Perangkat Lunak**, lalu unduh dan instal.
5. Setelah iPhone menyala lagi, perbarui WhatsApp di App Store.
6. Masuk pakai nomor yang sama. Pastikan kartu SIM aktif supaya kode verifikasinya masuk.

**Jangan hapus WhatsApp sebelum chat dicadangkan.** Menghapus app-nya bisa bikin chat ikut hilang, dan nggak menyelesaikan masalah kalau penyebabnya iOS.

Jangan juga berikan kode verifikasi ke siapa pun, termasuk yang mengaku dari WhatsApp atau tukang servis.

## Tidak bisa update?

- **Memori penuh:** hapus video besar atau foto dobel dulu. Bisa juga update lewat komputer.
- **Tulisannya "sudah versi terbaru" padahal iOS lama:** artinya tipe iPhone kamu memang sudah mentok. Cocokkan dengan daftar di atas.
- **iOS sudah terbaru tapi WhatsApp tetap nggak jalan:** cek tanggal dan waktu supaya otomatis, perbarui WhatsApp, lalu mulai ulang iPhone.
- **iPhone mati di tengah update atau berhenti di logo Apple:** jangan dipaksa berkali-kali. Baca [iPhone stuck logo Apple](/articles/iphone-stuck-logo-apple-lumajang).

## Kalau iPhone-nya sudah mentok

Untuk iPhone 5s dan 6, jalan keluarnya pindah HP. Pertimbangkan minimal iPhone 11, karena masih kebagian iOS 27. Mau cari yang bekas? Baca dulu [langkah aman beli iPhone second](/articles/tips-beli-iphone-second-langkah-cek).

Masih bingung? [Chat CS BSS](https://wa.me/6282334522055?text=Halo%20BSS%2C%20WhatsApp%20di%20iPhone%20saya%20tidak%20bisa%20dipakai.%20Tipe%20dan%20versi%20iOS%20saya%3A%20), kirim tipe iPhone, versi iOS, dan screenshot pesan yang muncul.`
  },
  {
    id: 97,
    slug: 'tips-beli-iphone-second-langkah-cek',
    title: 'Mau Beli iPhone Second? 10 Langkah Cek Biar Nggak Zonk Saat COD',
    category: 'tips',
    tanggal: '2026-12-28',
    keywords: ['tips beli iphone second', 'cara cek iphone second', 'cek lcd iphone original', 'iphone bekas belum pernah dibongkar', 'cek imei iphone', 'beli iphone bekas lumajang'],
    excerpt: 'Jangan transfer dulu! Ini 10 langkah cek iPhone second saat COD: kunci iCloud, IMEI, riwayat part, LCD asli, baterai, sampai pertanyaan buat penjual.',
    content: `iPhone second bisa jadi cara paling masuk akal buat punya iPhone. Bisa juga jadi cara paling cepat buat nyesel. Bedanya cuma satu: dicek atau nggak. Simpan halaman ini, buka lagi waktu COD, lalu ikuti dari atas ke bawah.

[[gambar:/artikel/beli-iphone-second.png|Gambar kartun empat cek beli iPhone second: COD di tempat ramai, cocokkan IMEI, tes layar hitam, dan hindari yang terkunci akun lama]]

## Sebelum ketemuan: tanya ini ke penjual

- Tipe, kapasitas, dan warnanya apa? iBox, inter, atau bekas operator luar?
- Pernah servis? Bagian apa yang diganti, dan di mana?
- Battery health berapa? Minta screenshot.
- Face ID, True Tone, dan semua kamera normal?
- Pernah kena air atau jatuh?
- Akun Apple-nya masih bisa dikeluarkan di depan saya?
- Ada dus, nota, atau garansi toko?
- Kalau ternyata nggak sesuai, bisa dikembalikan berapa hari?

Penjual yang jujur biasanya santai menjawab. Kalau jawabannya muter-muter atau kamu disuruh cepat transfer, mundur saja.

## 10 langkah cek saat COD

1. **Pilih tempat ramai dan terang.** Bawa charger, headset kalau ada, dan SIM kamu sendiri. Jangan transfer sebelum semua langkah selesai.
2. **Cek fisik.** Lihat celah antara layar dan bodi, bekas congkelan, baut bawah yang lecet, dan penyok di pojok. Buka laci SIM dan senter ke dalam. Penanda di sana berubah merah kalau pernah kena cairan.
3. **Cek IMEI.** Tekan *#06#, cocokkan dengan **Pengaturan > Umum > Mengenai** dan dusnya. Lalu masukkan di situs resmi cek IMEI Kemenperin, dan Bea Cukai untuk unit dari luar negeri. IMEI yang nggak terdaftar berisiko nggak dapat sinyal operator Indonesia.
4. **Pasang SIM kamu.** Coba telepon dan internetan. Di menu Mengenai, bagian kunci operator harus tertulis tidak ada pembatasan SIM.
5. **Lihat riwayat part.** Masih di menu **Mengenai**, cari bagian riwayat suku cadang dan servis. Cara bacanya ada di bawah.
6. **Tes layar.** Geser satu ikon ke seluruh sudut layar, ketik di semua huruf, dan naikkan kecerahan sampai mentok.
7. **Tes Face ID dan True Tone.** Coba daftarkan wajah kamu, lalu nyalakan dan matikan True Tone di **Pengaturan > Tampilan & Kecerahan**.
8. **Tes baterai dan cas.** Buka kesehatan baterai di **Pengaturan > Baterai**, lalu colok charger dan pastikan terisi tanpa harus digoyang.
9. **Tes kamera, suara, dan tombol.** Foto pakai semua lensa, rekam video, rekam suara lalu putar, coba tombol volume, tombol samping, dan getar.
10. **Hapus dan aktivasi di depanmu.** Minta penjual keluar dari Akun Apple dan menghapus semua data. Tunggu sampai muncul layar Halo, lalu mulai atur pakai akunmu sendiri. Kalau iPhone minta akun pemilik lama, jangan dibeli.

## Cara tahu iPhone pernah dibongkar

Di iOS 15.2 ke atas, iPhone yang pernah diservis bisa menampilkan riwayat part di menu **Mengenai**. Tapi yang terdeteksi tergantung tipenya:

- **iPhone 12 ke atas:** baterai, layar, mesin, kamera depan dan belakang.
- **iPhone 11:** baterai dan layar.
- **iPhone XR, XS, dan SE 2020 ke atas:** baterai saja.
- **iPhone X ke bawah:** cek manual, karena riwayat ini nggak ada.

Cara membacanya:

- **Komponen asli Apple:** diganti dengan part asli lewat proses Apple.
- **Bekas:** part asli pindahan dari iPhone lain. Label ini muncul di iPhone 15 ke atas dengan iOS 18 ke atas.
- **Tidak dikenal:** part bukan asli, atau pemasangannya belum diverifikasi.
- **Nggak ada bagiannya:** nggak ada penggantian yang terdeteksi. Ini pertanda bagus, tapi bukan jaminan, apalagi di iPhone XR yang layarnya nggak ikut dicatat.

Part "tidak dikenal" bukan otomatis jelek. Banyak iPhone diservis dengan part non-Apple dan tetap normal. Yang jadi masalah kalau penjual bilang "semua ori" padahal tidak. Minta harganya disesuaikan.

## Cara membedakan LCD asli dan pengganti

- **Riwayat part:** cara paling jelas untuk iPhone 11 ke atas.
- **True Tone hilang atau nggak ngaruh:** tanda umum layar pernah diganti. Tapi ada layar pengganti yang True Tone-nya sudah dikembalikan, jadi jangan jadikan satu-satunya patokan.
- **Warna:** kekuningan, kebiruan, atau terangnya nggak rata.
- **Kecerahan:** mentoknya redup, atau naik turun sendiri.
- **Tes layar hitam:** iPhone X, XS, 11 Pro, dan seri 12 ke atas aslinya OLED. Buka gambar hitam polos di tempat gelap. Kalau hitamnya menyala keabu-abuan, layarnya sudah diganti jenis LCD. iPhone XR, 11, dan SE memang LCD dari pabrik, jadi tes ini nggak berlaku.
- **Sentuhan:** ada area yang nggak merespons, atau layar tetap menyala saat ditempel ke telinga.

## Awas, langsung tinggalkan kalau

- Muncul layar **iPhone Terkunci ke Pemilik**, atau penjual bilang "iCloud-nya nanti dikirim".
- Harganya jauh di bawah pasaran dengan alasan butuh uang cepat.
- Kamu nggak boleh mengecek, atau diminta DP sebelum lihat barang.
- iPhone sudah di layar Halo, tapi penjual menolak kamu coba aktivasi.

## Tipe yang masih aman buat beberapa tahun

Lihat juga umur iOS-nya. iPhone 11 ke atas masih kebagian iOS 27, sedangkan XR dan XS mentok di iOS 18. Ini penting, karena app seperti [WhatsApp mulai menolak iOS lama](/articles/iphone-tidak-bisa-whatsapp-harus-update-ios).

## Hitung biaya servisnya sekalian

Baterai lemah atau layar kurang bagus masih bisa jadi bahan nego. Ini contoh harga di BSS, sudah termasuk pemasangan.

[[harga:Baterai:13,12,11,XR]]

[[harga:LCD:13,12,11,XR]]

Tipe incaranmu nggak ada di daftar, atau mau tanya apakah bisa dicek teknisi sebelum deal? [Chat BSS lewat WhatsApp](https://wa.me/6282334522055?text=Halo%20BSS%2C%20saya%20mau%20beli%20iPhone%20second.%20Tipe%20yang%20saya%20incar%3A%20). Daftar lengkapnya ada di [harga service iPhone](/articles/harga-service-iphone-lumajang-desember-2026).`
  },
  {
    id: 98,
    slug: 'service-iphone-se-2020-lumajang',
    title: 'Service iPhone SE 2020 di Lumajang: Harga Ganti LCD dan Baterai, Plus Cara Cek Sebelum Servis',
    category: 'model',
    tanggal: '2026-12-29',
    keywords: ['service iphone se 2020 lumajang', 'ganti lcd iphone se 2020', 'ganti baterai iphone se 2020 lumajang', 'service iphone lumajang', 'service iphone terdekat', 'ganti lcd iphone lumajang', 'bss.id'],
    excerpt: 'iPhone SE 2020 layar pecah atau baterai cepat habis? Harga ganti LCD mulai Rp525.000 dan baterai mulai Rp265.000 di BSS.id Lumajang, plus yang perlu dicek dulu.',
    content: `iPhone SE 2020 (generasi kedua) jadi favorit banyak orang yang mau iPhone ringkas dengan tombol Home dan Touch ID. Bodinya kecil, enak digenggam, dan masih mendapat update iOS. Tapi karena bodinya kecil, baterainya juga kecil, sehingga setelah beberapa tahun keluhan baterai boros jadi hal yang paling sering ditemui. Keluhan kedua: layar pecah karena terjatuh dari saku atau meja.

Di artikel ini kamu bisa cek harga ganti LCD dan baterai iPhone SE 2020 di BSS.id Lumajang, beserta beberapa hal yang sebaiknya kamu cek sendiri sebelum servis.

## Pastikan dulu tipenya SE 2020

Tampilan iPhone SE 2020 mirip iPhone 8, dan part keduanya tidak selalu sama. Cara cek paling mudah: buka Pengaturan › Umum › Mengenai, lalu lihat Nama Model. Kalau tertulis iPhone SE (generasi ke-2), harga di bawah ini yang berlaku. Menyebutkan tipe yang tepat waktu chat WA membantu teknisi menyiapkan part yang benar. Untuk iPhone 8, lihat [service iPhone 8 Lumajang](/articles/service-iphone-8-lumajang).

## Masalah layar iPhone SE 2020

Gejala yang biasanya berarti LCD perlu diganti:

- Kaca retak atau pecah, termasuk retak halus di pinggir.
- Muncul garis, bercak, atau warna layar berubah.
- Sentuhan tidak terbaca di area tertentu, atau layar bergerak sendiri.

**Harga ganti LCD iPhone SE 2020** (sudah termasuk pemasangan dan lem, dari pricelist BSS per 29 Desember 2026):

- **Standart:** Rp525.000, garansi 7 hari. Layar dan touchscreen berfungsi normal, warna standar.
- **Premium:** Rp675.000, garansi 30 hari (4 kali lebih lama). Warna dan presisi di atas Standart, ganti baru tanpa biaya kalau bermasalah selama garansi, gratis tempered glass, dan prioritas pengerjaan.

[[harga:LCD:SE 2020]]

Tombol Home dan Touch ID pada iPhone menempel ke pasangan aslinya. Saat ganti layar, teknisi akan memindahkan tombol Home dari layar lama. Karena itu, jangan buang layar lamamu dan jangan bongkar sendiri sebelum dibawa ke teknisi. Info umum ada di [ganti LCD iPhone Lumajang](/articles/ganti-lcd-iphone-lumajang).

## Masalah baterai iPhone SE 2020

Tanda baterai sudah perlu diganti:

- Persen baterai turun cepat walau pemakaian ringan.
- HP mati sendiri di persen tertentu.
- Di Pengaturan › Baterai › Kesehatan Baterai muncul keterangan bahwa kesehatan baterai menurun secara signifikan.
- Layar terlihat terangkat. Ini bisa tanda baterai menggembung, jadi hentikan pengisian dan segera bawa ke tempat servis.

**Harga ganti baterai iPhone SE 2020** (sudah termasuk pemasangan, pengerjaan sekitar 45 menit sampai 1,5 jam):

- **Standart:** Rp265.000, garansi 7 hari, sel standar.
- **Premium:** Rp340.000, garansi 60 hari (8 kali lebih lama), sel premium dengan performa terbaik.

[[harga:Baterai:SE 2020]]

Info umum ada di [ganti baterai iPhone Lumajang](/articles/ganti-baterai-iphone-lumajang).

## Siapkan ini sebelum datang

1. Backup foto dan chat ke iCloud atau komputer.
2. Ingat kode sandi iPhone kamu, karena teknisi perlu mengetes fungsi setelah perbaikan.
3. Bawa charger kalau baterai sering mati, supaya HP bisa dicek dalam keadaan hidup.

## Servis iPhone SE 2020 di BSS.id

BSS.id adalah tempat service iPhone Lumajang yang bisa kamu datangi langsung. iPhone kamu dicek dulu, pilihan part dan biayanya dijelaskan sebelum dikerjakan, dan kamu bisa melihat prosesnya di depan teknisi. Progres servis dikabari lewat WhatsApp, dan garansi tercatat di sistem sesuai pilihan part.

- **Alamat:** Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang (barat Indomaret Suwandak)
- **Jam buka:** Senin–Sabtu, 09.00–20.30
- **WhatsApp:** 0823-3452-2055

Cari service iPhone terdekat untuk iPhone SE 2020? Chat WA BSS.id di 0823-3452-2055, kirim foto keluhannya, dan tanya stok LCD atau baterainya sebelum berangkat. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`

  },
  {
    id: 99,
    slug: 'iphone-15-pro-max-tidak-bisa-dicas-lumajang',
    title: 'iPhone 15 Pro Max Tidak Bisa Dicas? Penyebab dan Solusinya di Lumajang',
    category: 'kerusakan',
    tanggal: '2026-12-30',
    keywords: ['iphone 15 pro max tidak bisa dicas', 'iphone 15 pro max tidak bisa cas lumajang', 'port usb-c iphone 15 pro max', 'ganti baterai iphone 15 pro max lumajang', 'service iphone lumajang', 'service iphone terdekat', 'bss.id'],
    excerpt: 'iPhone 15 Pro Max dicolok tapi tidak mengisi, putus-sambung, atau berhenti di 80 persen? Ini yang bisa dicek sendiri dan kapan perlu dibawa ke BSS.id Lumajang.',
    content: `iPhone 15 Pro Max sudah pakai lubang cas USB-C. Kalau dicolok tapi tidak mengisi, putus-sambung, atau persennya tidak naik, jangan langsung panik. Sebagian penyebabnya bisa dicek sendiri di rumah, sebagian lagi perlu dicek teknisi.

## Cek dulu, mungkin bukan rusak

- **Berhenti di 80 persen.** iPhone 15 punya pilihan batas pengisian 80 persen di pengaturan Baterai. Kalau aktif, berhenti di 80 itu normal.
- **Muncul peringatan cairan.** Kalau lubang cas basah, iPhone bisa menolak mengisi lewat kabel dan memberi peringatan cairan terdeteksi. Cabut kabel, letakkan dengan lubang menghadap bawah, tunggu sampai kering. Jangan pakai hair dryer atau beras.
- **Kabel dan kepala charger.** Coba kabel USB-C dan adaptor lain yang pasti normal. Kabel yang sering ditekuk sering jadi penyebabnya.

## Bersihkan lubang USB-C dengan hati-hati

Lubang USB-C punya lidah kecil di tengah. Debu saku dan serat kain bisa memadat di dasar lubang, sehingga kabel tidak masuk penuh. Senter lubangnya. Kalau terlihat kotoran, bawa ke teknisi untuk dibersihkan. Jangan dicungkil pakai jarum atau benda logam, karena lidah di tengah bisa patah.

## Tanda masalahnya ada di dalam

- Kabel harus ditahan atau digoyang supaya mengisi.
- Kabel terasa longgar, tidak terasa "klik" saat masuk.
- Tetap tidak mengisi walau kabel dan charger sudah diganti, dan tidak ada peringatan cairan.
- Persen naik sangat lambat, atau malah turun saat dicas.
- iPhone mati dan tidak menyala walau sudah dicas lama.

Penyebabnya bisa port USB-C atau flexible-nya, baterai yang sudah lemah, atau jalur pengisian di mesin. Ini perlu dicek teknisi supaya tidak salah ganti part. Baca juga [ganti flexible port charger iPhone](/articles/ganti-flexible-port-charger-iphone-lumajang) dan [ganti IC cas iPhone](/articles/ganti-ic-cas-iphone-lumajang).

## Kalau ternyata baterainya

Kesehatan baterai bisa dilihat di Pengaturan › Baterai, dan jumlah siklusnya di Pengaturan › Umum › Mengenai.

Harga ganti baterai iPhone 15 Pro Max di BSS.id, sudah termasuk pemasangan:

- **Standart:** Rp650.000, garansi 7 hari
- **Premium:** Rp850.000
- **Original:** Rp1.200.000, garansi 60 hari

[[harga:Baterai:15 Pro Max]]

Perbaikan port USB-C iPhone 15 Pro Max dicek dulu sebelum ada harga. Chat WA untuk tanya.

## Servis di BSS.id

iPhone kamu dicek dulu, sumber masalah dan biayanya dijelaskan sebelum dikerjakan, dan kamu bisa melihat prosesnya di depan teknisi. Progres dikabari lewat WhatsApp, dan garansi tercatat di sistem.

- **Alamat:** Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang (barat Indomaret Suwandak)
- **Jam buka:** Senin–Sabtu, 09.00–20.30
- **WhatsApp:** 0823-3452-2055

iPhone 15 Pro Max kamu tidak bisa dicas? Chat WA BSS.id, ceritakan gejalanya, lalu mampir ke toko. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`

  },
  {
    id: 100,
    slug: 'service-iphone-14-plus-lumajang',
    title: 'Service iPhone 14 Plus di Lumajang: Harga Ganti LCD dan Baterai, Plus Tanda Kapan Harus Diganti',
    category: 'model',
    tanggal: '2026-12-30',
    keywords: ['service iphone 14 plus lumajang', 'ganti lcd iphone 14 plus lumajang', 'ganti baterai iphone 14 plus lumajang', 'service iphone lumajang', 'service iphone terdekat', 'ganti lcd iphone lumajang', 'bss.id'],
    excerpt: 'Ganti LCD iPhone 14 Plus mulai Rp875.000 dan baterai mulai Rp400.000 di BSS.id Lumajang. Ada pilihan Standart, Premium, dan OLED, sudah termasuk pemasangan.',
    content: `iPhone 14 Plus disukai karena layarnya lebar seperti seri Pro Max tapi harganya lebih bersahabat. Layar 6,7 inci itu juga yang membuatnya lebih mudah pecah kalau jatuh, dan baterainya mulai menurun setelah dipakai beberapa tahun. Berikut panduan singkat service iPhone 14 Plus di BSS.id Lumajang.

## Masalah yang paling sering di iPhone 14 Plus

1. **Layar retak atau bergaris** setelah jatuh, karena bodinya besar dan sering dipegang satu tangan.
2. **Sentuhan tidak responsif** di sebagian layar, biasanya setelah tertekan di saku atau tas.
3. **Baterai drop**, terasa cepat habis padahal dulu tahan seharian.
4. **Mati di persentase rendah** atau saat cuaca dingin.

## Harga ganti LCD iPhone 14 Plus

- **Standart:** Rp875.000, garansi 7 hari
- **Premium:** Rp985.000, garansi 30 hari
- **OLED:** Rp1.550.000, garansi 30 hari

[[harga:LCD:14 Plus]]

Standart sudah termasuk pemasangan dan lem, dengan layar dan touchscreen berfungsi normal. Premium punya warna dan presisi di atas Standart, diganti baru tanpa biaya bila bermasalah dalam masa garansi, plus gratis tempered glass dan prioritas pengerjaan. OLED memberi warna dan presisi mendekati bawaan, juga dengan gratis tempered glass.

Selisih Standart ke Premium hanya Rp110.000, jadi untuk iPhone yang masih mau dipakai lama, Premium biasanya pilihan yang lebih tenang. Info umum ada di [ganti LCD iPhone Lumajang](/articles/ganti-lcd-iphone-lumajang).

## Harga ganti baterai iPhone 14 Plus

- **Standart:** Rp400.000, garansi 7 hari
- **Premium:** Rp450.000, garansi 60 hari

[[harga:Baterai:14 Plus]]

Pengerjaan sekitar 45 menit sampai 1,5 jam, sudah termasuk pemasangan. Baterai Premium memakai sel premium dengan garansi 60 hari, 8x lebih lama dari Standart.

## Cek dulu sebelum datang

- Buka **Pengaturan › Baterai › Kesehatan Baterai** dan lihat kapasitas maksimum.
- Foto layar yang rusak dari dekat supaya teknisi bisa menilai lewat WhatsApp.
- Backup foto dan chat ke iCloud kalau layar masih bisa disentuh.

## Kenapa service iPhone di BSS.id

BSS.id fokus menangani iPhone di Lumajang, dari iPhone 6 sampai seri terbaru. Harga tertulis jelas di awal, kamu bisa memilih kualitas sesuai budget, dan garansinya sesuai pilihan. Lokasinya di tengah kota, jadi gampang dijangkau dari Sukodono, Tempeh, Pasirian, Klakah, sampai Jatiroto. Lihat juga [service iPhone 14 Lumajang](/articles/service-iphone-14-lumajang).

## Hubungi BSS.id

- **WhatsApp:** 0823-3452-2055
- **Alamat:** Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang (barat Indomaret Suwandak)
- **Jam buka:** Senin–Sabtu 09.00–20.30

[Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`

  },
  {
    id: 101,
    slug: 'service-iphone-12-mini-lumajang',
    title: 'Service iPhone 12 mini di Lumajang: Harga Ganti LCD dan Baterai, Plus Kenapa Baterainya Cepat Drop',
    category: 'model',
    tanggal: '2026-12-31',
    keywords: ['service iphone 12 mini lumajang', 'lcd iphone 12 mini lumajang', 'baterai iphone 12 mini', 'service iphone lumajang', 'service iphone terdekat', 'ganti lcd iphone lumajang', 'bss.id'],
    excerpt: 'Service iPhone 12 mini di BSS.id Lumajang. Ganti LCD mulai Rp725.000 (Standart, Premium, OLED) dan baterai mulai Rp375.000, pengerjaan baterai 45 menit–1,5 jam.',
    content: `iPhone 12 mini punya penggemar sendiri: kecil, ringan, muat di saku, tapi tetap pakai chip yang kencang. Karena bodinya mungil, baterainya juga kecil. Itu sebabnya keluhan yang sering muncul dari pemilik iPhone 12 mini adalah baterai yang cepat habis, disusul layar retak karena jatuh.

## Kenapa baterai iPhone 12 mini terasa cepat drop?

Kapasitas baterai iPhone 12 mini memang lebih kecil dari iPhone 12 biasa. Saat baterai sudah berumur, penurunannya jadi lebih terasa. Tanda-tanda yang biasa muncul:

- Belum sampai sore sudah harus dicas lagi.
- Kesehatan baterai di Pengaturan › Baterai › Kesehatan Baterai sudah di bawah 80% atau muncul tulisan "Servis".
- iPhone mati sendiri saat dipakai di luar ruangan atau saat buka kamera.
- iPhone hangat walau hanya dipakai chat.

Kalau sudah begini, ganti baterai biasanya membuat iPhone 12 mini enak dipakai seharian lagi.

## Harga ganti baterai iPhone 12 mini di BSS.id

Sudah termasuk pemasangan, pengerjaan 45 menit sampai 1,5 jam (pricelist BSS 31 Desember 2026):

- **Standart:** Rp375.000, garansi 7 hari, kualitas sel standar.
- **Premium:** Rp475.000, garansi 60 hari, kualitas sel premium.

[[harga:Baterai:12 mini]]

## Harga ganti LCD iPhone 12 mini di BSS.id

Sudah termasuk pemasangan dan lem:

- **Standart:** Rp725.000, garansi 7 hari. Layar dan touchscreen berfungsi normal, warna standart.
- **Premium:** Rp925.000, garansi 30 hari dengan ganti baru bila bermasalah tanpa biaya, warna dan presisi di atas Standart, gratis tempered glass dan prioritas pengerjaan.
- **OLED:** Rp1.350.000, garansi 30 hari. Presisi dan warna mendekati bawaan, gratis tempered glass.

[[harga:LCD:12 mini]]

## Pilih layar yang mana untuk iPhone 12 mini?

Layar bawaan iPhone 12 mini adalah OLED, jadi kalau kamu suka warna hitam yang pekat dan tampilan paling mirip aslinya, pilih **OLED**. Kalau kamu ingin layar yang awet dengan garansi lebih panjang tapi biaya di tengah, pilih **Premium**. **Standart** cocok untuk yang ingin iPhone cepat normal lagi dengan biaya paling hemat. Info umum ada di [service iPhone 12 Lumajang](/articles/service-iphone-12-lumajang).

## Tips merawat iPhone 12 mini

1. Hindari mengecas sambil main game atau di tempat panas, misalnya di dashboard motor atau mobil.
2. Nyalakan Pengisian Daya Baterai yang Dioptimalkan di menu Kesehatan Baterai.
3. Pakai casing yang menutup pinggir layar, karena iPhone kecil sering lepas dari tangan.
4. Kalau layar mulai terangkat, jangan dicas dan segera periksakan, bisa jadi baterai kembung.

## Service iPhone terdekat di Lumajang

BSS.id melayani service iPhone Lumajang untuk semua seri, dari iPhone 7 sampai seri terbaru. Harga selalu disampaikan di awal sebelum dikerjakan.

- **Alamat:** Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang (barat Indomaret Suwandak)
- **Jam buka:** Senin–Sabtu, 09.00–20.30
- **WhatsApp:** 0823-3452-2055, untuk cek stok LCD dan baterai iPhone 12 mini

[Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`

  },
  {
    id: 102,
    slug: 'iphone-11-pro-max-no-signal-lumajang',
    title: 'iPhone 11 Pro Max No Signal atau No Service? Cek Ini Dulu Sebelum Servis di Lumajang',
    category: 'kerusakan',
    tanggal: '2027-01-02',
    keywords: ['iphone 11 pro max no signal', 'iphone 11 pro max no service', 'iphone sinyal hilang lumajang', 'service iphone lumajang', 'service iphone terdekat', 'bss.id'],
    excerpt: 'iPhone 11 Pro Max tiba-tiba No Service, padahal kartunya normal? Ini langkah cek sendiri di rumah dan tanda kapan perlu dibawa ke BSS.id Lumajang.',
    content: `iPhone 11 Pro Max masih jadi andalan banyak orang di Lumajang: layarnya besar, kameranya bagus, baterainya awet. Tapi ada satu keluhan yang bikin panik: tiba-tiba tulisan di pojok kiri atas berubah jadi No Service atau SOS, telepon tidak bisa, SMS kode OTP tidak masuk, dan internet hanya jalan kalau ada WiFi.

Jangan buru-buru ganti HP. Penyebabnya bisa sepele, bisa juga dari mesin. Berikut yang bisa kamu cek sendiri dulu.

## Cek sendiri di rumah

1. Nyalakan lalu matikan Mode Pesawat, tunggu sekitar 30 detik.
2. Restart iPhone.
3. Cabut kartu SIM, bersihkan, lalu pasang lagi. Coba juga kartu SIM lain yang pasti aktif.
4. Kalau kartu yang sama jalan di HP lain, berarti masalahnya di iPhone, bukan di kartu.
5. Update iOS ke versi terbaru.
6. Reset pengaturan jaringan: Pengaturan › Umum › Transfer atau Atur Ulang iPhone › Atur Ulang › Atur Ulang Pengaturan Jaringan. Password WiFi akan hilang, tapi foto dan chat aman.

## Cek juga IMEI-nya

Ketik *#06# di aplikasi Telepon untuk melihat IMEI. Kalau IMEI tidak muncul sama sekali, itu tanda masalah di mesin dan perlu dicek teknisi.

Kalau IMEI muncul tapi iPhone kamu dibeli dari luar negeri atau dari penjual yang tidak jelas, cek juga apakah IMEI-nya sudah terdaftar di situs resmi Kemenperin. iPhone dengan IMEI yang belum terdaftar tidak bisa memakai sinyal kartu Indonesia. Ini bukan kerusakan, jadi tidak bisa diselesaikan dengan servis.

## Tanda masalahnya di mesin

- No Service tetap muncul walau kartu SIM sudah diganti dan pengaturan jaringan sudah direset.
- Sinyal hilang setelah iPhone jatuh atau kena air.
- IMEI tidak muncul saat ketik *#06#.
- Sinyal sering putus sambung, atau hanya muncul kalau iPhone dipegang di posisi tertentu.
- Sinyal hilang setelah iPhone pernah dibongkar atau diservis di tempat lain.

Penyebabnya bisa dari tempat kartu SIM, konektor atau jalur antena, sampai komponen sinyal di mesin. Teknisi perlu mengecek dulu supaya tahu bagian mana yang rusak. Baca juga [iPhone sinyal hilang](/articles/iphone-sinyal-hilang-lumajang).

## Biaya perbaikan

Biaya perbaikan sinyal tergantung bagian yang rusak, jadi baru bisa disampaikan setelah iPhone dicek. Di BSS.id, penyebab dan biayanya dijelaskan dulu sebelum dikerjakan, dan kamu bisa melihat prosesnya di depan teknisi.

## Servis iPhone 11 Pro Max di BSS.id

- **Alamat:** Jl. Kapten Suwandak No.106, Jogotrunan, Lumajang (barat Indomaret Suwandak)
- **Jam buka:** Senin–Sabtu, 09.00–20.30
- **WhatsApp:** 0823-3452-2055

iPhone 11 Pro Max kamu No Service? Chat WA BSS.id, ceritakan kapan sinyalnya mulai hilang, lalu mampir ke toko. [Buka BSS.id di Google Maps](https://maps.google.com/maps?cid=12017030596956152939).`

  }
]

// Generate JSON-LD for all articles
export function generateArticlesJsonLd() {
  return articles.map((article) => ({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    keywords: article.keywords.join(', '),
    author: {
      '@type': 'Organization',
      name: 'Service iPhone Lumajang'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Service iPhone Lumajang',
      logo: {
        '@type': 'ImageObject',
        url: 'https://serviceiphonelumajang.com/logo.jpg'
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://serviceiphonelumajang.com/#${article.slug}`
    }
  }))
}

// Get articles by category
export function getArticlesByCategory(category: Article['category']) {
  return articles.filter((article) => article.category === category)
}

// Get article by slug
export function getArticleBySlug(slug: string) {
  return articles.find((article) => article.slug === slug)
}
