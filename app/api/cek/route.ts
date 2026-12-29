import { NextResponse, type NextRequest } from 'next/server'
import type { DataCek, GagalCek, NotaCek, PartGaransi, ServisCek } from '@/lib/cek'

/**
 * Cek garansi & status servis, lewat API servicehplumajang.com: kode WhatsApp,
 * batas percobaan, dan data nota semuanya tetap diatur di sana. Situs ini tidak
 * menyimpan data customer dan tidak memegang kunci apa pun. Token sesi hanya
 * ada di cookie httpOnly, tidak pernah dikirim ke JavaScript halaman.
 *
 *   POST   { nomor } | { nota }        minta kode     POST { tantangan }  kirim ulang
 *   PUT    { tantangan, kode }         verifikasi → cookie sesi (30 menit)
 *   GET                                nota & servis milik nomor yang terverifikasi
 *   DELETE                             keluar
 */
const HULU = 'https://www.servicehplumajang.com/api/portal'
const COOKIE_HULU = 'bss_c'
const COOKIE = 'bss_cek'

export const dynamic = 'force-dynamic'
export const maxDuration = 30

type Isi = Record<string, unknown>

const PESAN: Record<string, string> = {
  nota_format: 'Nomor nota belum pas. Contohnya BSS-C282.',
  nota_tidak_ada: 'Nota itu tidak ketemu. Cek lagi nomor di struk servis kamu.',
  nota_tanpa_wa: 'Nota ini belum punya nomor WhatsApp. Tanya CS ya.',
  nomor_format: 'Nomor WhatsApp belum pas. Contohnya 0812 3456 7890.',
  nomor_tidak_ada: 'Nomor ini belum terdaftar di BSS. Pakai nomor yang kamu kasih waktu servis, atau nomor nota.',
  batas: 'Permintaan lagi ramai. Coba lagi 15 menit lagi, atau cek lewat CS.',
  batas_nomor: 'Kode untuk nomor ini sudah beberapa kali dikirim. Lihat WhatsApp kamu, atau coba lagi nanti.',
  ramai: 'Permintaan kode lagi ramai. Coba lagi beberapa menit lagi.',
  wa_gagal: 'WhatsApp BSS lagi gangguan, jadi kodenya belum terkirim. Coba lagi sebentar.',
  kedaluwarsa: 'Kodenya sudah tidak berlaku. Minta kode baru ya.',
  terlalu_sering: 'Kode sudah terlalu sering dikirim ulang. Mulai lagi dari awal ya.',
  terlalu_banyak: 'Terlalu banyak kode salah. Minta kode baru ya.',
  sesi: 'Sesi kamu sudah habis. Verifikasi lagi ya.',
  gangguan: 'Data toko lagi tidak bisa dibuka. Coba lagi nanti, atau cek lewat CS.',
}

const teks = (v: unknown, maks = 160) => (typeof v === 'string' ? v.slice(0, maks) : '')
const angka = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : 0)
const daftar = (v: unknown) => (Array.isArray(v) ? (v as Isi[]) : [])
const kirim = (data: unknown, status = 200) => NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } })

function gagal(kode: string, status: number, pesan?: string) {
  return kirim({ ok: false, kode, error: PESAN[kode] ?? pesan ?? PESAN.gangguan } satisfies GagalCek, status)
}

async function panggil(jalur: string, opsi: { body?: Isi; token?: string } = {}) {
  try {
    const res = await fetch(HULU + jalur, {
      method: opsi.body ? 'POST' : 'GET',
      headers: {
        ...(opsi.body ? { 'Content-Type': 'application/json' } : {}),
        ...(opsi.token ? { Cookie: `${COOKIE_HULU}=${opsi.token}` } : {}),
      },
      body: opsi.body ? JSON.stringify(opsi.body) : undefined,
      cache: 'no-store',
      signal: AbortSignal.timeout(14000),
    })
    const data = ((await res.json().catch(() => null)) ?? {}) as Isi
    return { status: res.status, ok: res.ok && data.ok === true, data, cookie: res.headers.getSetCookie() }
  } catch {
    return { status: 503, ok: false, data: {} as Isi, cookie: [] as string[] }
  }
}

/** Galat dari hulu → pesan sendiri. Tanpa kode yang dikenal berarti servernya yang bermasalah. */
function teruskanGagal(r: { status: number; data: Isi }) {
  const kode = teks(r.data.kode, 30)
  if (!kode || kode === 'jaringan') return gagal('gangguan', 503)
  return gagal(kode, r.status >= 400 ? r.status : 502, teks(r.data.error))
}

