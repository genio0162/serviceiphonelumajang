const faqs = [
  {
    question: 'Apakah data akan hilang saat service?',
    answer: 'Untuk perbaikan modular (LCD, Baterai, Kamera, Speaker), data 99% aman dan tidak hilang. Namun untuk perbaikan berat pada Logic Board (CPU/NAND) atau software (Bootloop), risiko data hilang tetap ada. Kami selalu menyarankan backup rutin.'
  },
  {
    question: 'Berapa lama garansi yang diberikan?',
    answer: 'Garansi bervariasi tergantung jenis layanan. Ganti LCD dan Baterai bergaransi 7 hari (kualitas Standart) hingga 30–60 hari (Premium/OLED); masa garansi tiap pilihan tercantum di daftar harga dan nota. Perbaikan Logic Board bergaransi 1 bulan. Garansi mencakup fungsi part, tidak mencakup kerusakan fisik (pecah/kena air) akibat kelalaian pengguna.'
  },
  {
    question: 'Berapa lama proses pengerjaannya?',
    answer: 'Ganti Baterai & LCD: 15-45 Menit (Bisa Ditunggu). Housing/Backglass: 3-5 Jam. Service Mesin Ringan: 1-2 Hari. Service Mesin Berat (Mati Total): 3-7 Hari Kerja (Tergantung antrian dan tingkat kesulitan).'
  },
  {
    question: 'Apakah sparepart yang digunakan original?',
    answer: 'Kami menyediakan berbagai opsi: Original Copotan (dari unit donor), OLED Premium (kualitas setara original), dan Incell Standard (budget friendly). Anda bebas memilih sesuai kebutuhan dan budget.'
  },
  {
    question: 'Bagaimana cara mengirim iPhone untuk service jarak jauh?',
    answer: 'Anda bisa mengirim via JNE/J&T/SiCepat ke alamat kami. Pastikan packing aman dengan bubble wrap. Setelah diagnosa, kami akan konfirmasi biaya via WhatsApp sebelum pengerjaan. Pembayaran bisa transfer setelah selesai.'
  },
  {
    question: 'iPhone saya terkunci iCloud, bisa dibantu?',
    answer: 'Kami tidak membuka kunci iCloud / Activation Lock. Jika Anda pemilik sah dan lupa Apple ID atau kata sandi, pemulihan dilakukan lewat Apple (iforgot.apple.com atau Apple Support) dengan bukti pembelian. Kami tetap bisa memperbaiki kerusakan hardware pada iPhone yang Apple ID-nya Anda ketahui.'
  }
]

// JSON-LD for FAQ
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer
    }
  }))
}

export default function FAQ() {
  return (
    <section className="py-24 border-t border-white/10" style={{ background: 'transparent' }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-white text-center mb-4">Pertanyaan Umum (FAQ)</h2>
        <p className="text-gray-400 text-center mb-12">
          Temukan jawaban untuk pertanyaan yang sering diajukan tentang layanan service iPhone di Lumajang.
        </p>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details
              key={index}
              className="group faq-item glass-panel rounded-2xl p-6 cursor-pointer"
            >
              <summary className="flex items-center justify-between text-white font-medium list-none">
                <span className="pr-8">{faq.question}</span>
                <span className="transition group-open:rotate-180 flex-shrink-0">
                  <i className="fas fa-chevron-down" />
                </span>
              </summary>
              <p className="text-gray-400 mt-4 text-sm leading-relaxed">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <p className="text-gray-400 mb-4">Masih punya pertanyaan?</p>
          <a
            href="https://csbss.online/"
            className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-gray-200 transition"
          >
            <i className="fab fa-whatsapp" />
            Tanya Langsung via Chat
          </a>
        </div>
      </div>
    </section>
  )
}
