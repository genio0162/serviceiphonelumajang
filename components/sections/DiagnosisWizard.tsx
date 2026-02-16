'use client'

import { useState } from 'react'

interface Problem {
  id: string
  icon: string
  title: string
  description: string
  solutions: string[]
  whatsappText: string
}

const commonProblems: Problem[] = [
  {
    id: 'layar-retak',
    icon: 'fa-mobile-screen-button',
    title: 'Layar Retak / Pecah',
    description: 'Kaca depan atau LCD rusak akibat benturan',
    solutions: ['Ganti Kaca Only (jika LCD masih normal)', 'Ganti LCD Fullset (Original/OLED/Incell)'],
    whatsappText: 'Halo SIL, layar iPhone saya retak/pecah. Mohon info harga dan estimasi pengerjaan.'
  },
  {
    id: 'baterai-boros',
    icon: 'fa-battery-quarter',
    title: 'Baterai Boros / Drop',
    description: 'Baterai cepat habis atau health di bawah 80%',
    solutions: ['Ganti Baterai Health 100%', 'Garansi 90 Hari'],
    whatsappText: 'Halo SIL, baterai iPhone saya boros/drop. Mohon info harga ganti baterai.'
  },
  {
    id: 'mati-total',
    icon: 'fa-power-off',
    title: 'Mati Total / Tidak Mau Nyala',
    description: 'iPhone tidak menyala sama sekali atau stuck di logo Apple',
    solutions: ['Diagnosa Logic Board', 'Repair IC Power/Charging', 'Recovery Data'],
    whatsappText: 'Halo SIL, iPhone saya mati total tidak mau nyala. Mohon diagnosa.'
  },
  {
    id: 'face-id',
    icon: 'fa-face-viewfinder',
    title: 'Face ID Tidak Berfungsi',
    description: 'Face ID error atau muncul pesan "Face ID tidak tersedia"',
    solutions: ['Repair Face ID tanpa ganti modul', 'Kalibrasi sensor TrueDepth'],
    whatsappText: 'Halo SIL, Face ID iPhone saya tidak berfungsi. Mohon info perbaikan.'
  },
  {
    id: 'charging',
    icon: 'fa-plug-circle-xmark',
    title: 'Tidak Bisa Charging',
    description: 'iPhone tidak mengisi daya atau charging lambat',
    solutions: ['Ganti Port Charging', 'Repair IC Charging (U2/Hydra)'],
    whatsappText: 'Halo SIL, iPhone saya tidak bisa charging. Mohon diagnosa.'
  },
  {
    id: 'kamera',
    icon: 'fa-camera',
    title: 'Kamera Bermasalah',
    description: 'Kamera blur, hitam, atau tidak bisa fokus',
    solutions: ['Ganti Modul Kamera', 'Repair jalur kamera di board'],
    whatsappText: 'Halo SIL, kamera iPhone saya bermasalah. Mohon info perbaikan.'
  },
  {
    id: 'speaker',
    icon: 'fa-volume-xmark',
    title: 'Speaker / Mic Rusak',
    description: 'Tidak ada suara, suara kecil, atau mic tidak berfungsi',
    solutions: ['Ganti Speaker/Earpiece', 'Ganti Mic', 'Repair jalur audio'],
    whatsappText: 'Halo SIL, speaker/mic iPhone saya rusak. Mohon info perbaikan.'
  },
  {
    id: 'kaca-belakang',
    icon: 'fa-clone',
    title: 'Kaca Belakang Pecah',
    description: 'Back glass retak atau pecah',
    solutions: ['Ganti Kaca Belakang dengan Laser', 'Tanpa bongkar mesin'],
    whatsappText: 'Halo SIL, kaca belakang iPhone saya pecah. Mohon info harga ganti dengan laser.'
  },
  {
    id: 'storage-penuh',
    icon: 'fa-hard-drive',
    title: 'Storage Penuh / Upgrade',
    description: 'Kapasitas penuh atau ingin upgrade storage',
    solutions: ['Upgrade NAND 64GB ke 256GB/512GB', 'Tanpa kehilangan data'],
    whatsappText: 'Halo SIL, saya ingin upgrade storage iPhone. Mohon info harga dan proses.'
  },
]