/** Tolak permintaan dari situs lain. */
function asalSah(req: NextRequest) {
  const asal = req.headers.get('origin')
  if (!asal) return req.headers.get('sec-fetch-site') !== 'cross-site'
  try {
    return new URL(asal).host === (req.headers.get('x-forwarded-host') ?? req.headers.get('host'))
  } catch {
    return false
  }
}

const bacaBody = async (req: NextRequest) => ((await req.json().catch(() => null)) ?? {}) as Isi

export async function POST(req: NextRequest) {
  if (!asalSah(req)) return gagal('ditolak', 403, 'Permintaan ditolak.')
  const b = await bacaBody(req)
  const tantangan = teks(b.tantangan, 64)
  const r = tantangan
    ? await panggil('/otp/ulang', { body: { tantangan } })
    : await panggil('/otp', {
        body: { ...(b.nota ? { nota: teks(b.nota, 32) } : { nomor: teks(b.nomor, 32) }), tujuan: 'riwayat' },
      })
  if (!r.ok) return teruskanGagal(r)
  return kirim({
    ok: true,
    tantangan: tantangan || teks(r.data.tantangan, 64),
    nomor: teks(r.data.nomor, 30),
    ulangDetik: angka(r.data.ulangDetik) || 30,
  })
}

export async function PUT(req: NextRequest) {
  if (!asalSah(req)) return gagal('ditolak', 403, 'Permintaan ditolak.')
  const b = await bacaBody(req)
  const r = await panggil('/otp/cek', { body: { tantangan: teks(b.tantangan, 64), kode: teks(b.kode, 12) } })
  if (!r.ok) return teruskanGagal(r)
  const token = r.cookie.map((c) => new RegExp(`^${COOKIE_HULU}=([\\w-]+\\.[\\w-]+)`).exec(c)?.[1]).find(Boolean)
  if (!token) return gagal('gangguan', 502)
  const exp = angka(r.data.exp)
  const res = kirim({ ok: true, exp })
  res.cookies.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/api/cek',
    maxAge: Math.min(1800, Math.max(60, Math.floor((exp - Date.now()) / 1000))),
  })
  return res
}

export async function GET(req: NextRequest) {
  const token = req.cookies.get(COOKIE)?.value
  if (!token) return gagal('sesi', 401)
  const [riwayat, servis] = await Promise.all([panggil('/saya/riwayat', { token }), panggil('/saya/servis', { token })])
  const salah = [riwayat, servis].find((r) => !r.ok)
  if (salah) return teruskanGagal(salah)

  // Hanya yang ditampilkan halaman ini yang dikirim ke browser.
  const data: DataCek = {
    ok: true,
    nomor: teks(riwayat.data.nomor, 30),
    nama: teks(riwayat.data.nama, 40),
    servis: daftar(servis.data.tiket)
      .filter((t) => t.aktif === true)
      .map((t): ServisCek => ({
        nota: teks(t.nota, 30),
        unit: teks(t.model),
        keluhan: teks(t.keluhan),
        status: teks(t.status, 40),
        nada: teks(t.nada, 10),
        persen: Math.min(100, Math.max(0, angka(t.pct))),
        tahap: teks(t.tahap),
        estimasi: teks(t.eta, 60),
        biaya: angka(t.biaya),
      })),
    nota: daftar(riwayat.data.nota)
      .map((n): NotaCek => ({
        nota: teks(n.nota, 30),
        unit: teks(n.unit) || teks(n.judul),
        layanan: teks(n.layanan),
        tanggal: teks(n.tanggal, 30),
        diambil: teks(n.diambil, 30),
        total: angka(n.total),
        garansi: teks(n.garansi, 60),
        aktif: n.garansiAktif === true,
        sisa: typeof n.garansiSisa === 'number' ? n.garansiSisa : null,
        sampai: teks(n.garansiSampai, 30),
        part: daftar(n.part).map((p): PartGaransi => ({
          nama: teks(p.nama),
          garansi: teks(p.garansi, 40),
          aktif: p.aktif === true,
          sisa: typeof p.sisa === 'number' ? p.sisa : null,
        })),
      }))
      .sort((a, b) => Number(b.aktif) - Number(a.aktif)),
  }
  return kirim(data)
}

export async function DELETE(req: NextRequest) {
  if (!asalSah(req)) return gagal('ditolak', 403, 'Permintaan ditolak.')
  const res = kirim({ ok: true })
  res.cookies.set(COOKIE, '', { path: '/api/cek', maxAge: 0 })
  return res
}
