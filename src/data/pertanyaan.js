export const KATEGORI_LIST = ['visual', 'auditori', 'kinestetik'];

export const PERTANYAAN = [
  {
    id: 1,
    pertanyaan: 'Ketika mempelajari materi baru, cara apa yang paling kamu sukai?',
    pilihan: [
      {
        id: '1a',
        teks: 'Melihat ringkasan berbentuk bagan, tabel, atau skema alur agar struktur materinya jelas.',
        kategori: 'visual',
      },
      {
        id: '1b',
        teks: 'Mendengarkan penjelasan dosen, guru, atau podcast edukasi sampai alurnya terasa nyambung.',
        kategori: 'auditori',
      },
      {
        id: '1c',
        teks: 'Langsung mencoba contoh kasus atau latihan soal supaya tahu cara kerjanya.',
        kategori: 'kinestetik',
      },
    ],
  },
  {
    id: 2,
    pertanyaan: 'Bagaimana cara kamu mengingat informasi dengan lebih mudah?',
    pilihan: [
      {
        id: '2a',
        teks: 'Mengulang poin-poin penting dengan suara pelan atau menjelaskannya kembali seolah sedang bercerita.',
        kategori: 'auditori',
      },
      {
        id: '2b',
        teks: 'Menulis ulang sambil memberi tanda khusus atau menghubungkannya dengan pengalaman nyata.',
        kategori: 'kinestetik',
      },
      {
        id: '2c',
        teks: 'Membayangkan letak catatan, warna stabilo, atau ilustrasi yang tadi dilihat di halaman buku.',
        kategori: 'visual',
      },
    ],
  },
  {
    id: 3,
    pertanyaan: 'Ketika guru atau dosen menjelaskan materi, apa yang paling membantu kamu memahami pelajaran?',
    pilihan: [
      {
        id: '3a',
        teks: 'Sesi demonstrasi, simulasi, atau saat langsung diminta mengerjakan langkah demi langkah.',
        kategori: 'kinestetik',
      },
      {
        id: '3b',
        teks: 'Slide presentasi yang rapi dengan diagram, grafik, dan penekanan warna pada inti materi.',
        kategori: 'visual',
      },
      {
        id: '3c',
        teks: 'Intonasi suara yang jelas, analogi lisan, serta sesi tanya jawab yang interaktif.',
        kategori: 'auditori',
      },
    ],
  },
  {
    id: 4,
    pertanyaan: 'Ketika menghadapi materi yang terasa sulit, apa yang biasanya kamu lakukan?',
    pilihan: [
      {
        id: '4a',
        teks: 'Berdiskusi dengan teman atau meminta seseorang menerangkannya dengan bahasa yang sederhana.',
        kategori: 'auditori',
      },
      {
        id: '4b',
        teks: 'Mencari infografis, mind map, atau video yang memetakan konsepnya secara runtut.',
        kategori: 'visual',
      },
      {
        id: '4c',
        teks: 'Membongkar contoh soal, mencoba variasi pengerjaan, dan mencatat langsung kesalahannya.',
        kategori: 'kinestetik',
      },
    ],
  },
  {
    id: 5,
    pertanyaan: 'Bagaimana cara kamu mempersiapkan diri menghadapi ujian?',
    pilihan: [
      {
        id: '5a',
        teks: 'Membuat catatan ringkas yang terstruktur, penuh warna, atau flashcard bergambar.',
        kategori: 'visual',
      },
      {
        id: '5b',
        teks: 'Banyak berlatih try out, mengerjakan studi kasus, atau belajar sambil berpindah posisi.',
        kategori: 'kinestetik',
      },
      {
        id: '5c',
        teks: 'Membaca ulang rangkuman dengan bersuara atau merekam penjelasan sendiri untuk didengarkan lagi.',
        kategori: 'auditori',
      },
    ],
  },
  {
    id: 6,
    pertanyaan: 'Aktivitas apa yang paling kamu sukai ketika belajar bersama teman?',
    pilihan: [
      {
        id: '6a',
        teks: 'Mengerjakan proyek mini, eksperimen kecil, atau simulasi presentasi secara bergantian.',
        kategori: 'kinestetik',
      },
      {
        id: '6b',
        teks: 'Saling bertukar pendapat, berdebat ringan, dan saling menguji pemahaman secara lisan.',
        kategori: 'auditori',
      },
      {
        id: '6c',
        teks: 'Merancang rangkuman bersama di papan tulis, kertas besar, atau papan digital.',
        kategori: 'visual',
      },
    ],
  },
  {
    id: 7,
    pertanyaan: 'Bagaimana cara kamu memahami petunjuk atau instruksi baru?',
    pilihan: [
      {
        id: '7a',
        teks: 'Melihat diagram panduan, tangkapan layar, atau daftar urutan yang ditata jelas.',
        kategori: 'visual',
      },
      {
        id: '7b',
        teks: 'Langsung mencoba langkah pertamanya sambil menyesuaikan jika ada yang belum pas.',
        kategori: 'kinestetik',
      },
      {
        id: '7c',
        teks: 'Mendengarkan arahan lisan terlebih dahulu atau membacakan instruksinya pelan-pelan.',
        kategori: 'auditori',
      },
    ],
  },
  {
    id: 8,
    pertanyaan: 'Jika harus mempelajari keterampilan baru, metode apa yang kamu pilih?',
    pilihan: [
      {
        id: '8a',
        teks: 'Menyimak penjelasan pengalaman dari mentor atau obrolan komunitas yang membahas topik itu.',
        kategori: 'auditori',
      },
      {
        id: '8b',
        teks: 'Mengamati contoh hasil akhir serta tutorial visual yang menampilkan detail tiap tahap.',
        kategori: 'visual',
      },
      {
        id: '8c',
        teks: 'Ikut workshop praktik agar bisa langsung memegang alat dan merasakan prosesnya sendiri.',
        kategori: 'kinestetik',
      },
    ],
  },
];

export const TOTAL_PERTANYAAN = PERTANYAAN.length;
