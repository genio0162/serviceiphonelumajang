export interface Article {
  id: number
  slug: string
  title: string
  category: 'layanan' | 'kerusakan' | 'model' | 'teknis'
  keywords: string[]
  excerpt: string
  content: string
}

export const articles: Article[] = [
  // === KATEGORI: LAYANAN UMUM (1-10) ===
  {
    id: 1,
    slug: 'service-iphone-lumajang',
    title: 'Service iPhone Lumajang - Pusat Perbaikan Apple #1 Terpercaya',
    category: 'layanan',
    keywords: ['service iphone lumajang', 'service apple lumajang', 'repair iphone lumajang'],
    excerpt: 'Pusat service iPhone terlengkap di Lumajang dengan teknisi bersertifikat dan sparepart original.',
    content: `BSS.id Service iPhone Lumajang adalah pusat perbaikan Apple premium yang melayani seluruh wilayah Lumajang dan sekitarnya. Dengan pengalaman lebih dari 5 tahun dan telah menangani lebih dari 15.000 perangkat, kami menjadi pilihan utama masyarakat Lumajang untuk kebutuhan perbaikan iPhone.

Keunggulan layanan kami meliputi teknisi bersertifikat yang memahami skematik Apple, penggunaan sparepart berkualitas dengan opsi original copotan dan premium, serta garansi service hingga 90 hari. Kami menggunakan peralatan standar ISO termasuk mesin microsolder, thermal camera, dan oscilloscope untuk diagnosa akurat.

Lokasi kami strategis di Jl. Kapten Suwandak No.106, mudah dijangkau dari seluruh penjuru Lumajang. Buka setiap hari Senin-Sabtu pukul 09.00-20.30 WIB. Konsultasi gratis via WhatsApp untuk estimasi biaya sebelum Anda datang ke toko.`
  },
  {
    id: 2,
    slug: 'ganti-lcd-iphone-lumajang',
    title: 'Ganti LCD iPhone Lumajang - Original & OLED Premium',
    category: 'layanan',
    keywords: ['ganti lcd iphone lumajang', 'lcd iphone original lumajang', 'ganti layar iphone'],
    excerpt: 'Layanan ganti LCD iPhone dengan pilihan original copotan, OLED premium, dan Incell standard.',
    content: `Layanan ganti LCD iPhone di Lumajang dengan berbagai pilihan kualitas sesuai budget Anda. Kami menyediakan LCD Original Copotan (100% asli Apple dari unit donor), OLED Premium (kualitas setara original dengan harga lebih terjangkau), dan Incell Standard untuk opsi ekonomis.

Proses penggantian LCD dilakukan dengan hati-hati menggunakan alat khusus untuk menghindari kerusakan komponen lain. Setiap penggantian LCD termasuk kalibrasi True Tone gratis untuk memastikan warna layar tetap akurat seperti aslinya.

Waktu pengerjaan ganti LCD hanya 30-60 menit dan bisa ditunggu. Garansi 30-90 hari tergantung jenis LCD yang dipilih. Kami juga menerima service LCD bergaris, LCD bercak hitam, dan LCD tidak sentuh (ghost touch).`
  },
  {
    id: 3,
    slug: 'ganti-baterai-iphone-lumajang',
    title: 'Ganti Baterai iPhone Lumajang - Health 100% Bergaransi',
    category: 'layanan',
    keywords: ['ganti baterai iphone lumajang', 'baterai iphone health 100', 'service baterai iphone'],
    excerpt: 'Ganti baterai iPhone dengan kapasitas health 100% dan garansi. Pengerjaan cepat 15-30 menit.',
    content: `Layanan ganti baterai iPhone di Lumajang dengan jaminan battery health 100% setelah penggantian. Baterai yang kami gunakan adalah baterai berkualitas tinggi dengan kapasitas sesuai standar Apple.

Tanda-tanda baterai iPhone perlu diganti: health di bawah 80%, iPhone mati mendadak saat baterai masih ada, baterai cepat habis dalam hitungan jam, iPhone panas saat di-charge, atau baterai mengembung (kembung).

Proses penggantian baterai sangat cepat, hanya 15-30 menit dan bisa ditunggu. Kami menggunakan adhesive strip original untuk pemasangan yang aman. Garansi 7 hari untuk kualitas Standart dan 60 hari untuk Premium, berlaku untuk kerusakan fungsi baterai (tidak termasuk kerusakan fisik akibat kelalaian pengguna).`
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
    content: `Toko BSS.id Service iPhone Lumajang berlokasi di Jl. Kapten Suwandak No.106, Lumajang, Jawa Timur 67316. Lokasi kami strategis dan mudah diakses dari berbagai penjuru kota Lumajang.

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

Layanan kami untuk iPhone 8: ganti kaca belakang dengan mesin laser (tanpa bongkar mesin), ganti LCD original atau premium, ganti baterai health 100%, repair wireless charging, dan kalibrasi True Tone setelah ganti LCD.`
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

Layanan untuk iPhone XR: ganti LCD original copotan atau premium (bukan Incell untuk hasil terbaik), ganti baterai health 100%, repair Face ID, dan ganti housing/frame jika bengkok atau rusak.`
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

Layanan: ganti OLED premium dengan True Tone copy, ganti baterai health 100%, repair Face ID, dan repair charging problem (bisa IC atau jalur di logic board).`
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

Layanan untuk iPhone 11: ganti LCD original atau Incell (lebih ekonomis), ganti kamera depan/belakang, ganti baterai health 100%, dan repair Face ID. Kami juga melayani ganti housing jika frame bengkok atau rusak parah.`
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

Layanan: ganti OLED premium dengan True Tone dan HDR support, ganti modul kamera (tersedia per lensa atau satu set), ganti baterai health 100%, dan ganti kaca belakang dengan laser.`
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

Layanan: ganti OLED dengan transfer chip Face ID (agar Face ID tetap berfungsi), repair green screen tanpa ganti LCD, ganti baterai health 100%, dan repair berbagai masalah logic board.`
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

Layanan: ganti OLED original atau premium, ganti baterai health 100%, ganti kaca belakang (lebih mudah dari generasi sebelumnya), dan repair berbagai masalah logic board.`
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

Solusi: transfer data True Tone dari LCD lama ke LCD baru menggunakan programmer khusus, atau kalibrasi ulang menggunakan alat dan software khusus. Di BSS.id, setiap penggantian LCD termasuk transfer/kalibrasi True Tone gratis untuk memastikan fitur ini tetap berfungsi.`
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
