import { KATEGORI_LIST, PERTANYAAN, TOTAL_PERTANYAAN } from '../data/pertanyaan.js';

export const DETAIL_KATEGORI = {
  visual: {
    id: 'visual',
    nama: 'VISUAL',
    label: 'Visual',
    warna: '#2563EB',
    warnaLatar: '#EFF6FF',
    warnaBorder: '#BFDBFE',
    ilustrasi: '/images/style-visual.png',
    ringkasan:
      'Cenderung memahami informasi melalui gambar, diagram, ilustrasi, dan visualisasi.',
    deskripsi:
      'Kamu cenderung lebih mudah memahami informasi melalui gambar, diagram, warna, dan visualisasi. Saat materi ditata dengan rapi dan terstruktur secara visual, kamu lebih cepat menangkap hubungan antar konsep dan mengingat detail pentingnya.',
    karakteristik: [
      'Lebih cepat paham saat melihat bagan, peta konsep, atau tabel perbandingan.',
      'Sering mengingat letak catatan atau warna penanda pada buku.',
      'Nyaman dengan lingkungan belajar yang rapi dan minim gangguan visual.',
    ],
    tips: [
      'Gunakan mind map atau diagram alur untuk merangkum bab yang panjang.',
      'Buat catatan dengan kode warna berbeda untuk definisi, rumus, dan contoh.',
      'Manfaatkan tabel perbandingan, infografis, atau slide visual yang terstruktur.',
      'Tonton video pembelajaran yang menampilkan animasi atau ilustrasi konsep.',
    ],
  },
  auditori: {
    id: 'auditori',
    nama: 'AUDITORI',
    label: 'Auditori',
    warna: '#7C3AED',
    warnaLatar: '#F5F3FF',
    warnaBorder: '#DDD6FE',
    ilustrasi: '/images/style-auditory.svg',
    ringkasan:
      'Cenderung memahami informasi melalui suara, diskusi, penjelasan, dan mendengarkan.',
    deskripsi:
      'Kamu cenderung lebih mudah menyerap materi melalui pendengaran, diskusi, dan penjelasan lisan. Mengucapkan ulang ide dengan kalimat sendiri atau bertukar pikiran dengan teman membuat informasi terasa lebih hidup dan mudah diingat.',
    karakteristik: [
      'Mudah menangkap poin penting dari penjelasan lisan dan intonasi pembicara.',
      'Suka berdiskusi atau menjelaskan ulang materi kepada orang lain.',
      'Sering terbantu ketika membaca poin kunci secara perlahan dan bersuara.',
    ],
    tips: [
      'Rekam rangkuman materi dengan suaramu sendiri lalu dengarkan kembali saat santai.',
      'Ajak teman belajar berdiskusi atau terapkan metode menjelaskan ulang (Feynman).',
      'Gunakan podcast edukasi atau audio penjelasan untuk mengulang konsep dasar.',
      'Baca ulang catatan penting dengan ritme jelas di tempat yang cukup tenang.',
    ],
  },
  kinestetik: {
    id: 'kinestetik',
    nama: 'KINESTETIK',
    label: 'Kinestetik',
    warna: '#0EA5E9',
    warnaLatar: '#F0F9FF',
    warnaBorder: '#BAE6FD',
    ilustrasi: '/images/style-kinesthetic.png',
    ringkasan:
      'Cenderung memahami informasi melalui praktik langsung, eksperimen, dan aktivitas fisik.',
    deskripsi:
      'Kamu cenderung memahami pelajaran paling efektif saat terlibat secara aktif. Mengerjakan latihan soal, melakukan eksperimen sederhana, atau mencoba simulasi langsung membantumu membangun pemahaman yang kuat dan tahan lama.',
    karakteristik: [
      'Lebih cepat mengerti setelah mencoba sendiri daripada sekadar membaca teori.',
      'Suka belajar dengan contoh kasus nyata, proyek mini, atau simulasi.',
      'Biasanya butuh jeda singkat atau aktivitas kecil agar fokus tetap terjaga.',
    ],
    tips: [
      'Utamakan latihan soal, studi kasus, dan praktik langsung setelah membaca teori singkat.',
      'Gunakan teknik Pomodoro (25 menit belajar, 5 menit istirahat bergerak ringan).',
      'Buat flashcard fisik yang bisa dikelompokkan dan disusun ulang di atas meja.',
      'Hubungkan teori dengan proyek kecil, eksperimen, atau contoh aktivitas sehari-hari.',
    ],
  },
};

/**
 * Menghitung skor dan kecenderungan gaya belajar berdasarkan map jawaban pengguna.
 * Format jawabanMap: { [idPertanyaan]: idPilihan }
 *
 * Penilaian bersifat deterministik (tidak pernah acak):
 * - Setiap jawaban memberi +1 poin pada kategori terkait.
 * - Persentase = (skor / totalPertanyaan) * 100.
 * - Jika dua kategori tertinggi memiliki skor sama -> tipeHasil: 'seri'.
 * - Jika ketiga kategori memiliki skor sama -> tipeHasil: 'seimbang'.
 */
export function hitungHasilKuis(jawabanMap = {}) {
  const skor = {
    visual: 0,
    auditori: 0,
    kinestetik: 0,
  };

  let totalJawaban = 0;

  PERTANYAAN.forEach((item) => {
    const idPilihan = jawabanMap[item.id];
    if (!idPilihan) return;
    const pilihanTerpilih = item.pilihan.find((p) => p.id === idPilihan);
    if (pilihanTerpilih && skor[pilihanTerpilih.kategori] !== undefined) {
      skor[pilihanTerpilih.kategori] += 1;
      totalJawaban += 1;
    }
  });

  const pembagi = TOTAL_PERTANYAAN > 0 ? TOTAL_PERTANYAAN : 1;
  const persentase = {
    visual: Number(((skor.visual / pembagi) * 100).toFixed(1)),
    auditori: Number(((skor.auditori / pembagi) * 100).toFixed(1)),
    kinestetik: Number(((skor.kinestetik / pembagi) * 100).toFixed(1)),
  };

  const skorMaksimum = Math.max(...KATEGORI_LIST.map((key) => skor[key]));
  const dominan = KATEGORI_LIST.filter((key) => skor[key] === skorMaksimum);

  let tipeHasil = 'tunggal';
  if (dominan.length === 3) {
    tipeHasil = 'seimbang';
  } else if (dominan.length === 2) {
    tipeHasil = 'seri';
  }

  return {
    skor,
    persentase,
    totalJawaban,
    skorMaksimum,
    dominan,
    tipeHasil,
  };
}

/**
 * Mengembalikan label gabungan untuk hasil tunggal, seri, atau seimbang.
 */
export function formatLabelDominan(dominan = [], tipeHasil = 'tunggal') {
  if (tipeHasil === 'seimbang' || dominan.length === 3) {
    return 'VISUAL, AUDITORI & KINESTETIK (SEIMBANG)';
  }
  if (dominan.length === 2) {
    return `${DETAIL_KATEGORI[dominan[0]].nama} & ${DETAIL_KATEGORI[dominan[1]].nama}`;
  }
  if (dominan.length === 1) {
    return DETAIL_KATEGORI[dominan[0]].nama;
  }
  return '-';
}

export function cekSemuaTerjawab(jawabanMap = {}) {
  return PERTANYAAN.every((item) => Boolean(jawabanMap[item.id]));
}
