'use client'

import { useState } from 'react'

const questions = [
  {
    q: 'Apa masalah utama iPhone Anda?',
    options: ['Layar / Gambar', 'Baterai / Daya', 'Face ID / Kamera', 'Mesin / Mati Total']
  },
  {
    q: 'Apakah iPhone pernah kena air?',
    options: ['Tidak', 'Ya, sedikit', 'Ya, terendam']
  },
  {
    q: 'Kondisi fisik unit saat ini?',
    options: ['Mulus', 'Lecet Pemakaian', 'Retak / Pecah', 'Bengkok']
  }
]

export default function DiagnosisWizard() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])

  const handleSelect = (option: string) => {
    const newAnswers = [...answers, option]
    setAnswers(newAnswers)

    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      setStep(-1) // Show result
    }
  }

  const handleReset = () => {
    setStep(0)
    setAnswers([])
  }

  // Result screen
  if (step === -1) {
    const mainProblem = answers[0]
    let recommendation = 'Pengecekan umum'
    let whatsappText = 'Halo SIL, saya ingin konsultasi mengenai iPhone saya.'

    if (mainProblem === 'Layar / Gambar') {
      recommendation = 'Pengecekan Display dan jalur LCD'
      whatsappText = `Halo SIL, iPhone saya ada masalah layar. Kondisi: ${answers[2]}, Kena air: ${answers[1]}. Mohon diagnosa.`
    } else if (mainProblem === 'Baterai / Daya') {
      recommendation = 'Pengecekan Baterai dan IC Charger'
      whatsappText = `Halo SIL, iPhone saya ada masalah baterai/daya. Kondisi: ${answers[2]}, Kena air: ${answers[1]}. Mohon diagnosa.`
    } else if (mainProblem === 'Face ID / Kamera') {
      recommendation = 'Pengecekan modul Face ID dan Kamera'
      whatsappText = `Halo SIL, iPhone saya ada masalah Face ID/Kamera. Kondisi: ${answers[2]}, Kena air: ${answers[1]}. Mohon diagnosa.`
    } else if (mainProblem === 'Mesin / Mati Total') {
      recommendation = 'Pengecekan Logic Board dan Power Management'
      whatsappText = `Halo SIL, iPhone saya mati total. Kondisi: ${answers[2]}, Kena air: ${answers[1]}. Mohon diagnosa.`
    }

    return (
      <div className="glass-panel p-8 rounded-2xl text-center max-w-2xl mx-auto">
        <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
          <i className="fas fa-check-circle text-3xl text-white" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">Diagnosa Awal Selesai</h3>
        <p className="text-gray-400 text-sm mb-6">
          Berdasarkan info Anda, kami merekomendasikan: <br />
          <span className="text-white font-medium">{recommendation}</span>
        </p>

        <div className="bg-white/5 rounded-xl p-4 mb-6 text-left">
          <p className="text-xs text-gray-500 mb-2">Ringkasan:</p>
          <ul className="text-sm text-gray-300 space-y-1">
            <li>Masalah: <span className="text-white">{answers[0]}</span></li>
            <li>Riwayat Air: <span className="text-white">{answers[1]}</span></li>
            <li>Kondisi Fisik: <span className="text-white">{answers[2]}</span></li>
          </ul>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={`https://wa.me/6282218256505?text=${encodeURIComponent(whatsappText)}`}
            className="inline-flex items-center justify-center gap-2 bg-white text-black font-bold px-6 py-3 rounded-full hover:bg-gray-200 transition"
          >
            <i className="fab fa-whatsapp" />
            Kirim ke Teknisi
          </a>
          <button
            onClick={handleReset}
            className="inline-flex items-center justify-center gap-2 border border-white/20 text-white font-bold px-6 py-3 rounded-full hover:bg-white/10 transition"
          >
            <i className="fas fa-redo" />
            Ulangi
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="glass-panel p-8 rounded-2xl max-w-2xl mx-auto transition-all duration-300">
      <div className="flex justify-between text-xs text-gray-500 mb-6 uppercase tracking-widest">
        <span>Diagnosis Tool v2.0</span>
        <span>Step {step + 1}/{questions.length}</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-white/10 rounded-full mb-8 overflow-hidden">
        <div
          className="h-full bg-white transition-all duration-500"
          style={{ width: `${((step + 1) / questions.length) * 100}%` }}
        />
      </div>

      <h3 className="text-2xl font-bold text-white mb-8">{questions[step].q}</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {questions[step].options.map((opt, idx) => (
          <button
            key={idx}
            onClick={() => handleSelect(opt)}
            className="border border-white/20 hover:bg-white hover:text-black hover:border-white text-gray-300 py-4 px-6 rounded-xl transition text-left text-sm font-medium group"
          >
            <span className="flex items-center gap-3">
              <span className="w-6 h-6 rounded-full border border-current flex items-center justify-center text-xs group-hover:bg-black group-hover:text-white">
                {idx + 1}
              </span>
              {opt}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