export default function DiagnosisWizard() {
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filteredProblems = commonProblems.filter(
    problem =>
      problem.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      problem.description.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleSelectProblem = (problem: Problem) => {
    setSelectedProblem(problem)
  }

  const handleBack = () => {
    setSelectedProblem(null)
    setSearchQuery('')
  }

  // Detail view when problem is selected
  if (selectedProblem) {
    return (
      <div className="glass-panel p-6 md:p-8 rounded-2xl max-w-2xl mx-auto">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition mb-6 text-sm"
        >
          <i className="fas fa-arrow-left" />
          Kembali
        </button>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <i className={`fas ${selectedProblem.icon} text-2xl text-white`} />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">{selectedProblem.title}</h3>
          <p className="text-gray-400 text-sm">{selectedProblem.description}</p>
        </div>

        <div className="bg-white/5 rounded-xl p-5 mb-6">
          <p className="text-xs text-gray-500 uppercase tracking-wider mb-3">Solusi yang Tersedia:</p>
          <ul className="space-y-2">
            {selectedProblem.solutions.map((solution, idx) => (
              <li key={idx} className="flex items-center gap-3 text-white text-sm">
                <i className="fas fa-check text-green-400 text-xs" />
                {solution}
              </li>
            ))}
          </ul>
        </div>

        <a
          href={`https://wa.me/6285753232458?text=${encodeURIComponent(selectedProblem.whatsappText)}`}
          className="w-full inline-flex items-center justify-center gap-2 bg-white text-black font-bold px-6 py-4 rounded-full hover:bg-gray-200 transition"
        >
          <i className="fab fa-whatsapp text-lg" />
          Konsultasi Sekarang
        </a>

        <p className="text-center text-gray-500 text-xs mt-4">
          Diagnosa & konsultasi GRATIS, bayar hanya jika setuju perbaikan
        </p>
      </div>
    )
  }

  // Main selection view
  return (
    <div className="max-w-4xl mx-auto">
      {/* Search Bar */}
      <div className="relative mb-8">
        <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" />
        <input
          type="text"
          placeholder="Cari masalah iPhone Anda..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-full py-4 pl-12 pr-6 text-white placeholder-gray-500 focus:outline-none focus:border-white/30 transition"
        />
      </div>

      {/* Problems Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredProblems.map((problem) => (
          <button
            key={problem.id}
            onClick={() => handleSelectProblem(problem)}
            className="glass-panel p-5 rounded-2xl text-left hover:bg-white/10 transition group"
          >
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-white group-hover:text-black transition">
                <i className={`fas ${problem.icon}`} />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm mb-1">{problem.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{problem.description}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* No results */}
      {filteredProblems.length === 0 && (
        <div className="text-center py-12">
          <i className="fas fa-search text-4xl text-gray-600 mb-4" />
          <p className="text-gray-400 mb-6">Masalah tidak ditemukan dalam daftar</p>
          <a
            href="https://wa.me/6285753232458?text=Halo%20SIL,%20saya%20punya%20masalah%20iPhone%20yang%20tidak%20ada%20di%20daftar.%20Mohon%20bantuan%20diagnosa."
            className="inline-flex items-center gap-2 bg-white text-black font-bold px-6 py-3 rounded-full hover:bg-gray-200 transition"
          >
            <i className="fab fa-whatsapp" />
            Hubungi Teknisi Langsung
          </a>
        </div>
      )}

      {/* Contact CTA */}
      {filteredProblems.length > 0 && (
        <div className="mt-8 text-center">
          <p className="text-gray-500 text-sm mb-3">Masalah tidak ada di daftar?</p>
          <a
            href="https://wa.me/6285753232458?text=Halo%20SIL,%20saya%20butuh%20konsultasi%20mengenai%20iPhone%20saya."
            className="inline-flex items-center gap-2 text-white hover:text-gray-300 transition text-sm font-medium"
          >
            <i className="fab fa-whatsapp" />
            Hubungi Teknisi Kami
            <i className="fas fa-arrow-right text-xs" />
          </a>
        </div>
      )}
    </div>
  )
}
